import { DestroyRef, Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/** Adds the "seen" class once a section scrolls into view and tracks whether it is visible. */
@Directive({ selector: '[appSeen]', host: { '[class.seen]': 'seen()' } })
export class SeenDirective {
  readonly seen = signal(false);
  readonly visible = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(([entry]) => {
        this.visible.set(entry.isIntersecting);
        if (entry.isIntersecting) this.seen.set(true);
      }, { threshold: 0.4 });
      observer.observe(element);
      destroy.onDestroy(() => observer.disconnect());
    });
  }
}
