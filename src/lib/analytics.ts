// ビルド時に Google アナリティクス 4 の Data API から、サイトを公開してからの訪問者数を取る。
// 必要なのは GA_PROPERTY_ID（数字のプロパティID。測定ID G-… とは別）と、そのプロパティを閲覧できる
// サービスアカウントの鍵 GA_SERVICE_ACCOUNT_KEY（JSON）。未設定や取得失敗のときは null を返し、
// 訪問者数を出さないだけでビルドは止めない
import { createSign } from 'node:crypto';

const PROPERTY = import.meta.env.GA_PROPERTY_ID ?? '';
const KEY = import.meta.env.GA_SERVICE_ACCOUNT_KEY ?? '';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
// サイトを公開して計測を始めた日
const SINCE = '2026-10-12';

export type Visitors = { total: number; since: string; fetchedAt: string };

async function post(url: string, init: RequestInit): Promise<any> {
  const res = await fetch(url, { method: 'POST', signal: AbortSignal.timeout(15_000), ...init });
  if (!res.ok) throw new Error(`${new URL(url).hostname}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

// サービスアカウントの鍵で署名した JWT を、閲覧だけできるアクセストークンに換える
async function accessToken(): Promise<string> {
  let key: { client_email: string; private_key: string };
  try {
    key = JSON.parse(KEY);
  } catch {
    // JSON.parse のエラー文には中身の一部が入るので、鍵がログに出ないように言い換える
    throw new Error('GA_SERVICE_ACCOUNT_KEY が JSON として読めません');
  }
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: key.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: TOKEN_URL, iat: now, exp: now + 600 };
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64(claims)}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` });
  return (await post(TOKEN_URL, { body })).access_token;
}

async function load(): Promise<Visitors | null> {
  if (!PROPERTY || !KEY) return null;
  try {
    const report = await post(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY}:runReport`, {
      headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
      // totalUsers は期間を通した重複なしの人数。日ごとの人数を足すと、また来た人を二重に数えてしまう
      body: JSON.stringify({ dateRanges: [{ startDate: SINCE, endDate: 'today' }], metrics: [{ name: 'totalUsers' }] }),
    });
    const total = Number(report.rows?.[0]?.metricValues?.[0]?.value);
    if (!Number.isFinite(total)) throw new Error('結果に人数がありません');
    return { total, since: SINCE, fetchedAt: new Date().toISOString() };
  } catch (e) {
    console.warn(`[analytics] 訪問者数を取れなかったので、出さずにビルドします: ${e}`);
    return null;
  }
}

export const visitors = await load();
