// Actualiza src/data/snapshot.json con los releases reales de GitHub.
// El snapshot solo se usa si GitHub no responde durante el build.
// Uso: GITHUB_TOKEN=... npm run snapshot   (el token es opcional)
import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../src/data/snapshot.json', import.meta.url);
// Lo que ya había: un repo que ya no se puede leer (p. ej. HiveShock-Avalonia, ahora privado) conserva su copia.
const previous = JSON.parse(await readFile(file, 'utf8').catch(() => '{}'));

const repos = [
  'Lexharden/HiveShock',
  'Lexharden/HiveShock-Avalonia', // versiones antiguas de HiveShock (repo del código, privado)
  'Lexharden/HiveBuzz',
  'Lexharden/Shipwright-HiveShock',
  'Lexharden/2ship2harkinian-HiveShock',
  'Lexharden/Dusklight-HiveShock',
];

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const out = {};
for (const repo of repos) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=50`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'hive-web',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) {
    if (res.status === 404 && previous[repo]) {
      out[repo] = previous[repo];
      console.warn(`${repo}: no se puede leer (${res.status}); se conserva la copia anterior.`);
      continue;
    }
    throw new Error(`GitHub respondió ${res.status} para ${repo}`);
  }
  const releases = await res.json();
  out[repo] = releases.map((r) => ({
    tag_name: r.tag_name,
    name: r.name,
    prerelease: r.prerelease,
    draft: r.draft,
    published_at: r.published_at,
    html_url: r.html_url,
    body: r.body,
    assets: r.assets.map((a) => ({
      name: a.name,
      size: a.size,
      download_count: a.download_count,
      browser_download_url: a.browser_download_url,
    })),
  }));
  console.log(`${repo}: ${out[repo].length} releases`);
}
await writeFile(file, JSON.stringify(out, null, 1) + '\n');
