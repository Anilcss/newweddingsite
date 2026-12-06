import { NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, TemplateRef, contentChild, inject, input, signal } from '@angular/core';
import { InvitationService } from '../invitation.service';
import { SeenDirective } from '../seen.directive';

/** A looping slider: the middle card is sharp, its two neighbours are blurred. */
@Component({
  selector: 'app-carousel',
  imports: [NgTemplateOutlet],
  template: `
    <div class="car" tabindex="0" role="group" aria-roledescription="carousel" [attr.aria-label]="label()"
         (keydown.arrowleft)="move(-1)" (keydown.arrowright)="move(1)" (dragstart)="$event.preventDefault()"
         (pointerdown)="down($event)" (pointerup)="up($event)" (pointercancel)="startX = null">
      @for (item of items(); track $index) {
        <ng-container *ngTemplateOutlet="card(); context: { $implicit: item, at: $index, position: position }" />
      }
    </div>
    <div class="nav">
      <button type="button" class="pv" aria-label="Previous" (click)="move(-1)">&#8249;</button>
      <span class="dots">
        @for (item of items(); track $index) { <i [class.on]="$index === index()"></i> }
      </span>
      <button type="button" class="nx" aria-label="Next" (click)="move(1)">&#8250;</button>
    </div>
  `,
})
export class CarouselComponent {
  readonly items = input.required<readonly unknown[]>();
  readonly label = input.required<string>();
  readonly card = contentChild.required(TemplateRef);
  readonly index = signal(0);
  startX: number | null = null;
  private holdUntil = 0;

  constructor() {
    const section = inject(SeenDirective);
    const invitation = inject(InvitationService);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setInterval(() => {
      if (!still && section.visible() && invitation.opened() && Date.now() > this.holdUntil) this.step(1);
    }, 4500);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  /** 0 is the middle card, -1 and 1 are its neighbours, 2 is hidden. */
  readonly position = (i: number): number => {
    const total = this.items().length;
    const p = (i - this.index() + total) % total;
    return p === 0 ? 0 : p === 1 ? 1 : p === total - 1 ? -1 : 2;
  };

  move(by: number): void {
    this.holdUntil = Date.now() + 10000;
    this.step(by);
  }

  down(event: PointerEvent): void {
    this.startX = event.clientX;
    this.holdUntil = Date.now() + 10000;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  up(event: PointerEvent): void {
    if (this.startX === null) return;
    const distance = event.clientX - this.startX;
    this.startX = null;
    if (Math.abs(distance) > 35) { this.move(distance < 0 ? 1 : -1); return; }
    const box = (event.currentTarget as HTMLElement).parentElement!.parentElement!.getBoundingClientRect();
    const at = (event.clientX - box.left) / box.width;
    if (at < 0.17) this.move(-1);
    else if (at > 0.83) this.move(1);
  }

  private step(by: number): void {
    const total = this.items().length;
    this.index.update((i) => (i + by + total) % total);
  }
}
