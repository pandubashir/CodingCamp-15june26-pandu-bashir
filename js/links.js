/**
 * links.js
 * Quick Links: Add, Delete. Data persisted in LocalStorage.
 * Shows favicon via Google Favicon API.
 */

const Links = (() => {
  const linksList    = document.getElementById('linksList');
  const emptyState   = document.getElementById('linksEmptyState');
  const btnAddLink   = document.getElementById('btnAddLink');

  // Modal
  const modal        = document.getElementById('linkModal');
  const titleEl      = document.getElementById('linkModalTitle');
  const nameInput    = document.getElementById('linkNameInput');
  const urlInput     = document.getElementById('linkUrlInput');
  const btnSave      = document.getElementById('btnLinkSave');
  const btnCancel    = document.getElementById('btnLinkCancel');

  let links = [];

  // ── Helpers ───────────────────────────────────────────────
  function generateId() {
    return `link_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getFaviconUrl(url) {
    try {
      const origin = new URL(url).origin;
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(origin)}&sz=32`;
    } catch {
      return null;
    }
  }

  function normalizeUrl(url) {
    const trimmed = url.trim();
    if (!trimmed) return '';
    if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
    return trimmed;
  }

  function isValidUrl(url) {
    try { new URL(url); return true; }
    catch { return false; }
  }

  function save() { Storage.saveLinks(links); }

  // ── Render ────────────────────────────────────────────────
  function render() {
    linksList.innerHTML = '';

    if (links.length === 0) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    links.forEach((link) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'link-item';

      const faviconUrl = getFaviconUrl(link.url);
      const faviconImg = faviconUrl
        ? `<img class="link-item__favicon" src="${faviconUrl}" alt="" aria-hidden="true" onerror="this.style.display='none'" />`
        : '';

      wrapper.innerHTML = `
        ${faviconImg}
        <span class="link-item__name">${_escape(link.name)}</span>
        <button class="link-item__delete" title="Remove link" aria-label="Remove ${_escape(link.name)}">✕</button>
      `;

      // Open link (click anywhere except delete button)
      wrapper.addEventListener('click', (e) => {
        if (e.target.classList.contains('link-item__delete')) return;
        window.open(link.url, '_blank', 'noopener,noreferrer');
      });

      // Delete
      wrapper.querySelector('.link-item__delete').addEventListener('click', (e) => {
        e.stopPropagation();
        deleteLink(link.id, link.name);
      });

      linksList.appendChild(wrapper);
    });
  }

  function _escape(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ── CRUD ──────────────────────────────────────────────────
  function openModal() {
    titleEl.textContent = 'Add Link';
    nameInput.value = ''; urlInput.value = '';
    modal.hidden = false; nameInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  function saveLink() {
    const name = nameInput.value.trim();
    const url  = normalizeUrl(urlInput.value);

    if (!name) { Toast.show('Link name cannot be empty.', 'error'); nameInput.focus(); return; }
    if (!url || !isValidUrl(url)) { Toast.show('Invalid URL.', 'error'); urlInput.focus(); return; }
    links.push({ id: generateId(), name, url });
    save(); render(); closeModal(); Toast.show('Link added! 🔗', 'success');
  }

  function deleteLink(id, name) {
    if (!confirm(`Delete link "${name}"?`)) return;
    links = links.filter((l) => l.id !== id);
    save(); render(); Toast.show('Link deleted.', 'warning');
  }

  // ── Init ──────────────────────────────────────────────────
  function init() {
    links = Storage.getLinks();
    render();

    btnAddLink.addEventListener('click', openModal);
    btnSave.addEventListener('click', saveLink);
    btnCancel.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    urlInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveLink();
    });
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  return { init };
})();
