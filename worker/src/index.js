// 記事の「いいね」の API（Cloudflare Workers + D1）。日本語と英語の記事は同じ動画IDなので、数も共通になる
//   GET    /likes/<動画ID>                       → { count }
//   PUT    /likes/<動画ID>  { visitor: <UUID> }   → いいねする（何度送っても1回）
//   DELETE /likes/<動画ID>  { visitor: <UUID> }   → 取り消す
// visitor はブラウザが作る乱数のID。ログインがないので、厳密な1人1回ではなく「1ブラウザ1回」

const PATH = /^\/likes\/([\w-]{11})$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const countOf = async (env, id) =>
  (await env.DB.prepare('SELECT COUNT(*) AS n FROM likes WHERE video_id = ?').bind(id).first()).n;

// でたらめなIDで表が膨らまないように、最初のいいねのときだけ、記事が本当にあるかをサイトに聞く
async function articleExists(env, id) {
  const known = await env.DB.prepare('SELECT 1 FROM likes WHERE video_id = ? LIMIT 1').bind(id).first();
  if (known) return true;
  const res = await fetch(`${env.SITE_ORIGIN}/trivia/${id}/`, { method: 'HEAD' });
  if (res.status === 404) return false;
  if (!res.ok) throw new Error(`記事を確かめられませんでした: HTTP ${res.status}`);
  return true;
}

async function handle(request, env, allowed) {
  const id = new URL(request.url).pathname.match(PATH)?.[1];
  if (!id) return [404, { error: 'not_found' }];
  if (request.method === 'GET') return [200, { count: await countOf(env, id) }];
  if (request.method !== 'PUT' && request.method !== 'DELETE') return [405, { error: 'method_not_allowed' }];

  if (!allowed) return [403, { error: 'forbidden' }];
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (!(await env.WRITE_LIMIT.limit({ key: ip })).success) return [429, { error: 'too_many_requests' }];

  const body = await request.json().catch(() => null);
  const visitor = body?.visitor;
  if (typeof visitor !== 'string' || !UUID.test(visitor)) return [400, { error: 'bad_request' }];

  if (request.method === 'PUT') {
    if (!(await articleExists(env, id))) return [404, { error: 'not_found' }];
    await env.DB.prepare('INSERT OR IGNORE INTO likes (video_id, visitor) VALUES (?, ?)').bind(id, visitor).run();
  } else {
    await env.DB.prepare('DELETE FROM likes WHERE video_id = ? AND visitor = ?').bind(id, visitor).run();
  }
  return [200, { count: await countOf(env, id) }];
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin !== null && env.ALLOWED_ORIGINS.split(',').includes(origin);
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' };
    if (allowed) headers['Access-Control-Allow-Origin'] = origin;

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          'Access-Control-Allow-Methods': 'GET, PUT, DELETE',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
        },
      });
    }
    try {
      const [status, body] = await handle(request, env, allowed);
      return Response.json(body, { status, headers });
    } catch (e) {
      console.error(e);
      return Response.json({ error: 'internal' }, { status: 500, headers });
    }
  },
};
