// Actualiza src/data/sdk/, la copia de respaldo de la documentación del SDK (se usa sin red o si el repo público
// aún no publica el SDK). Origen, en este orden:
//   npm run sdk -- /ruta/a/HiveShock-Avalonia/sdk   una carpeta local
//   SDK_DIR=/ruta/al/sdk npm run sdk                 lo mismo, por variable
//   npm run sdk                                      el repo público de GitHub (GITHUB_TOKEN opcional)
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchSdkFromGitHub, readSdkDir } from '../src/lib/sdk-source.ts';

const OUT = fileURLToPath(new URL('../src/data/sdk/', import.meta.url));
// Mismo origen que src/config/site.ts → sdkSource (aquí no se puede importar site.ts: usa APIs de Astro).
const SOURCE = { repo: 'Lexharden/HiveShock', branch: 'main', dir: 'sdk' };

const local = process.argv[2] || process.env.SDK_DIR;
const files = local ? await readSdkDir(local) : await fetchSdkFromGitHub(SOURCE);
if (!files.length) throw new Error('No hay archivos del SDK en el origen.');

await rm(OUT, { recursive: true, force: true });
for (const f of files) {
  const dest = join(OUT, f.path);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, f.content);
}
console.log(`${files.length} archivos del SDK copiados a src/data/sdk/ desde ${local ?? `${SOURCE.repo}/${SOURCE.dir}`}.`);
