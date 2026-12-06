import { Component, inject } from '@angular/core';
import { InvitationService } from '../invitation.service';
import { WEDDING } from '../wedding.config';

@Component({
  selector: 'div[appGate]',
  templateUrl: './gate.component.html',
  host: { id: 'gate', '[class.opened]': 'invitation.opened()', '[attr.inert]': "invitation.opened() ? '' : null" },
})
export class GateComponent {
  readonly invitation = inject(InvitationService);
  readonly w = WEDDING;
}
