// De dónde salen los archivos del SDK de HiveShock, en este orden:
//   1. SDK_DIR=/ruta/al/sdk   carpeta local (para ver la documentación antes de publicar una versión de la app).
//   2. GitHub                 <repo>/<dir> en el repo público de descargas; cada release de HiveShock lo actualiza.
//   3. src/data/sdk/          copia de respaldo (npm run sdk). Se usa sin red o si el repo aún no publica el SDK.
// Igual que con los releases: en CI (REQUIRE_GITHUB=1) un fallo de red tumba el build en vez de publicar la copia.
// Solo usa Node, sin imports de Astro, para que scripts/sync-sdk.mjs pueda reutilizarlo.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

export interface SdkFile {
  path: string; // relativa a la carpeta del SDK, con «/»
  content: string;
}
export interface SdkSource {
  repo: string; // owner/name
  branch: string;
  dir: string; // carpeta del SDK dentro del repo
}
export type SdkOrigin = 'local' | 'github' | 'snapshot';

/** Solo se publican archivos de texto. */
const TEXT = /(^|\/)(LICENSE|README)$|\.(md|txt|json|jsonc|py|hpp|h|cpp|c|cs|lua|js|mjs|ts|gd|xml|ya?ml|toml|ini|cfg)$/i;
const IGNORED = /(^|\/)(__pycache__|\.DS_Store|node_modules|\.git)(\/|$)|\.pyc$/;
export const isPublishable = (path: string) => TEXT.test(path) && !IGNORED.test(path);

class NotPublished extends Error {}

export async function readSdkDir(root: string): Promise<SdkFile[]> {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile())
    .map((e) => relative(root, join(e.parentPath, e.name)).split(sep).join('/'))
    .filter(isPublishable)
    .sort();
  return Promise.all(files.map(async (path) => ({ path, content: await readFile(join(root, path), 'utf8') })));
}

export async function fetchSdkFromGitHub({ repo, branch, dir }: SdkSource): Promise<SdkFile[]> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'hive-web',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(`https://api.github.com/repos/${repo}/git/trees/${branch}?recursive=1`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} al listar ${repo}`);
  const tree = (await res.json()) as { tree: Array<{ path: string; type: string }> };
  const prefix = `${dir}/`;
  const paths = tree.tree
    .filter((n) => n.type === 'blob' && n.path.startsWith(prefix))
    .map((n) => n.path.slice(prefix.length))
    .filter(isPublishable)
    .sort();
  if (!paths.length) throw new NotPublished(`${repo} aún no publica ${dir}/`);
  return Promise.all(
    paths.map(async (path) => {
      const r = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${prefix}${path}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal: AbortSignal.timeout(15000),
      });
      if (!r.ok) throw new Error(`GitHub ${r.status} en ${prefix}${path}`);
      return { path, content: await r.text() };
    }),
  );
}

/** Archivos del SDK y de dónde salieron. `snapshotDir`: carpeta de la copia de respaldo. */
export async function loadSdk(source: SdkSource, snapshotDir: string): Promise<{ files: SdkFile[]; origin: SdkOrigin }> {
  if (process.env.SDK_DIR) return { files: await readSdkDir(process.env.SDK_DIR), origin: 'local' };
  try {
    return { files: await fetchSdkFromGitHub(source), origin: 'github' };
  } catch (err) {
    // Que el repo aún no tenga el SDK no es un fallo de red: se usa la copia también en CI.
    if (!(err instanceof NotPublished) && process.env.REQUIRE_GITHUB === '1') throw err;
    console.warn(`[sdk] ${(err as Error).message}; uso la copia de src/data/sdk.`);
    return { files: await readSdkDir(snapshotDir), origin: 'snapshot' };
  }
}
