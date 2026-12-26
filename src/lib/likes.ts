// 「いいね」ボタンの動き。ログインがないので、ブラウザごとに作った乱数のIDで「1記事に1回」にする。
// IDといいねした記事は localStorage に置き、使えない環境ではそのページを開いているあいだだけ覚える
const VISITOR_KEY = 'like-visitor';
const LIKED_KEY = 'liked';

const read = (key: string) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const write = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* 保存できなくても、いいね自体はできる */ }
};

function readLiked(): Set<string> {
  try {
    const ids = JSON.parse(read(LIKED_KEY) ?? '[]');
    return new Set(Array.isArray(ids) ? ids : []);
  } catch {
    return new Set();
  }
}

let visitor = '';
// いいねを押すまでは作らない（見ただけの人の端末には何も保存しない）
function visitorId() {
  visitor ||= read(VISITOR_KEY) ?? crypto.randomUUID();
  write(VISITOR_KEY, visitor);
  return visitor;
}

function setup(root: HTMLElement) {
  const api = root.dataset.api!;
  const id = root.dataset.videoId!;
  const button = root.querySelector<HTMLButtonElement>('.like-btn')!;
  const countBox = root.querySelector<HTMLElement>('.like-count')!;
  const countNum = root.querySelector<HTMLElement>('[data-like-count]')!;
  const status = root.querySelector<HTMLElement>('.like-status')!;
  let count: number | null = null;
  let liked = readLiked().has(id);
  let touched = false; // 押したあとに、最初の読み込みの古い数で上書きしない
  let busy = false;

  const render = () => {
    button.setAttribute('aria-pressed', String(liked));
    countBox.hidden = count === null;
    if (count !== null) countNum.textContent = count.toLocaleString(document.documentElement.lang);
  };
  const request = async (init?: RequestInit): Promise<number> => {
    const res = await fetch(api, { signal: AbortSignal.timeout(10_000), ...init });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).count;
  };
  render();

  // 数はボタンが近づいてから読む（記事の表示を遅らせない）
  new IntersectionObserver(async ([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    try {
      const n = await request();
      if (touched) return;
      count = n;
      render();
    } catch { /* 数が出ないだけで、ボタンは使える */ }
  }, { rootMargin: '400px' }).observe(root);

  button.addEventListener('click', async () => {
    // 計測（Base.astro）はこのあとに data-ga-event を見る。送信中の連打は数えない
    delete button.dataset.gaEvent;
    if (busy) return;
    busy = touched = true;
    const before = { liked, count };
    liked = !liked;
    button.dataset.gaEvent = liked ? 'like' : 'unlike';
    if (count !== null) count = Math.max(0, count + (liked ? 1 : -1));
    status.textContent = '';
    render();
    try {
      count = await request({
        method: liked ? 'PUT' : 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitor: visitorId() }),
      });
      // 別のタブで押したぶんを消さないように、書く直前に読み直す
      const ids = readLiked();
      if (liked) ids.add(id);
      else ids.delete(id);
      write(LIKED_KEY, JSON.stringify([...ids]));
    } catch {
      ({ liked, count } = before);
      status.textContent = root.dataset.failed!;
    }
    busy = false;
    render();
  });
}

export function startLikes() {
  document.querySelectorAll<HTMLElement>('[data-like]').forEach(setup);
}
