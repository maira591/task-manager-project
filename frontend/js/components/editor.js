export class RichEditor {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return null;

    this.toolbar = this.container.querySelector('.editor-toolbar');
    this.content = this.container.querySelector('.editor-content');

    if (!this.content) return null;

    this.initToolbar();
    return this;
  }

  initToolbar() {
    if (!this.toolbar) return;

    this.toolbar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd]');
      if (!btn) return;

      const cmd = btn.dataset.cmd;
      const val = btn.dataset.value || null;

      this.content.focus();
      document.execCommand(cmd, false, val);

      btn.classList.toggle('is-active', document.queryCommandState(cmd));
    });
  }

  getValue() {
    const html = this.content.innerHTML;
    return html === '<br>' || html === '' ? '' : html;
  }

  setValue(html) {
    this.content.innerHTML = html || '';
  }

  clear() {
    this.content.innerHTML = '';
  }

  destroy() {
    this.container = null;
    this.toolbar = null;
    this.content = null;
  }
}

export function stripHtml(html) {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

export function truncateText(text, max = 200) {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.substring(0, max).trimEnd() + '...';
}

export default { RichEditor, stripHtml, truncateText };
