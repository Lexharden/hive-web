// Documentación: botón «Copiar» en cada bloque de código.
import { ct } from './i18n';

document.querySelectorAll<HTMLPreElement>('[data-docs-content] pre').forEach((pre) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-code';
  btn.textContent = ct.copyCode;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? pre.innerText);
      btn.textContent = ct.copied;
      btn.dataset.done = '';
    } catch {
      btn.textContent = ct.selectCopy;
    }
    setTimeout(() => {
      btn.textContent = ct.copyCode;
      delete btn.dataset.done;
    }, 1800);
  });
  pre.append(btn);
});
