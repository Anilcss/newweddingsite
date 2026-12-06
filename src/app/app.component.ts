import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, viewChild } from '@angular/core';
import { ClosingComponent } from './closing/closing.component';
import { FestivitiesComponent } from './festivities/festivities.component';
import { FloraComponent } from './flora/flora.component';
import { GateComponent } from './gate/gate.component';
import { InvitationService } from './invitation.service';
import { LocationComponent } from './location/location.component';
import { startMotion } from './motion';
import { MusicService } from './music.service';
import { SaveDateComponent } from './save-date/save-date.component';
import { startShower } from './shower/shower-engine';
import { SkyComponent } from './sky/sky.component';
import { StoryComponent } from './story/story.component';

@Component({
  selector: 'app-root',
  imports: [GateComponent, SaveDateComponent, FestivitiesComponent, StoryComponent, LocationComponent, ClosingComponent, SkyComponent, FloraComponent],
  template: `
    <section #pages id="p3" [attr.inert]="invitation.opened() ? null : ''">
      <div class="scr"><div appSaveDate (next)="show(festivities)"></div></div>
      <div class="scr" #festivities><div appFestivities></div></div>
      <div class="scr"><div appStory></div></div>
      <div class="scr"><div appLocation></div></div>
      <div class="scr end"><div appClosing></div></div>
    </section>
    <div appGate></div>
    <button id="snd" type="button" aria-label="Music" [attr.aria-pressed]="music.playing()" (click)="music.toggle()">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l10-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="16" cy="16" r="3" /><path class="off" d="M3 3l18 18" /></svg>
    </button>
    <app-sky />
    <app-flora [scroller]="pages" />
  `,
})
export class AppComponent {
  readonly invitation = inject(InvitationService);
  readonly music = inject(MusicService);
  private readonly pages = viewChild.required<ElementRef<HTMLElement>>('pages');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      destroy.onDestroy(startMotion(this.pages().nativeElement));
      destroy.onDestroy(startShower());
    });
    effect(() => {
      if (this.invitation.replays()) this.pages().nativeElement.scrollTo(0, 0);
    });
  }

  show(section: HTMLElement): void {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}
