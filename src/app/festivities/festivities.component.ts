import { Component } from '@angular/core';
import { CarouselComponent } from '../carousel/carousel.component';
import { SeenDirective } from '../seen.directive';
import { WEDDING } from '../wedding.config';
import { EventIconComponent } from './event-icon.component';

@Component({
  selector: 'div[appFestivities]',
  imports: [CarouselComponent, EventIconComponent],
  templateUrl: './festivities.component.html',
  hostDirectives: [SeenDirective],
  host: { id: 'fest', class: 'sec' },
})
export class FestivitiesComponent {
  readonly w = WEDDING;
}
