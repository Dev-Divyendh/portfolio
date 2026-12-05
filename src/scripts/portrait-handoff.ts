type HandoffRange = { startY: number; endY: number };

function smoothstep(progress: number, from: number, to: number) {
  const t = Math.max(0, Math.min(1, (progress - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

export function createPortraitHandoff(main: HTMLElement): (enabled: boolean) => void {
  const view = main.ownerDocument.defaultView;
  const source = main.querySelector<HTMLElement>('[data-portrait-start]');
  const destination = main.querySelector<HTMLElement>('[data-portrait-end]');
  if (!view || !source || !destination) return () => {};

  return trackPortrait(main, view, source, destination);
}

function trackPortrait(
  main: HTMLElement,
  view: Window & typeof globalThis,
  source: HTMLElement,
  destination: HTMLElement,
): (enabled: boolean) => void {
  const document = main.ownerDocument;
  const slots = [source, destination];
  const images = slots.flatMap((slot) => Array.from(slot.querySelectorAll('img')));
  let enabled = false;
  let active = false;
  let frame: number | null = null;
  let range: HandoffRange | null = null;
  let needsMeasurement = true;

  function measure(scrollY: number): HandoffRange | null {
    const viewportHeight = view.innerHeight;
    const sourceRect = source.getBoundingClientRect();
    const destinationRect = destination.getBoundingClientRect();
    if (!viewportHeight || !sourceRect.width || !sourceRect.height || !destinationRect.width
      || !destinationRect.height || images.some((image) => !image.complete || !image.naturalWidth)) {
      return null;
    }

    const sourceBottom = sourceRect.bottom + scrollY;
    const destinationTop = destinationRect.top + scrollY;
    const maxScroll = (document.scrollingElement ?? document.documentElement).scrollHeight - viewportHeight;
    const startY = Math.max(0, destinationTop - viewportHeight - 20);
    // Release the mask only once the hero portrait is entirely above the viewport.
    const endY = Math.min(maxScroll, Math.max(sourceBottom, destinationTop - viewportHeight * .15));
    if (destinationTop < viewportHeight || endY < sourceBottom || endY - startY < 24) return null;

    return { startY, endY };
  }

  function clear() {
    if (!active) return;
    active = false;
    main.removeAttribute('data-portrait-handoff');
    for (const slot of slots) {
      slot.style.removeProperty('--portrait-reveal');
      slot.style.removeProperty('--portrait-zoom');
    }
  }

  function paint(slot: HTMLElement, reveal: number, zoom: number) {
    slot.style.setProperty('--portrait-reveal', reveal.toFixed(4));
    slot.style.setProperty('--portrait-zoom', zoom.toFixed(4));
  }

  function update() {
    frame = null;
    if (!enabled) return;
    const scrollY = view.scrollY;
    if (needsMeasurement) {
      needsMeasurement = false;
      range = measure(scrollY);
    }

    if (!range || scrollY <= range.startY || scrollY >= range.endY) {
      clear();
      return;
    }

    const progress = (scrollY - range.startY) / (range.endY - range.startY);
    const dismissed = smoothstep(progress, .22, .77);
    const revealed = smoothstep(progress, .12, .90);

    paint(source, 1 - dismissed, 1 + .07 * dismissed);
    paint(destination, revealed, 1 + .10 * (1 - revealed));
    if (!active) {
      active = true;
      main.setAttribute('data-portrait-handoff', '');
    }
  }

  function schedule() {
    if (enabled && frame === null) frame = view.requestAnimationFrame(update);
  }

  function invalidate() {
    needsMeasurement = true;
    schedule();
  }

  const resizeObserver = typeof view.ResizeObserver === 'function' ? new view.ResizeObserver(invalidate) : null;
  const fonts = document.fonts;

  return (next: boolean) => {
    if (next === enabled) return;
    enabled = next;

    if (enabled) {
      view.addEventListener('scroll', schedule, { passive: true });
      view.addEventListener('hashchange', schedule);
      view.addEventListener('resize', invalidate);
      view.addEventListener('pageshow', invalidate);
      view.visualViewport?.addEventListener('resize', invalidate);
      fonts?.addEventListener('loadingdone', invalidate);
      images.forEach((image) => image.addEventListener('load', invalidate));
      [main, ...slots].forEach((element) => resizeObserver?.observe(element));
      invalidate();
      return;
    }

    view.removeEventListener('scroll', schedule);
    view.removeEventListener('hashchange', schedule);
    view.removeEventListener('resize', invalidate);
    view.removeEventListener('pageshow', invalidate);
    view.visualViewport?.removeEventListener('resize', invalidate);
    fonts?.removeEventListener('loadingdone', invalidate);
    images.forEach((image) => image.removeEventListener('load', invalidate));
    resizeObserver?.disconnect();
    if (frame !== null) view.cancelAnimationFrame(frame);
    frame = null;
    range = null;
    clear();
  };
}
