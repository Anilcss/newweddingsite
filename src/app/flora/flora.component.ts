import { Component, DestroyRef, ElementRef, afterNextRender, inject, input, viewChild } from '@angular/core';
import { startFlora } from './flora-engine';

@Component({ selector: 'app-flora', template: '<canvas #canvas id="flora" aria-hidden="true"></canvas>' })
export class FloraComponent {
  readonly scroller = input.required<HTMLElement>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => destroy.onDestroy(startFlora(this.canvas().nativeElement, this.scroller())));
  }
}
