import { Component, inject } from '@angular/core';
import { InvitationService } from '../invitation.service';
import { SeenDirective } from '../seen.directive';
import { DATE_TEXT, WEDDING } from '../wedding.config';

@Component({
  selector: 'div[appClosing]',
  templateUrl: './closing.component.html',
  hostDirectives: [SeenDirective],
  host: { id: 'bye', class: 'sc2' },
})
export class ClosingComponent {
  readonly invitation = inject(InvitationService);
  readonly w = WEDDING;
  readonly dateText = DATE_TEXT;
}
