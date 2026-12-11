// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .my-rsvp :focus-visible { outline: 2px solid var(--brand-fg, white); outline-offset: 3px; }
  @keyframes rsvpRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .rise { animation: rsvpRise 450ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .pulse-soft { animation: rsvpPulse 800ms cubic-bezier(0.2, 0.7, 0.2, 1) infinite alternate; }
  @keyframes rsvpPulse { from { opacity: .45; } to { opacity: .85; } }
  @media (prefers-reduced-motion: reduce) { .rise, .pulse-soft { animation: none; } .my-rsvp * { transition: none !important; } }
</style>

<div class="my-rsvp min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody" style="padding:22px 14px 58px">
  <div class="mx-auto w-full" style="max-width:1040px">

    <header class="rise" style="padding-bottom:22px">
      <div class="flex flex-wrap items-center" style="gap:11px;padding-bottom:12px">
        <span uiBadge [attr.variant]="rsvpStatus() === 'confirmed' ? 'success' : 'danger'" style="font-size:12px">{{ rsvpStatus() === 'confirmed' ? 'Place confirmed' : 'Place released' }}</span>
        <span style="font-size:13px;font-variant-numeric:tabular-nums" [style.color]="ink()">Link opened 11 December 2026</span>
      </div>
      <h1 class="font-semibold" style="font-size:28px;line-height:1.15;letter-spacing:-0.01em">My RSVP</h1>
      <p style="font-size:15px;line-height:1.55;max-width:62ch;padding-top:12px" [style.color]="ink()">
        Kuura Winter Sessions, Saturday 23 January 2027. Change the name on your place or give it back. No sign-in: this link came from your confirmation email and works only for you.
      </p>
    </header>

    @switch (state()) {

      @case ('loading') {
        <div class="grid lg:grid-cols-12" style="gap:14px" aria-busy="true" aria-live="polite">
          <p class="sr-only">Checking your link.</p>
          <div class="lg:col-span-7 pulse-soft" style="border-radius:50px;height:340px;border-width:1px" [style.background-color]="panel()" [style.border-color]="line()"></div>
          <div class="lg:col-span-5 pulse-soft" style="border-radius:50px;height:340px;border-width:1px" [style.background-color]="panel()" [style.border-color]="line()"></div>
        </div>
      }

      @case ('invalid') {
        <section class="rise" uiCard style="border-radius:50px;border-width:1px;padding:22px" [style.background-color]="panel()" [style.border-color]="line()">
          <div class="flex items-start" style="gap:14px">
            <ui-icon name="AlertCircle" class="h-6 w-6 shrink-0" aria-hidden="true" [style.color]="alert()"></ui-icon>
            <div style="max-width:62ch">
              <h2 class="font-semibold" style="font-size:21px">This link is not valid</h2>
              <p style="font-size:15px;line-height:1.55;padding-top:12px" [style.color]="ink()">
                It has already been used to cancel, or a character changed when the email was forwarded. Nothing on the guest list was altered.
              </p>
              <p style="font-size:13px;line-height:1.55;padding-top:11px" [style.color]="ink()">
                Ask the organiser to send your confirmation email again, or open the event page and RSVP from scratch if places are left.
              </p>
              <div class="flex flex-wrap" style="gap:11px;padding-top:22px">
                <button uiButton type="button" class="font-semibold" style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="navigate('public-event')">Open the event page</button>
                <button uiButton variant="secondary" type="button" style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px;border-width:1px;background-color:transparent" [style.border-color]="line()" [style.color]="brand.primaryColor" (click)="navigate('sign-in')">Organising events? Sign in</button>
              </div>
            </div>
          </div>
        </section>
      }

      @case ('cancelled') {
        <section class="rise" uiCard style="border-radius:50px;border-width:1px;padding:22px" [style.background-color]="panel()" [style.border-color]="line()">
          <div class="flex items-start" style="gap:14px">
            <ui-icon name="CheckCircle" class="h-6 w-6 shrink-0" aria-hidden="true" [style.color]="brand.primaryColor"></ui-icon>
            <div style="max-width:62ch">
              <h2 class="font-semibold" style="font-size:21px">Your RSVP is cancelled</h2>
              <p style="font-size:15px;line-height:1.55;padding-top:12px" [style.color]="ink()">
                We erased your name and email from Kuura Winter Sessions on 11 December 2026. The organiser no longer holds anything about you for this event, and this link now stops working.
              </p>
              <p style="font-size:15px;line-height:1.55;padding-top:11px;font-variant-numeric:tabular-nums">
                Your place went back to the event: {{ placesLeft() }} of {{ maxGuests }} places are free.
              </p>
              <div class="flex flex-wrap" style="gap:11px;padding-top:22px">
                <button uiButton type="button" class="font-semibold" style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="navigate('public-event')">Open the event page</button>
              </div>
            </div>
          </div>
        </section>
      }

      @default {
        <div class="grid lg:grid-cols-12" style="gap:14px">

          <section uiCard class="lg:col-span-7 relative" style="border-radius:50px;border-width:1px;padding:0;overflow:hidden" [style.background-color]="panel()" [style.border-color]="line()" (keydown.escape)="closeConfirm()">
            <span aria-hidden="true" class="absolute left-0 top-0 h-full" style="width:6px" [style.background-color]="brand.accentColor"></span>

            <div style="padding:22px 22px 14px 32px">
              <h2 class="font-semibold" style="font-size:21px">Your place</h2>
              <p style="font-size:13px;padding-top:6px" [style.color]="ink()">Held for {{ savedEmail }}. The email address stays as it is.</p>

              @if (banner(); as b) {
                <div class="rise flex items-start" role="status" style="gap:11px;border-radius:22px;border-width:1px;padding:12px 14px;margin-top:14px" [style.border-color]="b.kind === 'error' ? brand.accentColor : line()" [style.background-color]="b.kind === 'error' ? tint() : 'transparent'">
                  <ui-icon [name]="b.kind === 'error' ? 'AlertCircle' : 'Check'" class="h-4 w-4 shrink-0" style="margin-top:2px" aria-hidden="true" [style.color]="b.kind === 'error' ? alert() : brand.primaryColor"></ui-icon>
                  <p style="font-size:13px;line-height:1.5" [style.color]="b.kind === 'error' ? alert() : brand.primaryColor">{{ b.text }}</p>
                </div>
              }

              <div style="padding-top:14px">
                <label uiLabel for="guest-name" class="block font-semibold" style="font-size:13px">Your name on the guest list</label>
                <p id="guest-name-help" style="font-size:13px;line-height:1.5;padding-top:6px" [style.color]="ink()">This is the only name the organiser sees. Saving a change keeps the same place, it does not add a second one.</p>
                <input uiInput id="guest-name" name="guest_name" type="text" autocomplete="name" [(ngModel)]="draftName"
                       class="w-full"
                       style="border-radius:50px;border-width:1px;font-size:15px;min-height:44px;padding:0 22px;margin-top:11px"
                       [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.border-color]="fieldError() ? brand.accentColor : line()"
                       [attr.aria-invalid]="fieldError() ? 'true' : null"
                       [attr.aria-describedby]="fieldError() ? 'guest-name-error' : 'guest-name-help'">
                @if (fieldError(); as fe) {
                  <p id="guest-name-error" class="flex items-center rise" role="alert" style="gap:6px;font-size:13px;padding-top:11px" [style.color]="alert()">
                    <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>{{ fe }}
                  </p>
                }

                <div class="flex flex-wrap items-center" style="gap:14px;padding-top:14px">
                  <button uiButton type="button" class="font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                          style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px;transition:transform 450ms cubic-bezier(0.2,0.7,0.2,1)"
                          [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                          [disabled]="!dirty()" (click)="saveName()">Save name</button>
                  <span style="font-size:13px" [style.color]="ink()">{{ dirty() ? 'Not saved yet' : 'Saved ' + lastSaved() }}</span>
                </div>
              </div>
            </div>

            <div class="relative" style="padding:0 22px 0 32px">
              <span aria-hidden="true" class="absolute block rounded-full" style="width:22px;height:22px;left:-11px;top:-11px" [style.background-color]="brand.backgroundColor"></span>
              <span aria-hidden="true" class="absolute block rounded-full" style="width:22px;height:22px;right:-11px;top:-11px" [style.background-color]="brand.backgroundColor"></span>
              <hr uiSeparator style="border-top-width:1px;border-top-style:dashed;height:0" [style.border-color]="line()">
            </div>

            <div style="padding:14px 22px 22px 32px">
              <h3 class="font-semibold" style="font-size:15px">Can no longer come?</h3>
              <p style="font-size:13px;line-height:1.5;padding-top:6px;max-width:56ch" [style.color]="ink()">
                Cancelling frees your place for someone else and erases your name and email from this event.
              </p>

              @if (!confirming()) {
                <button uiButton variant="secondary" type="button" class="inline-flex items-center"
                        style="gap:6px;border-radius:50px;font-size:15px;min-height:44px;padding:0 22px;border-width:1px;background-color:transparent;margin-top:14px"
                        [style.border-color]="brand.accentColor" [style.color]="brand.primaryColor"
                        (click)="confirming.set(true)">
                  <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>Cancel my RSVP
                </button>
              } @else {
                <div class="rise" role="group" aria-labelledby="confirm-heading" style="border-radius:22px;border-width:1px;padding:14px;margin-top:14px" [style.border-color]="brand.accentColor" [style.background-color]="tint()">
                  <h4 id="confirm-heading" class="font-semibold" style="font-size:15px">Cancel and erase your details?</h4>
                  <p style="font-size:13px;line-height:1.5;padding-top:6px;max-width:56ch" [style.color]="ink()">
                    {{ savedName() }} and {{ savedEmail }} are deleted from Kuura Winter Sessions, and the place goes back to the event. This cannot be undone, though you can RSVP again while places last.
                  </p>
                  <div class="flex flex-wrap" style="gap:11px;padding-top:14px">
                    <button uiButton type="button" class="font-semibold" style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="cancelRsvp()">Yes, cancel my RSVP</button>
                    <button uiButton variant="secondary" type="button" style="border-radius:50px;font-size:15px;min-height:44px;padding:0 22px;border-width:1px;background-color:transparent" [style.border-color]="line()" [style.color]="brand.primaryColor" (click)="closeConfirm()">Keep my place</button>
                  </div>
                </div>
              }
            </div>
          </section>

          <section uiCard class="lg:col-span-5" style="border-radius:50px;border-width:1px;padding:22px" [style.background-color]="panel()" [style.border-color]="line()">
            <h2 class="font-semibold" style="font-size:21px">Event details</h2>
            <dl style="padding-top:14px">
              @for (row of eventRows; track row.term) {
                <div style="padding:11px 0;border-top-width:1px" [style.border-color]="line()">
                  <dt style="font-size:13px" [style.color]="ink()">{{ row.term }}</dt>
                  <dd style="font-size:15px;line-height:1.45;padding-top:6px;font-variant-numeric:tabular-nums">{{ row.value }}</dd>
                </div>
              }
            </dl>
            <p style="font-size:13px;line-height:1.5;padding-top:14px" [style.color]="ink()">
              Questions about the night itself go to the organiser, whose address is in your confirmation email.
            </p>
          </section>
        </div>

        <h2 class="sr-only">Your RSVP at a glance</h2>
        <div class="grid sm:grid-cols-3" style="gap:14px;margin-top:14px">
          @for (s of stats(); track s.label) {
            <div style="border-radius:50px;border-width:1px;padding:22px" [style.background-color]="panel()" [style.border-color]="line()">
              <p style="font-size:13px" [style.color]="ink()">{{ s.label }}</p>
              <p class="font-semibold" style="font-size:28px;line-height:1.1;padding-top:6px;font-variant-numeric:tabular-nums">{{ s.value }}</p>
              <p style="font-size:13px;line-height:1.5;padding-top:6px" [style.color]="ink()">{{ s.hint }}</p>
            </div>
          }
        </div>
      }
    }

    <hr uiSeparator style="border-top-width:1px;margin:58px 0 14px" [style.border-color]="line()">
    <div class="flex flex-wrap items-center" style="gap:11px">
      <span style="font-size:12px" [style.color]="ink()">Preview this link as:</span>
      @for (s of previews; track s.key) {
        <button uiButton variant="secondary" type="button"
                style="border-radius:50px;font-size:12px;min-height:44px;padding:0 14px;border-width:1px;background-color:transparent"
                [style.border-color]="state() === s.key ? brand.accentColor : line()"
                [style.color]="brand.primaryColor"
                [attr.aria-pressed]="state() === s.key"
                (click)="setState(s.key)">{{ s.label }}</button>
      }
    </div>
    <p style="font-size:12px;line-height:1.5;padding-top:12px;max-width:62ch" [style.color]="ink()">
      rsvp angular fastapi keeps your name and email only while your RSVP stands. Cancel here, and both are erased the same moment.
    </p>
  </div>
</div>
`;

@Component({
  selector: "app-my-rsvp-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  maxGuests = 120;
  savedEmail = 'noora.lindqvist@kuulas.fi';

  state = signal('ready');
  rsvpStatus = signal('confirmed');
  confirmed = signal(93);
  savedName = signal('Noora Lindqvist');
  draftName = signal('Noora Lindqvist');
  lastSaved = signal('4 December 2026');
  fieldError = signal(null);
  banner = signal(null);
  confirming = signal(false);

  previews = [
    { key: 'ready', label: 'Valid link' },
    { key: 'loading', label: 'Checking' },
    { key: 'saveFailed', label: 'Save failed' },
    { key: 'invalid', label: 'Link not valid' },
    { key: 'cancelled', label: 'Cancelled' }
  ];

  eventRows = [
    { term: 'Event', value: 'Kuura Winter Sessions' },
    { term: 'Date', value: 'Saturday 23 January 2027, doors 19:30' },
    { term: 'Place', value: 'Vanha Autotalli, Hameentie 44, Helsinki' },
    { term: 'Guest list', value: 'Private. Only the organiser sees it.' }
  ];

  ink = computed(() => 'color-mix(in srgb, ' + this.brand.primaryColor + ' 74%, ' + this.brand.backgroundColor + ')');
  line = computed(() => 'color-mix(in srgb, ' + this.brand.primaryColor + ' 18%, ' + this.brand.backgroundColor + ')');
  panel = computed(() => 'color-mix(in srgb, ' + this.brand.primaryColor + ' 5%, ' + this.brand.backgroundColor + ')');
  tint = computed(() => 'color-mix(in srgb, ' + this.brand.accentColor + ' 16%, ' + this.brand.backgroundColor + ')');
  alert = computed(() => 'color-mix(in srgb, ' + this.brand.accentColor + ' 40%, ' + this.brand.primaryColor + ')');

  placesLeft = computed(() => this.maxGuests - this.confirmed());
  dirty = computed(() => (this.draftName() || '').trim() !== this.savedName());

  stats = computed(() => [
    { label: 'Places left', value: String(this.placesLeft()), hint: 'of ' + this.maxGuests + ' at Vanha Autotalli' },
    { label: 'Your RSVP', value: this.rsvpStatus() === 'confirmed' ? 'Confirmed' : 'Cancelled', hint: 'Recorded ' + this.lastSaved() },
    { label: 'We hold', value: 'Name, email', hint: 'Both erased the moment you cancel' }
  ]);

  setState(key) {
    this.confirming.set(false);
    if (key === 'saveFailed') {
      this.state.set('ready');
      this.fieldError.set(null);
      this.banner.set({ kind: 'error', text: 'We could not save that name: the connection dropped halfway. Your link is still good and what you typed is still here, so try Save name again.' });
      return;
    }
    this.banner.set(null);
    this.fieldError.set(null);
    if (key === 'cancelled') {
      this.rsvpStatus.set('cancelled');
      this.confirmed.set(92);
    } else {
      this.rsvpStatus.set('confirmed');
      this.confirmed.set(93);
      this.draftName.set(this.savedName());
    }
    this.state.set(key);
  }

  saveName() {
    const value = (this.draftName() || '').trim();
    if (!value) {
      this.fieldError.set('Enter the name you want on the guest list.');
      this.banner.set(null);
      return;
    }
    if (value.length < 2) {
      this.fieldError.set('Use at least two characters so the organiser can find you on the door.');
      this.banner.set(null);
      return;
    }
    this.fieldError.set(null);
    this.savedName.set(value);
    this.draftName.set(value);
    this.lastSaved.set('just now');
    this.banner.set({ kind: 'ok', text: 'Saved. The guest list now shows ' + value + ', and you still hold one place.' });
  }

  closeConfirm() {
    this.confirming.set(false);
  }

  cancelRsvp() {
    this.confirming.set(false);
    this.rsvpStatus.set('cancelled');
    this.confirmed.set(this.confirmed() - 1);
    this.banner.set(null);
    this.state.set('cancelled');
  }
}
