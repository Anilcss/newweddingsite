import { Component } from '@angular/core';
import { CarouselComponent } from '../carousel/carousel.component';
import { SeenDirective } from '../seen.directive';
import { WEDDING } from '../wedding.config';

@Component({
  selector: 'div[appStory]',
  imports: [CarouselComponent],
  templateUrl: './story.component.html',
  hostDirectives: [SeenDirective],
  host: { id: 'story', class: 'sec' },
})
export class StoryComponent {
  readonly w = WEDDING;
}
