// Solo muestra contenido confirmado en contenido.js. No crea resultados ni permisos.
(() => {
  const data = window.contenidoPortafolio || {};
  document.querySelectorAll('[data-field]').forEach(el => {
    const value = data.textos?.[el.dataset.field];
    if (typeof value === 'string' && value.trim()) {
      el.textContent = value; el.classList.replace('p-pending', 'p-filled');
    }
  });
  document.querySelectorAll('[data-media]').forEach(box => {
    const item = data.medios?.[box.dataset.media];
    if (!item || item.autorizado !== true || !item.archivo?.trim() || !item.descripcion?.trim()) return;
    const path = item.archivo.trim();
    if (/^(?!https?:)[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return;
    let node;
    if (item.tipo === 'image') { node = document.createElement('img'); node.alt = item.descripcion; node.loading = 'lazy'; node.src = path; }
    else if (item.tipo === 'video') { node = document.createElement('video'); node.controls = true; node.playsInline = true; node.preload = 'metadata'; node.src = path; node.setAttribute('aria-label', item.descripcion); }
    else if (item.tipo === 'youtube') {
      const match = path.match(/^https:\/\/(?:www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})$/);
      if (!match) return;
      node = document.createElement('iframe'); node.className = 'p-youtube';
      node.src = 'https://www.youtube.com/embed/' + match[1];
      node.title = item.descripcion; node.loading = 'lazy';
      node.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      node.allowFullscreen = true; node.referrerPolicy = 'strict-origin-when-cross-origin';
    }
    else if (item.tipo === 'link') { node = document.createElement('a'); node.textContent = 'Consultar evidencia ↗'; node.href = path; node.target = '_blank'; node.rel = 'noopener'; node.className = 'button ghost p-media-link'; }
    else return;
    let pending = box.querySelector('.p-empty');
    if (!pending) {
      pending = document.createElement('div'); pending.className = 'p-empty';
      const message = document.createElement('p'); message.textContent = 'No fue posible cargar la evidencia.';
      pending.append(message); box.prepend(pending);
      box.querySelectorAll('img, video, iframe, .p-note').forEach(old => old.remove());
    }
    if (item.tipo !== 'link') node.addEventListener('error', () => { node.remove(); pending.hidden = false; pending.querySelector('p').textContent = 'No fue posible cargar el archivo. Revisar la ruta y el permiso de acceso.'; });
    pending.hidden = true; box.insertBefore(node, pending);
    if (item.tipo === 'youtube') {
      const note = document.createElement('p'); note.className = 'p-note';
      const link = document.createElement('a'); link.className = 'text-link';
      link.href = path; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = 'Ver en YouTube ↗'; note.append(link);
      box.insertBefore(note, box.querySelector('figcaption'));
    }
    if (item.tipo === 'video') {
      const note = document.createElement('p'); note.className = 'p-note';
      const link = document.createElement('a'); link.className = 'text-link';
      link.href = path; link.download = ''; link.textContent = 'Descargar video';
      note.append(link); box.insertBefore(note, box.querySelector('figcaption'));
    }
    box.querySelector('figcaption').textContent = item.descripcion;
  });
})();
