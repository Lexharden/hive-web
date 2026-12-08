// Extras del Markdown de la web (guía y SDK), como plugin HAST de Sätteri (el procesador de Astro):
//   - Avisos al estilo GitHub: un `> [!TIP]` (NOTE, TIP, IMPORTANT, WARNING, CAUTION) se convierte en
//     <aside class="callout callout--tip">. El título lo pone el CSS según el idioma del contenido.
//   - Capturas con pie: una imagen sola en su párrafo y con título, `![alt](img.png "Pie de foto")`,
//     se convierte en <figure> con <figcaption>.
// Sin Astro ni dependencias: las pruebas (tests/markdown.test.mjs) lo usan directamente.

const KINDS = { NOTE: 'note', TIP: 'tip', IMPORTANT: 'important', WARNING: 'warning', CAUTION: 'caution' };
const MARK = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/i;

const isElement = (n, tag) => n?.type === 'element' && (!tag || n.tagName === tag);
const isBlank = (n) => n?.type === 'text' && !n.value.trim();

/**
 * `blockquote` que empieza con [!KIND] → aside.callout; si no, null.
 * @param {import('hast').Element} node
 * @returns {import('hast').Element | null}
 */
export function toCallout(node) {
  const first = node.children.find((c) => !isBlank(c));
  if (!isElement(first, 'p')) return null;
  const text = first.children[0];
  const m = text?.type === 'text' ? text.value.match(MARK) : null;
  if (!m) return null;
  const rest = text.value.slice(m[0].length);
  // Lo que quedaba en la primera línea tras la marca (o un salto) no debe dejar espacio al principio.
  const restChildren = [...(rest ? [{ ...text, value: rest }] : []), ...first.children.slice(1)];
  if (restChildren[0]?.type === 'element' && restChildren[0].tagName === 'br') restChildren.shift();
  const firstP = restChildren.some((c) => !isBlank(c)) ? [{ ...first, children: restChildren }] : [];
  const others = node.children.slice(node.children.indexOf(first) + 1);
  const kind = KINDS[m[1].toUpperCase()];
  return {
    type: 'element',
    tagName: 'aside',
    properties: { className: ['callout', `callout--${kind}`] },
    children: [...firstP, ...others],
  };
}

/**
 * Párrafo con una sola imagen con título → figure con figcaption; si no, null.
 * @param {import('hast').Element} node
 * @returns {import('hast').Element | null}
 */
export function toFigure(node) {
  const kids = node.children.filter((c) => !isBlank(c));
  if (kids.length !== 1 || !isElement(kids[0], 'img')) return null;
  const img = kids[0];
  const caption = img.properties?.title;
  if (typeof caption !== 'string' || !caption.trim()) return null;
  const { title: _title, ...properties } = img.properties;
  return {
    type: 'element',
    tagName: 'figure',
    properties: {},
    children: [
      { ...img, properties },
      { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: caption }] },
    ],
  };
}

export const markdownExtras = {
  name: 'hive-markdown-extras',
  element: [
    { filter: ['blockquote'], visit: (node) => toCallout(node) ?? undefined },
    { filter: ['p'], visit: (node) => toFigure(node) ?? undefined },
  ],
};
