// /sdk/<ruta>: los archivos del SDK (receptores, herramienta, esquemas, llms.txt…) tal cual, para descargarlos.
import type { APIRoute } from 'astro';
import { docsIndex } from '../../lib/docs';

export async function getStaticPaths() {
  const { files } = await docsIndex();
  return files.map((f) => ({ params: { path: f.data.path }, props: { content: f.data.content } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response((props as { content: string }).content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
