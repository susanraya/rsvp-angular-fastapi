// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  @keyframes rsvpRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .rsvp-rise { animation: rsvpRise 450ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .rsvp-focus:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  .rsvp-seg { transition: background-color 700ms cubic-bezier(0.2, 0.7, 0.2, 1); }
  @media (prefers-reduced-motion: reduce) { .rsvp-rise { animation: none; } .rsvp-seg { transition: none; } }
</style>

<div class="min-h-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="mx-auto w-full max-w-[1080px] px-[14px] py-[22px] sm:px-[22px]">

    @if (view() === 'loading') {
      <div aria-busy="true" aria-live="polite" class="space-y-[22px]">
        <p class="text-[13px] opacity-70">Opening the invitation.</p>
        <div class="h-[92px] w-full animate-pulse" [style.background-color]="lineSoft" [style.border-radius.px]="22"></div>
        <div class="grid gap-[22px] lg:grid-cols-12">
          <div class="h-[380px] animate-pulse lg:col-span-7" [style.background-color]="lineSoft" [style.border-radius.px]="50"></div>
          <div class="h-[380px] animate-pulse lg:col-span-5" [style.background-color]="lineSoft" [style.border-radius.px]="50"></div>
        </div>
      </div>
    } @else if (view() === 'error') {
      <div uiCard class="rsvp-rise p-[22px]" [style.background-color]="surface" [style.border-color]="line" [style.border-radius.px]="50">
        <div class="flex flex-col gap-[11px] p-[14px] sm:flex-row sm:items-start">
          <ui-icon name="AlertCircle" class="h-5 w-5 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
          <div class="space-y-[11px]">
            <h1 class="text-[21px] font-semibold" [style.font-family]="brand.fontHeading">The invitation did not load</h1>
            <p class="max-w-[52ch] text-[15px] leading-[1.5] opacity-75">The link is fine, but the event details did not come back from the server. Nothing you typed was lost.</p>
            <button uiButton type="button" class="rsvp-focus min-h-[44px] px-[22px]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="retry()">Try again</button>
          </div>
        </div>
      </div>
    } @else if (view() === 'gone') {
      <div class="rsvp-rise">
        <ui-empty title="This invitation is no longer available" description="The organiser deleted this event, so RSVPs are closed and every guest record was erased.">
          <button uiButton type="button" class="rsvp-focus min-h-[44px] px-[22px]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="navigate('sign-in')">Run your own event, free</button>
        </ui-empty>
      </div>
    } @else {

      <header class="rsvp-rise pb-[22px]">
        <div class="flex flex-wrap items-center gap-[11px]">
          @if (view() === 'cancelled') {
            <span uiBadge variant="danger" class="text-[12px]">Cancelled</span>
          } @else if (remaining() <= 0) {
            <span uiBadge variant="warning" class="text-[12px]">Full</span>
          } @else {
            <span uiBadge variant="success" class="text-[12px]">Taking RSVPs</span>
          }
          <p class="text-[13px] opacity-70">No account needed. Replying is free.</p>
        </div>

        <h1 class="mt-[11px] max-w-[18ch] text-[28px] font-semibold leading-[1.15] tracking-tight" [style.font-family]="brand.fontHeading">{{ event.name }}</h1>

        <dl class="mt-[14px] grid gap-[11px] text-[15px] sm:grid-cols-3">
          <div class="flex items-start gap-[11px]">
            <ui-icon name="Calendar" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <div><dt class="text-[12px] opacity-70">Date</dt><dd class="font-medium" style="font-variant-numeric: tabular-nums;">{{ event.dateLabel }}</dd></div>
          </div>
          <div class="flex items-start gap-[11px]">
            <ui-icon name="Clock" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <div><dt class="text-[12px] opacity-70">Starts</dt><dd class="font-medium" style="font-variant-numeric: tabular-nums;">{{ event.timeLabel }}</dd></div>
          </div>
          <div class="flex items-start gap-[11px]">
            <ui-icon name="Home" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
            <div><dt class="text-[12px] opacity-70">Place</dt><dd class="font-medium">{{ event.place }}</dd></div>
          </div>
        </dl>

        <div class="mt-[22px] border-t pt-[14px]" [style.border-color]="line">
          <div class="flex flex-wrap items-baseline justify-between gap-[11px]">
            <p class="text-[15px] font-medium" style="font-variant-numeric: tabular-nums;">{{ placesLine() }}</p>
            <p class="text-[13px] opacity-70" style="font-variant-numeric: tabular-nums;">{{ confirmed() }} of {{ event.max_guests }} places taken</p>
          </div>
          <div class="mt-[11px] flex gap-[6px]" role="img" [attr.aria-label]="confirmed() + ' of ' + event.max_guests + ' places taken'">
            @for (seg of segments(); track $index) {
              <span class="rsvp-seg h-[10px] flex-1 rounded-full" [style.background-color]="seg ? brand.accentColor : lineSoft"></span>
            }
          </div>
        </div>
      </header>

      <div class="grid gap-[22px] lg:grid-cols-12">

        <section class="lg:col-span-7">
          <div uiCard class="border p-[22px]" [style.background-color]="surface" [style.border-color]="line" [style.border-radius.px]="50">

            @if (view() === 'done') {
              <div class="rsvp-rise space-y-[14px] p-[11px]">
                <div class="flex items-center gap-[11px]">
                  <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                  <h2 class="text-[21px] font-semibold" [style.font-family]="brand.fontHeading">You are on the list, {{ savedName() }}</h2>
                </div>
                <p class="max-w-[56ch] text-[15px] leading-[1.5] opacity-80">A confirmation is on its way to {{ savedEmail() }}. It holds the date, the address and a private link you can use to change your name or give up your place.</p>
                <div class="border-t pt-[14px]" [style.border-color]="line">
                  <p class="text-[13px] opacity-70" style="font-variant-numeric: tabular-nums;">{{ placesLine() }}</p>
                </div>
                <div class="flex flex-wrap gap-[11px] pt-[6px]">
                  <button uiButton type="button" class="rsvp-focus min-h-[48px] px-[22px] text-[15px]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="navigate('my-rsvp')">Manage my RSVP</button>
                  <button uiButton variant="secondary" type="button" class="rsvp-focus min-h-[48px] border bg-transparent px-[22px] text-[15px]" [style.border-color]="line" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="rsvpAnother()">RSVP for someone else</button>
                </div>
              </div>
            } @else if (view() === 'cancelled') {
              <div class="rsvp-rise space-y-[14px] p-[11px]">
                <h2 class="text-[21px] font-semibold" [style.font-family]="brand.fontHeading">This event was cancelled</h2>
                <p class="max-w-[56ch] text-[15px] leading-[1.5] opacity-80">The organiser cancelled it on 4 December 2026 and emailed everyone who had replied. The guest list was erased at the same time, so no names or addresses are held for this event.</p>
                <p class="text-[13px] opacity-70">If you were told about a new date, you will get a fresh link for it.</p>
              </div>
            } @else if (remaining() <= 0) {
              <div class="rsvp-rise space-y-[14px] p-[11px]">
                <div class="flex items-center gap-[11px]">
                  <ui-icon name="Users" class="h-5 w-5" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                  <h2 class="text-[21px] font-semibold" [style.font-family]="brand.fontHeading">All {{ event.max_guests }} places are taken</h2>
                </div>
                <p class="max-w-[56ch] text-[15px] leading-[1.5] opacity-80">The organiser capped this event at {{ event.max_guests }} guests, so no further replies can be recorded. If someone gives up a place it opens again here, usually within a day or two.</p>
                <button uiButton variant="secondary" type="button" class="rsvp-focus min-h-[48px] border bg-transparent px-[22px] text-[15px]" [style.border-color]="line" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="refreshPlaces()">Check places again</button>
              </div>
            } @else {
              <form class="space-y-[14px] p-[11px]" novalidate (submit)="submit($event)">
                <div class="space-y-[6px]">
                  <h2 class="text-[21px] font-semibold" [style.font-family]="brand.fontHeading">Reply to this invitation</h2>
                  <p class="text-[13px] opacity-70">Two details and you are done. The organiser sees your reply; other guests never do.</p>
                </div>

                @if (alert(); as a) {
                  <div role="alert" class="rsvp-rise flex gap-[11px] border p-[14px]" [style.border-color]="brand.accentColor" [style.background-color]="accentSoft" [style.border-radius.px]="22">
                    <ui-icon name="AlertCircle" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
                    <div class="space-y-[6px]">
                      <p class="text-[14px] font-semibold">{{ a.title }}</p>
                      <p class="text-[13px] leading-[1.5] opacity-85">{{ a.body }}</p>
                      @if (a.cta) {
                        <button uiButton variant="secondary" type="button" class="rsvp-focus mt-[6px] min-h-[44px] border bg-transparent px-[22px] text-[13px]" [style.border-color]="line" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="navigate('my-rsvp')">{{ a.cta }}</button>
                      }
                    </div>
                  </div>
                }

                <div class="space-y-[6px]">
                  <label uiLabel for="guest-name" class="text-[14px] font-medium">Your name</label>
                  <p id="guest-name-help" class="text-[12px] opacity-70">As the organiser should read it on the door list.</p>
                  <input uiInput id="guest-name" name="guest_name" type="text" autocomplete="name" class="rsvp-focus min-h-[48px] w-full border bg-transparent px-[22px] text-[15px]"
                    [style.border-color]="nameError() ? brand.accentColor : line" [style.background-color]="fieldBg" [style.color]="brand.primaryColor" [style.border-radius.px]="50"
                    [attr.aria-invalid]="nameError() ? 'true' : null" [attr.aria-describedby]="nameError() ? 'guest-name-error' : 'guest-name-help'"
                    [(ngModel)]="guestName" />
                  @if (nameError()) {
                    <p id="guest-name-error" class="flex items-center gap-[6px] text-[13px]" [style.color]="brand.accentColor"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ nameError() }}</p>
                  }
                </div>

                <div class="space-y-[6px]">
                  <label uiLabel for="guest-email" class="text-[14px] font-medium">Your email</label>
                  <p id="guest-email-help" class="text-[12px] opacity-70">Your confirmation and your cancel link go here. One reply per address.</p>
                  <input uiInput id="guest-email" name="guest_email" type="email" autocomplete="email" [attr.placeholder]="emailExample" class="rsvp-focus min-h-[48px] w-full border bg-transparent px-[22px] text-[15px]"
                    [style.border-color]="emailError() ? brand.accentColor : line" [style.background-color]="fieldBg" [style.color]="brand.primaryColor" [style.border-radius.px]="50"
                    [attr.aria-invalid]="emailError() ? 'true' : null" [attr.aria-describedby]="emailError() ? 'guest-email-error' : 'guest-email-help'"
                    [(ngModel)]="guestEmail" />
                  @if (emailError()) {
                    <p id="guest-email-error" class="flex items-center gap-[6px] text-[13px]" [style.color]="brand.accentColor"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ emailError() }}</p>
                  }
                </div>

                <div class="border-t pt-[14px]" [style.border-color]="line">
                  <h3 class="text-[14px] font-semibold">What happens to your details</h3>
                  <p class="mt-[6px] max-w-[60ch] text-[13px] leading-[1.5] opacity-75">Your name and email are stored only to run this event: the organiser uses them for the guest list, and we use them to send your confirmation. They are erased when you cancel, when the organiser removes you, or when the event is cancelled or deleted. Nothing is shared with anyone else and nothing is used for marketing.</p>
                </div>

                <button uiButton type="submit" class="rsvp-focus w-full min-h-[48px] px-[22px] text-[15px] font-semibold disabled:opacity-60"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.border-radius.px]="50" [disabled]="sending()">
                  @if (sending()) { <span>Sending your RSVP</span> } @else { <span>Count me in</span> }
                </button>
                <p class="text-center text-[12px] opacity-70">Free, and never a payment detail asked.</p>
              </form>
            }
          </div>
        </section>

        <aside class="space-y-[22px] lg:col-span-5">
          <div uiCard class="border p-[22px]" [style.background-color]="surface" [style.border-color]="line" [style.border-radius.px]="50">
            <h2 class="text-[15px] font-semibold" [style.font-family]="brand.fontHeading">Places</h2>
            <div class="mt-[11px]" style="font-variant-numeric: tabular-nums;">
              <ui-stat label="Places left" [value]="remaining()" [hint]="'of ' + event.max_guests + ' maximum'"></ui-stat>
            </div>
            <div class="mt-[14px] flex flex-wrap items-center justify-between gap-[11px] border-t pt-[14px]" [style.border-color]="line">
              <p class="text-[12px] opacity-70">Checked {{ lastChecked() }}</p>
              <button uiButton variant="secondary" type="button" class="rsvp-focus min-h-[44px] border bg-transparent px-[22px] text-[13px]" [style.border-color]="line" [style.color]="brand.primaryColor" [style.border-radius.px]="50" (click)="refreshPlaces()">Refresh places</button>
            </div>
            <p class="mt-[11px] text-[12px] leading-[1.5] opacity-70">Who has replied stays between the guest and the organiser, so this page shows a count and nothing more.</p>
          </div>

          <div uiCard class="border p-[22px]" [style.background-color]="surface" [style.border-color]="line" [style.border-radius.px]="50">
            <h2 class="text-[15px] font-semibold" [style.font-family]="brand.fontHeading">How your RSVP works</h2>
            <ul class="mt-[11px]">
              @for (step of steps; track step.title; let last = $last) {
                <li class="flex gap-[11px] py-[11px]" [class.border-b]="!last" [style.border-color]="line">
                  <ui-icon [name]="step.icon" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                  <div>
                    <p class="text-[14px] font-medium">{{ step.title }}</p>
                    <p class="mt-[6px] text-[13px] leading-[1.5] opacity-75">{{ step.body }}</p>
                  </div>
                </li>
              }
            </ul>
          </div>
        </aside>
      </div>

      <p class="mt-[22px] text-[12px] opacity-70">Invitation link: {{ event.slug }}. Organising something yourself? <button type="button" class="rsvp-focus underline underline-offset-4" (click)="navigate('sign-in')">Create an event</button>.</p>
    }

    <div class="mt-[58px] border-t pt-[14px]" [style.border-color]="lineSoft">
      <p id="preview-label" class="text-[12px] opacity-60">Preview this page in another state</p>
      <div class="mt-[11px] flex flex-wrap gap-[6px]" role="group" aria-labelledby="preview-label">
        @for (p of previews; track p.key) {
          <button type="button" class="rsvp-focus min-h-[44px] border px-[22px] text-[12px]"
            [style.border-color]="p.key === preview() ? brand.accentColor : lineSoft"
            [style.color]="brand.primaryColor" [style.border-radius.px]="50"
            [attr.aria-pressed]="p.key === preview()"
            (click)="setPreview(p.key)">{{ p.label }}</button>
        }
      </div>
    </div>
  </div>
</div>
`;

@Component({
  selector: "app-public-event-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  line = 'rgba(252, 250, 251, 0.15)';
  lineSoft = 'rgba(252, 250, 251, 0.09)';
  surface = 'rgba(252, 250, 251, 0.04)';
  fieldBg = 'rgba(252, 250, 251, 0.06)';
  accentSoft = 'rgba(200, 16, 46, 0.22)';
  emailExample = 'you.name@example.com';

  event = {
    name: 'Harbour Lights Winter Social',
    dateLabel: 'Sat 19 Dec 2026',
    timeLabel: '19:30',
    place: 'Bokeh Hall, 42 Wharf Road, Bristol',
    max_guests: 80,
    slug: 'harbour-lights-winter-26'
  };

  steps = [
    { icon: 'CheckCircle', title: 'A confirmation lands in your inbox', body: 'With the date, the address and the organiser as the reply-to.' },
    { icon: 'Edit', title: 'Your own private link', body: 'Use it to correct your name or give up your place. No password, no account.' },
    { icon: 'Trash', title: 'Erased when you leave', body: 'Cancel and your name and email are deleted, and the place goes back to the pool.' }
  ];

  previews = [
    { key: 'open', label: 'Taking RSVPs' },
    { key: 'loading', label: 'Loading' },
    { key: 'error', label: 'Failed to load' },
    { key: 'duplicate', label: 'Already replied' },
    { key: 'full', label: 'Full' },
    { key: 'cancelled', label: 'Cancelled' },
    { key: 'gone', label: 'Event deleted' }
  ];

  // taken addresses are never rendered, only matched against
  taken = ['mira.okonjo@gmail.com', 'tomas.lindqvist@fastmail.com', 'dara.whelan@hey.com', 'r.sandoval@claranet.co.uk'];

  view = signal('open');
  preview = signal('open');
  confirmed = signal(73);
  lastChecked = signal('4 minutes ago');
  guestName = signal('');
  guestEmail = signal('');
  savedName = signal('');
  savedEmail = signal('');
  nameError = signal('');
  emailError = signal('');
  alert = signal(null);
  sending = signal(false);
  timer = null;

  remaining = computed(() => Math.max(0, this.event.max_guests - this.confirmed()));

  placesLine = computed(() => {
    const left = this.remaining();
    if (left === 0) return 'No places left';
    if (left === 1) return '1 place left of ' + this.event.max_guests;
    return left + ' places left of ' + this.event.max_guests;
  });

  segments = computed(() => {
    const total = 20;
    const taken = this.confirmed() / this.event.max_guests;
    let filled = Math.round(taken * total);
    if (filled >= total && this.remaining() > 0) filled = total - 1;
    const out = [];
    for (let i = 0; i < total; i++) out.push(i < filled);
    return out;
  });

  setPreview(key) {
    this.preview.set(key);
    this.alert.set(null);
    this.nameError.set('');
    this.emailError.set('');
    this.sending.set(false);
    if (key === 'full') {
      this.confirmed.set(this.event.max_guests);
      this.view.set('open');
    } else if (key === 'duplicate') {
      this.confirmed.set(73);
      this.view.set('open');
      this.guestName.set('Mira Okonjo');
      this.guestEmail.set('mira.okonjo@gmail.com');
      this.alert.set({
        title: 'This email has already responded',
        body: 'mira.okonjo@gmail.com is on the list for this event. Use the link in that confirmation email to change the name or give up the place.',
        cta: 'Open my RSVP'
      });
    } else {
      this.confirmed.set(73);
      this.view.set(key === 'open' ? 'open' : key);
    }
  }

  retry() {
    this.preview.set('open');
    this.view.set('open');
    this.lastChecked.set('just now');
  }

  refreshPlaces() {
    this.lastChecked.set('just now');
  }

  rsvpAnother() {
    this.guestName.set('');
    this.guestEmail.set('');
    this.alert.set(null);
    this.view.set('open');
    this.preview.set('open');
  }

  submit(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    this.alert.set(null);
    this.nameError.set('');
    this.emailError.set('');

    const name = (this.guestName() || '').trim();
    const email = (this.guestEmail() || '').trim().toLowerCase();
    let ok = true;

    if (!name) {
      this.nameError.set('Add the name the organiser should expect at the door.');
      ok = false;
    }
    if (!email) {
      this.emailError.set('Add an email so your confirmation has somewhere to go.');
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      this.emailError.set('That address is missing something. It should look like ' + this.emailExample + '.');
      ok = false;
    }
    if (!ok) return;

    if (this.remaining() <= 0) {
      this.alert.set({
        title: 'The last place went while you were typing',
        body: 'All ' + this.event.max_guests + ' places are taken, so this reply was not recorded. Your details are still here if a place frees up.',
        cta: null
      });
      return;
    }

    if (this.taken.indexOf(email) !== -1) {
      this.alert.set({
        title: 'This email has already responded',
        body: email + ' is already on the list for this event. Use the link in that confirmation email to change the name or give up the place.',
        cta: 'Open my RSVP'
      });
      return;
    }

    this.sending.set(true);
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.taken.push(email);
      this.confirmed.update((n) => n + 1);
      this.savedName.set(name.split(' ')[0]);
      this.savedEmail.set(email);
      this.lastChecked.set('just now');
      this.sending.set(false);
      this.view.set('done');
      this.preview.set('open');
      this.guestName.set('');
      this.guestEmail.set('');
    }, 650);
  }
}
