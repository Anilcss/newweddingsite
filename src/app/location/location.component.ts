import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { SeenDirective } from '../seen.directive';
import { WEDDING } from '../wedding.config';

@Component({
  selector: 'div[appLocation]',
  templateUrl: './location.component.html',
  hostDirectives: [SeenDirective],
  host: { id: 'loc', class: 'sc2' },
})
export class LocationComponent {
  readonly w = WEDDING;
  private readonly query = encodeURIComponent(WEDDING.venue.mapQuery);
  readonly mapUrl = `https://www.google.com/maps/search/?api=1&query=${this.query}`;
  readonly directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${this.query}`;
  readonly status = signal('');
  private readonly address = viewChild.required<ElementRef<HTMLElement>>('address');

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(`${WEDDING.venue.name}, ${WEDDING.venue.address}`);
      this.status.set('Address copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(this.address().nativeElement);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      this.status.set('Address selected. Use your copy option.');
    }
  }
}
