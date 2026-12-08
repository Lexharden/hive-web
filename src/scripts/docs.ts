// Documentación (SDK y guía): botón «Copiar» en cada bloque de código y capturas que se amplían.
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

// Capturas: un clic las abre a tamaño completo en un <dialog> (Esc, clic o × para cerrar).
const zoom = document.querySelector<HTMLDialogElement>('[data-zoom-dialog]');
const zoomImg = zoom?.querySelector<HTMLImageElement>('[data-zoom-img]');
if (zoom && zoomImg) {
  document.querySelectorAll<HTMLImageElement>('[data-docs-content] img').forEach((img) => {
    img.dataset.zoom = '';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `${ct.zoomImage}: ${img.alt}`);
    const open = () => {
      zoomImg.src = img.currentSrc || img.src;
      zoomImg.alt = img.alt;
      zoom.showModal();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
  zoom.addEventListener('click', (e) => {
    if (e.target !== zoom.querySelector('.zoom-close')) zoom.close();
  });
}
