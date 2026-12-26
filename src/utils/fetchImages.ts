import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'dishes');
fs.mkdirSync(OUT_DIR, { recursive: true });

interface DishMeta {
  id: string;
  name: string;
  query: string;
}

function extractDishes(): DishMeta[] {
  const dataDir = path.join(ROOT, 'src', 'data');
  const files = fs
    .readdirSync(dataDir)
    .filter(
      (f) =>
        f.endsWith('.ts') &&
        (f.startsWith('recipes') || f.startsWith('extra') || f.startsWith('hubei'))
    );
  const dishes: DishMeta[] = [];
  const seen = new Set<string>();
  for (const file of files) {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    const regex = /id:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?imageQuery:\s*'([^']+)'/g;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(content)) !== null) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        dishes.push({ id: m[1], name: m[2], query: m[3] });
      }
    }
  }
  return dishes;
}

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'Accept-Language': 'zh-CN,zh;q=0.9',
};

function isValidImageBuffer(buf: Buffer): boolean {
  if (!buf || buf.length < 3000) return false;
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isWebp = buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
  return isJpg || isPng || isWebp;
}

async function fetchFromBing(keyword: string): Promise<string[]> {
  const url = `https://cn.bing.com/images/search?q=${encodeURIComponent(keyword + ' 美食 实拍')}&form=HDRSC2&first=1`;
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return [];
  const html = await res.text();
  const urls: string[] = [];
  const turlMatches = html.match(/https:\/\/tse\d+-mm\.cn\.bing\.net\/th\/id\/[^"&\\]+/g) || [];
  for (const u of turlMatches) {
    const clean = u.replace(/&amp;/g, '&').split('&')[0] + '?w=600&h=450&c=7&rs=1&p=0';
    if (!urls.includes(clean)) urls.push(clean);
  }
  const murlRegex = /"murl":"(https?:\/\/[^"]+)"/g;
  let mm: RegExpExecArray | null;
  while ((mm = murlRegex.exec(html)) !== null && urls.length < 8) {
    const u = mm[1].replace(/\\\//g, '/');
    if (!urls.includes(u)) urls.push(u);
  }
  return urls;
}

async function downloadDishImage(dish: DishMeta) {
  const target = path.join(OUT_DIR, `${dish.id}.jpg`);
  if (fs.existsSync(target) && fs.statSync(target).size > 3000) {
    return { id: dish.id, status: 'cached' };
  }

  const queries = [dish.name.replace(/[/（(].*$/, ''), dish.query, dish.name.slice(-4)];
  for (const kw of queries) {
    try {
      const candidates = await fetchFromBing(kw);
      for (const imgUrl of candidates.slice(0, 5)) {
        try {
          const r = await fetch(imgUrl, { headers: HEADERS, signal: AbortSignal.timeout(8000) });
          if (!r.ok) continue;
          const arr = new Uint8Array(await r.arrayBuffer());
          const buf = Buffer.from(arr);
          if (isValidImageBuffer(buf)) {
            fs.writeFileSync(target, buf);
            return { id: dish.id, status: 'ok', bytes: buf.length };
          }
        } catch {}
      }
    } catch {}
  }
  return { id: dish.id, status: 'failed' };
}

async function main() {
  const dishes = extractDishes();
  console.log(`准备校验并抓取全部 ${dishes.length} 道菜品的真实高清实物图封面...`);

  const CONCURRENCY = 8;
  let okCount = 0;
  let newlyDownloaded = 0;
  const failList: string[] = [];

  for (let i = 0; i < dishes.length; i += CONCURRENCY) {
    const batch = dishes.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(downloadDishImage));
    for (const r of results) {
      if (r.status === 'ok' || r.status === 'cached') {
        okCount++;
        if (r.status === 'ok') newlyDownloaded++;
      } else {
        failList.push(r.id);
      }
    }
    if ((i + CONCURRENCY) % 24 === 0 || i + CONCURRENCY >= dishes.length) {
      console.log(`进度: ${Math.min(i + CONCURRENCY, dishes.length)}/${dishes.length} (已就绪: ${okCount}, 本次新下: ${newlyDownloaded})`);
    }
  }

  console.log(`\n全部完成！实物图就绪 ${okCount}/${dishes.length} 张。`);
  if (failList.length > 0) {
    console.log('未抓取成功列表:', failList.join(', '));
  }
}

main();
