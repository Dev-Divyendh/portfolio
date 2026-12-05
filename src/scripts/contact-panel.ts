export function initializeContactPanel(root: HTMLElement): void {
  if (root.hasAttribute('data-contact-ready')) return;

  const tabList = root.querySelector<HTMLElement>('[data-contact-tabs]');
  if (!tabList) return;

  const sidebar = root.querySelector<HTMLElement>('[data-contact-sidebar]');
  const tabs = [...tabList.querySelectorAll<HTMLButtonElement>('[data-contact-tab]')];
  const views = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-contact-view]')]
      .map((view) => [view.dataset.contactView, view]),
  );
  const notes = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-contact-note]')]
      .map((note) => [note.dataset.contactNote, note]),
  );
  const channels = tabs.flatMap((tab) => {
    const view = views.get(tab.dataset.contactTab);
    const note = notes.get(tab.dataset.contactTab);
    return view && tab.id && view.id === tab.getAttribute('aria-controls') ? [{ tab, view, note }] : [];
  });
  if (!channels.length || channels.length !== tabs.length || channels.length !== views.size) return;

  function selectChannel(index: number, moveFocus = false) {
    channels.forEach(({ tab, view, note }, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      view.hidden = !selected;
      if (note) note.hidden = !selected;
    });
    if (moveFocus) channels[index].tab.focus();
  }

  channels.forEach(({ tab, view, note }, index) => {
    view.setAttribute('role', 'tabpanel');
    view.setAttribute('aria-labelledby', tab.id);
    if (note?.id) view.setAttribute('aria-describedby', note.id);
    tab.addEventListener('click', () => selectChannel(index));
    tab.addEventListener('keydown', (event) => {
      if (event.target !== tab || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      const last = channels.length - 1;
      let next: number;
      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          next = index === 0 ? last : index - 1;
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          next = index === last ? 0 : index + 1;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = last;
          break;
        default:
          return;
      }

      event.preventDefault();
      selectChannel(next, true);
    });
  });

  const initial = channels.findIndex(({ tab }) => tab.getAttribute('aria-selected') === 'true');
  selectChannel(Math.max(initial, 0));
  const compact = matchMedia('(max-width: 680px)');
  const updateOrientation = () => tabList.setAttribute('aria-orientation', compact.matches ? 'horizontal' : 'vertical');
  compact.addEventListener('change', updateOrientation);
  updateOrientation();
  prepareEmail(root);
  root.setAttribute('data-contact-ready', '');
  tabList.hidden = false;
  if (sidebar) sidebar.hidden = false;
}

function prepareEmail(root: HTMLElement) {
  const composer = root.querySelector<HTMLElement>('[data-contact-compose]');
  const topic = composer?.querySelector<HTMLSelectElement>('[data-contact-topic]');
  const message = composer?.querySelector<HTMLTextAreaElement>('[data-contact-message]');
  const emailLink = root.querySelector<HTMLAnchorElement>('[data-contact-email-link]');
  const emailHref = emailLink?.getAttribute('href')?.match(/^mailto:[^?#]+/i)?.[0];

  if (composer && topic && message && emailLink && emailHref) {
    const updateHref = () => {
      const fields = new URLSearchParams();
      if (topic.value) fields.set('subject', topic.value);
      if (message.value.trim()) fields.set('body', message.value.replace(/\r\n?|\n/g, '\r\n'));
      const query = fields.toString().replace(/\+/g, '%20');
      emailLink.href = query ? `${emailHref}?${query}` : emailHref;
    };

    for (const field of [topic, message]) {
      field.addEventListener('input', updateHref);
      field.addEventListener('change', updateHref);
    }
    updateHref();
    composer.hidden = false;
  }

  const copy = root.querySelector<HTMLButtonElement>('[data-contact-copy]');
  const status = root.querySelector<HTMLElement>('[data-contact-status]');
  const address = copy?.dataset.contactCopy;
  const clipboard = navigator.clipboard;
  if (copy && status && address && typeof clipboard?.writeText === 'function') {
    status.setAttribute('role', 'status');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await clipboard.writeText(address);
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = 'Select the displayed address to copy it.';
      }
    });
  }
}
