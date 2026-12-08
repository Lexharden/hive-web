// /llms.txt: la guía del SDK para asistentes de IA (convención llms.txt), la misma que /sdk/llms.txt.
import type { APIRoute } from 'astro';
import { docsIndex } from '../lib/docs';

export const GET: APIRoute = async () => {
  const { files } = await docsIndex();
  const llms = files.find((f) => f.data.path === 'llms.txt');
  return new Response(llms?.data.content ?? '', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
