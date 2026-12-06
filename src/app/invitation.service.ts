import { Injectable, inject, signal } from '@angular/core';
import { MusicService } from './music.service';

/** Whether the palace doors are open. Replaying closes them and resets the page. */
@Injectable({ providedIn: 'root' })
export class InvitationService {
  readonly opened = signal(false);
  readonly replays = signal(0);
  private readonly music = inject(MusicService);

  open(): void {
    this.opened.set(true);
    this.music.start();
  }

  replay(): void {
    this.opened.set(false);
    this.replays.update((count) => count + 1);
  }
}
