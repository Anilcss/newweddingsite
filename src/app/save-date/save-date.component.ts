import { Component, DestroyRef, ElementRef, effect, inject, output, signal, untracked, viewChild } from '@angular/core';
import { InvitationService } from '../invitation.service';
import { DATE_TEXT, WEDDING, WEEKDAY } from '../wedding.config';

@Component({
  selector: 'div[appSaveDate]',
  templateUrl: './save-date.component.html',
  host: { id: 'sd', '[class.done]': 'unrolled()', '[style.--o]': 'openness()' },
})
export class SaveDateComponent {
  readonly invitation = inject(InvitationService);
  readonly next = output<void>();
  readonly w = WEDDING;
  readonly dateText = DATE_TEXT;
  readonly weekday = WEEKDAY;
  readonly calendarUrl = this.buildCalendarUrl();

  /** 0 is a closed letter, 1 is fully unrolled. */
  readonly openness = signal(0);
  readonly unrolled = signal(false);
  readonly countdown = signal(this.timeLeft());

  private readonly tassel = viewChild.required<ElementRef<HTMLButtonElement>>('tassel');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private dragStart: number | null = null;
  private moved = false;
  private frame = 0;

  constructor() {
    const timer = setInterval(() => this.countdown.set(this.timeLeft()), 1000);
    inject(DestroyRef).onDestroy(() => { clearInterval(timer); cancelAnimationFrame(this.frame); });
    effect(() => {
      if (this.invitation.opened()) {
        this.host.animate([{ scale: 0.7, opacity: 0.2 }, { scale: 1, opacity: 1 }],
          { duration: 1400, delay: 1300, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      } else if (this.invitation.replays()) {
        untracked(() => { cancelAnimationFrame(this.frame); this.openness.set(0); this.unrolled.set(false); });
      }
    });
  }

  grab(event: PointerEvent): void {
    if (this.openness() === 1) return;
    cancelAnimationFrame(this.frame);
    this.dragStart = event.clientY;
    this.moved = false;
    this.tassel().nativeElement.setPointerCapture(event.pointerId);
  }

  pull(event: PointerEvent): void {
    if (this.dragStart === null) return;
    const distance = Math.max(0, event.clientY - this.dragStart);
    if (distance > 6) this.moved = true;
    this.openness.set(Math.min(0.6, distance / 220));
    this.tassel().nativeElement.style.setProperty('--pull', `${Math.min(distance * 0.25, 30)}px`);
  }

  release(event: PointerEvent): void {
    if (this.dragStart === null) return;
    this.dragStart = null;
    this.tassel().nativeElement.style.setProperty('--pull', '0px');
    const complete = event.type === 'pointerup' && (!this.moved || this.openness() > 0.2);
    this.glide(complete ? 1 : 0);
  }

  /** Keyboard activation (a click with no pointer). */
  key(event: MouseEvent): void {
    if (event.detail === 0 && this.openness() < 1) this.glide(1);
  }

  private glide(target: 0 | 1): void {
    cancelAnimationFrame(this.frame);
    const from = this.openness();
    const start = performance.now();
    const duration = target ? 1500 : 400;
    this.unrolled.set(target === 1);
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.openness.set(from + (target - from) * eased);
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private timeLeft(): { label: string; value: string }[] {
    const end = new Date(`${WEDDING.date}T00:00:00+05:30`).getTime();
    const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    return [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Mins', Math.floor(s / 60) % 60], ['Secs', s % 60]]
      .map(([label, value]) => ({ label: String(label), value: String(value).padStart(2, '0') }));
  }

  private buildCalendarUrl(): string {
    const start = WEDDING.date.replaceAll('-', '');
    const end = new Date(`${WEDDING.date}T00:00:00Z`);
    end.setUTCDate(end.getUTCDate() + 1);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `Wedding of ${WEDDING.initials.join(' & ')}`,
      dates: `${start}/${end.toISOString().slice(0, 10).replaceAll('-', '')}`,
      location: `${WEDDING.venue.name}, ${WEDDING.venue.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  }
}
