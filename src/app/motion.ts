/** Tilts the 3D layers with the pointer and tracks each section's scroll offset (--s). */
export function startMotion(scroller: HTMLElement): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const listeners = new AbortController();
  const style = document.body.style;
  let tx = 0, ty = 0, x = 0, y = 0, until = 0, frame = 0;
  const aim = (px: number, py: number) => {
    tx = Math.max(-1, Math.min(1, (px / innerWidth) * 2 - 1));
    ty = Math.max(-1, Math.min(1, (py / innerHeight) * 2 - 1));
    until = performance.now() + 2500;
  };
  const options = { passive: true, signal: listeners.signal };
  addEventListener('pointermove', (e) => aim(e.clientX, e.clientY), options);
  addEventListener('pointerdown', (e) => aim(e.clientX, e.clientY), options);
  addEventListener('touchmove', (e) => aim(e.touches[0].clientX, e.touches[0].clientY), options);
  const loop = (now: number) => {
    if (now > until) { tx = Math.sin(now / 2300) * 0.65; ty = Math.cos(now / 3100) * 0.45; }
    x += (tx - x) * 0.06;
    y += (ty - y) * 0.06;
    style.setProperty('--px', x.toFixed(3));
    style.setProperty('--py', y.toFixed(3));
    style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
    style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    const height = scroller.clientHeight;
    scroller.querySelectorAll<HTMLElement>('.scr').forEach((section) => {
      let offset = section.getBoundingClientRect().top / height;
      offset = Math.abs(offset) < 0.02 ? 0 : Math.max(-1, Math.min(1, offset));
      section.style.setProperty('--s', offset.toFixed(3));
    });
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
  return () => { listeners.abort(); cancelAnimationFrame(frame); };
}
