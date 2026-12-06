import { Injectable, signal } from '@angular/core';
import { WEDDING } from './wedding.config';

/** Looping background music. It starts from a tap, because browsers block sound before one. */
@Injectable({ providedIn: 'root' })
export class MusicService {
  readonly playing = signal(false);
  private readonly audio = new Audio(WEDDING.music);
  private wanted = true;
  private started = false;
  private fade: ReturnType<typeof setInterval> | undefined;

  constructor() {
    this.audio.loop = true;
    this.audio.addEventListener('pause', () => this.playing.set(false));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.audio.pause();
      else if (this.wanted && this.started) this.play();
    });
  }

  /** Called when the doors are opened; respects a guest who switched the music off. */
  start(): void {
    if (this.wanted && this.audio.paused) this.play();
  }

  toggle(): void {
    this.wanted = this.audio.paused;
    if (this.wanted) this.play();
    else this.audio.pause();
  }

  private play(): void {
    this.audio.volume = 0;
    this.audio.play().then(() => {
      this.started = true;
      this.playing.set(true);
      clearInterval(this.fade);
      this.fade = setInterval(() => {
        this.audio.volume = Math.min(0.7, this.audio.volume + 0.035);
        if (this.audio.volume >= 0.7) clearInterval(this.fade);
      }, 100);
    }).catch(() => this.playing.set(false));
  }
}
