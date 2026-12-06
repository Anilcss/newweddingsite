import { Component, input } from '@angular/core';

@Component({ selector: 'app-event-icon', templateUrl: './event-icon.component.html' })
export class EventIconComponent {
  readonly name = input.required<string>();
}
