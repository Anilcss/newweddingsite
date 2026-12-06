import { Component } from '@angular/core';

/** Drifting sparkles and petals. */
@Component({
  selector: 'app-sky',
  template: `
    <div class="sky" aria-hidden="true">
      @for (p of particles; track $index) {
        <i [class]="p.kind" [style.width.px]="p.size" [style.height.px]="p.size" [style.left.%]="p.left"
           [style.top.%]="p.top" [style.animation-duration.s]="p.duration" [style.animation-delay.s]="p.delay"></i>
      }
    </div>
  `,
})
export class SkyComponent {
  readonly particles = Array.from({ length: 24 }, (_, i) => {
    const petal = i > 18;
    const duration = petal ? 16 + Math.random() * 10 : 4 + Math.random() * 4;
    return {
      kind: petal ? 'petal' : 'spark',
      size: petal ? 6 + Math.random() * 4 : 1.5 + Math.random() * 2,
      left: Math.random() * 100,
      top: petal ? null : Math.random() * 100,
      duration,
      delay: -Math.random() * duration,
    };
  });
}
