// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<style>
  .ev-root :focus-visible { outline: 2px solid currentColor; outline-offset: 2px; border-radius: 50px; }
  @keyframes evRowIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes evFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes evSkel { from { opacity: .35; } to { opacity: .8; } }
  .ev-in { animation: evFade 450ms cubic-bezier(0.2,0.7,0.2,1) both; }
  .ev-new { animation: evRowIn 700ms cubic-bezier(0.2,0.7,0.2,1) both; }
  .ev-sk { animation: evSkel 800ms cubic-bezier(0.2,0.7,0.2,1) infinite alternate; }
  @media (prefers-reduced-motion: reduce) {
    .ev-root *, .ev-in, .ev-new, .ev-sk { animation: none !important; transition-duration: 1ms !important; }
  }
</style>

<div class="ev-root min-h-screen" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
<div class="mx-auto w-full max-w-[1120px] px-[14px] py-[22px] md:px-[22px]">

@if (signedOut()) {
  <section class="ev-in rounded-[50px] border p-[22px] md:p-[58px]" [style.border-color]="tint(14)" [style.background-color]="tint(4)">
    <h1 class="text-[28px] font-semibold leading-tight">Your session has ended</h1>
    <p class="mt-[11px] max-w-[52ch] text-[15px]" [style.color]="tint(70)">You signed out on this device. Your events and guest lists stay on the server, untouched. Sign in again to pick up where you left off.</p>
    <button uiButton class="mt-[22px] min-h-[44px] rounded-full px-[22px] text-[15px] font-semibold transition-colors duration-[450ms]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="navigate('sign-in')">Sign in again</button>
  </section>
} @else {

  <header class="rounded-[50px] border p-[22px] md:p-[58px]" [style.border-color]="tint(14)" [style.background-color]="tint(4)">
    <div class="grid gap-[22px] md:grid-cols-12 md:items-end">
      <div class="md:col-span-7">
        <h1 class="text-[28px] font-semibold leading-tight">My events</h1>
        <p class="mt-[11px] max-w-[52ch] text-[15px]" [style.color]="tint(70)">{{ summary() }}</p>
        <div class="mt-[14px] flex items-center gap-[12px]">
          <ui-avatar [name]="organiserName"></ui-avatar>
          <div>
            <p class="text-[14px]">{{ organiserName }}</p>
            <p class="text-[13px]" [style.color]="tint(70)">susan.raya&#64;quorq.ai</p>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-start gap-[12px] md:col-span-5 md:items-end">
        <button uiButton class="min-h-[44px] rounded-full px-[22px] text-[15px] font-semibold transition-transform duration-[450ms] hover:-translate-y-[2px]" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="openCreate()">
          <ui-icon name="Plus" class="h-4 w-4" aria-hidden="true"></ui-icon>
          Create event
        </button>
        @if (!confirmSignOut()) {
          <button uiButton variant="ghost" size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px]" [style.color]="brand.primaryColor" (click)="confirmSignOut.set(true)">Sign out</button>
        } @else {
          <div class="ev-in flex flex-wrap items-center gap-[12px] rounded-[22px] border p-[12px]" [style.border-color]="tint(26)">
            <span class="text-[13px]">End this session on this device?</span>
            <button uiButton size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px] font-semibold" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="signedOut.set(true)">Yes, sign out</button>
            <button uiButton variant="ghost" size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px]" [style.color]="brand.primaryColor" (click)="confirmSignOut.set(false)">Stay signed in</button>
          </div>
        }
        <p class="text-[12px]" [style.color]="tint(70)">Free to use. No card, no plans.</p>
      </div>
    </div>

    <hr uiSeparator class="my-[22px]" [style.border-color]="tint(14)">

    <div class="grid gap-[14px] sm:grid-cols-3" style="font-variant-numeric: tabular-nums">
      <ui-stat label="Events you own" [value]="events().length" hint="Visible only to you"></ui-stat>
      <ui-stat label="Guests confirmed" [value]="totalGuests()" hint="Across events still running"></ui-stat>
      <ui-stat label="Places still open" [value]="placesLeft()" hint="Before your caps are reached"></ui-stat>
    </div>
  </header>

  <!-- connection state -->
  <div class="mt-[22px]">
    @switch (conn()) {
      @case ('stale') {
        <div role="status" class="ev-in flex flex-wrap items-center justify-between gap-[12px] rounded-[50px] border px-[22px] py-[14px]" [style.border-color]="accentTint(55)" [style.background-color]="accentTint(14)">
          <p class="flex items-center gap-[12px] text-[14px]">
            <ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
            Showing your events as they stood at 14:02. The live connection to the server dropped.
          </p>
          <button uiButton size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px] font-semibold" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="reconnect()">Reconnect</button>
        </div>
      }
      @case ('loading') {
        <p role="status" class="flex items-center gap-[12px] text-[13px]" [style.color]="tint(70)">
          <ui-icon name="Clock" class="h-4 w-4" aria-hidden="true"></ui-icon>
          Reading your events from the server.
        </p>
      }
      @default {
        <p class="flex items-center gap-[12px] text-[13px]" [style.color]="tint(70)">
          <ui-icon name="CheckCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>
          Synced {{ lastSynced() }}.
        </p>
      }
    }
  </div>

  @if (created()) {
    <div role="status" class="ev-in mt-[14px] flex flex-wrap items-center justify-between gap-[12px] rounded-[50px] border px-[22px] py-[14px]" [style.border-color]="tint(26)" [style.background-color]="tint(6)">
      <p class="text-[14px]">"{{ created() }}" is live. Guests can RSVP from its own link.</p>
      <span class="flex gap-[12px]">
        <button uiButton size="sm" variant="secondary" class="min-h-[44px] rounded-full px-[14px] text-[14px]" (click)="navigate('event-detail')">Open event</button>
        <button uiButton size="sm" variant="ghost" class="min-h-[44px] rounded-full px-[14px] text-[14px]" [style.color]="brand.primaryColor" (click)="created.set(null)">Dismiss</button>
      </span>
    </div>
  }

  <!-- create form -->
  @if (creating()) {
    <section class="ev-in mt-[22px] rounded-[50px] border p-[22px] md:p-[58px]" [style.border-color]="accentTint(55)" [style.background-color]="tint(4)">
      <h2 class="text-[21px] font-semibold">New event</h2>
      <p class="mt-[6px] text-[13px]" [style.color]="tint(70)">Guests get a public link for this event. They RSVP with a name and email, no account.</p>

      <form class="mt-[22px] grid gap-[14px] md:grid-cols-12" (ngSubmit)="submit()">
        <div class="md:col-span-5">
          <label uiLabel for="ev-name" class="text-[13px]">Event name</label>
          <input uiInput id="ev-name" name="name" class="mt-[6px] min-h-[44px] w-full rounded-[50px] px-[22px] text-[15px]" [style.background-color]="tint(6)" [style.border-color]="fieldLine('name')" [style.color]="brand.primaryColor" [(ngModel)]="fName">
          @if (errors()['name']) {
            <p class="mt-[6px] flex items-center gap-[6px] text-[13px]"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors()['name'] }}</p>
          }
        </div>
        <div class="md:col-span-3">
          <label uiLabel for="ev-date" class="text-[13px]">Date</label>
          <input uiInput id="ev-date" name="event_date" type="date" class="mt-[6px] min-h-[44px] w-full rounded-[50px] px-[22px] text-[15px]" style="font-variant-numeric: tabular-nums" [style.background-color]="tint(6)" [style.border-color]="fieldLine('event_date')" [style.color]="brand.primaryColor" [(ngModel)]="fDate">
          @if (errors()['event_date']) {
            <p class="mt-[6px] flex items-center gap-[6px] text-[13px]"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors()['event_date'] }}</p>
          }
        </div>
        <div class="md:col-span-4">
          <label uiLabel for="ev-place" class="text-[13px]">Place</label>
          <input uiInput id="ev-place" name="place" class="mt-[6px] min-h-[44px] w-full rounded-[50px] px-[22px] text-[15px]" [style.background-color]="tint(6)" [style.border-color]="fieldLine('place')" [style.color]="brand.primaryColor" [(ngModel)]="fPlace">
          @if (errors()['place']) {
            <p class="mt-[6px] flex items-center gap-[6px] text-[13px]"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors()['place'] }}</p>
          }
        </div>
        <div class="md:col-span-3">
          <label uiLabel for="ev-max" class="text-[13px]">Maximum guests</label>
          <input uiInput id="ev-max" name="max_guests" type="number" min="1" class="mt-[6px] min-h-[44px] w-full rounded-[50px] px-[22px] text-[15px]" style="font-variant-numeric: tabular-nums" [style.background-color]="tint(6)" [style.border-color]="fieldLine('max_guests')" [style.color]="brand.primaryColor" [(ngModel)]="fMax">
          @if (errors()['max_guests']) {
            <p class="mt-[6px] flex items-center gap-[6px] text-[13px]"><ui-icon name="AlertCircle" class="h-4 w-4" aria-hidden="true"></ui-icon>{{ errors()['max_guests'] }}</p>
          }
        </div>
        <div class="flex flex-wrap items-end gap-[12px] md:col-span-9 md:justify-end">
          <button uiButton variant="ghost" type="button" class="min-h-[44px] rounded-full px-[14px] text-[14px]" [style.color]="brand.primaryColor" (click)="creating.set(false)">Cancel</button>
          <button uiButton type="submit" class="min-h-[44px] rounded-full px-[22px] text-[15px] font-semibold" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">Create event</button>
        </div>
      </form>
    </section>
  }

  <!-- toolbar -->
  <div class="mt-[22px] flex flex-wrap items-end justify-between gap-[14px]">
    <div>
      <label uiLabel for="ev-search" class="text-[13px]">Search your events</label>
      <span class="mt-[6px] flex items-center gap-[12px] rounded-[50px] border px-[22px]" [style.border-color]="tint(20)" [style.background-color]="tint(6)">
        <ui-icon name="Search" class="h-4 w-4" aria-hidden="true"></ui-icon>
        <input uiInput id="ev-search" name="q" class="min-h-[44px] w-full border-0 bg-transparent text-[15px] sm:w-[280px]" [style.color]="brand.primaryColor" [(ngModel)]="query">
      </span>
    </div>
    <ui-tabs [tabs]="tabs" [(value)]="tab"></ui-tabs>
  </div>

  <!-- list -->
  <section class="mt-[22px]">
    <h2 class="sr-only">Events you own</h2>

    @if (conn() === 'loading') {
      <ul class="grid gap-[14px]">
        @for (s of [1,2,3]; track s) {
          <li class="ev-sk rounded-[50px] border p-[22px]" [style.border-color]="tint(14)" [style.background-color]="tint(4)">
            <div class="grid gap-[14px] md:grid-cols-12 md:items-center">
              <div class="h-[28px] rounded-full md:col-span-2" [style.background-color]="tint(12)"></div>
              <div class="md:col-span-6"><div class="h-[21px] w-2/3 rounded-full" [style.background-color]="tint(12)"></div><div class="mt-[11px] h-[13px] w-1/2 rounded-full" [style.background-color]="tint(10)"></div></div>
              <div class="h-[6px] rounded-full md:col-span-4" [style.background-color]="tint(12)"></div>
            </div>
          </li>
        }
      </ul>
    } @else if (events().length === 0) {
      <div class="rounded-[50px] border p-[22px] md:p-[58px]" [style.border-color]="tint(14)" [style.background-color]="tint(4)">
        <ui-empty title="Your first event starts here" description="Name it, set the date, the place and how many guests fit. We hand you a public link to share.">
          <button uiButton class="min-h-[44px] rounded-full px-[22px] text-[15px] font-semibold" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" (click)="openCreate()">Create event</button>
        </ui-empty>
      </div>
    } @else if (rows().length === 0) {
      <div class="rounded-[50px] border p-[22px] md:p-[58px]" [style.border-color]="tint(14)" [style.background-color]="tint(4)">
        <ui-empty title="Nothing matches that" [description]="'No event of yours matches ' + filterWords() + '. Try another name or place.'">
          <button uiButton variant="secondary" class="min-h-[44px] rounded-full px-[22px] text-[15px]" (click)="clearFilters()">Clear search and filters</button>
        </ui-empty>
      </div>
    } @else {
      <ul class="grid gap-[14px]">
        @for (r of rows(); track r.id) {
          <li [class]="r.isNew ? 'ev-new' : ''">
            <article class="rounded-[50px] border p-[22px] transition-colors duration-[450ms]" [style.border-color]="r.isNew ? accentTint(55) : tint(14)" [style.background-color]="tint(4)">
              <div class="grid gap-[14px] md:grid-cols-12 md:items-center">
                <div class="md:col-span-2" style="font-variant-numeric: tabular-nums">
                  <p class="text-[28px] font-semibold leading-none">{{ day(r.event_date) }}</p>
                  <p class="mt-[6px] text-[13px]" [style.color]="tint(70)">{{ mon(r.event_date) }} {{ yr(r.event_date) }}</p>
                  <p class="text-[12px]" [style.color]="tint(70)">{{ weekday(r.event_date) }}</p>
                </div>

                <div class="md:col-span-6">
                  <h3 class="text-[21px] font-semibold leading-tight">{{ r.name }}</h3>
                  <p class="mt-[6px] text-[14px]" [style.color]="tint(70)">{{ r.place }}</p>
                  <p class="mt-[6px] text-[12px]" [style.color]="tint(70)">Guest link /e/{{ r.public_slug }}</p>
                </div>

                <div class="md:col-span-4">
                  <span uiBadge class="rounded-full px-[12px] py-[6px] text-[12px]" [style.background-color]="r.state === 'Full' ? brand.accentColor : 'transparent'" [style.border]="'1px solid ' + (r.state === 'Open' || r.state === 'Full' ? accentTint(70) : tint(30))" [style.color]="brand.primaryColor">
                    <ui-icon [name]="stateIcon(r.state)" class="h-4 w-4" aria-hidden="true"></ui-icon>
                    {{ r.state }}
                  </span>
                  <p class="mt-[11px] text-[13px]" style="font-variant-numeric: tabular-nums" [style.color]="tint(70)">{{ r.rsvp_count }} of {{ r.max_guests }} places taken</p>
                  <div class="mt-[6px] h-[6px] w-full rounded-full" [style.background-color]="tint(12)" aria-hidden="true">
                    <div class="h-[6px] rounded-full transition-[width] duration-[700ms]" [style.width]="r.pct + '%'" [style.background-color]="r.state === 'Open' || r.state === 'Full' ? brand.accentColor : tint(30)"></div>
                  </div>
                  <div class="mt-[12px] flex flex-wrap gap-[12px]">
                    <button uiButton variant="secondary" size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px]" (click)="navigate('event-detail')">
                      Open event<span class="sr-only">: {{ r.name }}</span>
                    </button>
                    <button uiButton variant="ghost" size="sm" class="min-h-[44px] rounded-full px-[14px] text-[14px]" [style.color]="brand.primaryColor" (click)="navigate('public-event')">
                      View guest page<span class="sr-only">: {{ r.name }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </li>
        }
      </ul>
    }
  </section>

  <p class="mt-[22px] text-[12px]" [style.color]="tint(70)">You see only the events you own. rsvp angular fastapi never shows your guest lists to other organisers.</p>
}
</div>
</div>
`;

@Component({
  selector: "app-dashboard-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  organiserName = 'Susan Raya';
  today = '2026-12-11';

  tabs = [
    { value: 'all', label: 'All' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'full', label: 'Full' },
    { value: 'past', label: 'Past' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  query = signal('');
  tab = signal('all');
  creating = signal(false);
  created = signal(null);
  confirmSignOut = signal(false);
  signedOut = signal(false);
  conn = signal('stale');
  lastSynced = signal('at 14:02');
  errors = signal({});

  fName = signal('');
  fDate = signal('');
  fPlace = signal('');
  fMax = signal('40');

  events = signal([
    { id: 'ev_8812', name: 'Design Systems Meetup #12', event_date: '2026-12-15', place: 'Loftet Studio, Oslo', max_guests: 60, rsvp_count: 47, public_slug: 'design-systems-meetup-12', status: 'open', isNew: false },
    { id: 'ev_8793', name: 'Choir Rehearsal Open Door', event_date: '2026-12-13', place: 'Sagene Kirke, Oslo', max_guests: 50, rsvp_count: 3, public_slug: 'choir-open-door', status: 'open', isNew: false },
    { id: 'ev_8760', name: 'Winter Supper Club', event_date: '2026-12-18', place: 'Søfteland Hall, Bergen', max_guests: 40, rsvp_count: 40, public_slug: 'winter-supper-club', status: 'open', isNew: false },
    { id: 'ev_8744', name: 'Harbour Light Walk', event_date: '2026-12-22', place: 'Aker Brygge, Oslo', max_guests: 60, rsvp_count: 0, public_slug: 'harbour-light-walk', status: 'cancelled', isNew: false },
    { id: 'ev_8721', name: 'New Year Rooftop Session', event_date: '2026-12-31', place: 'Takhagen, Oslo', max_guests: 120, rsvp_count: 86, public_slug: 'new-year-rooftop', status: 'open', isNew: false },
    { id: 'ev_8702', name: 'FastAPI Hack Night', event_date: '2027-01-08', place: 'Mesh Youngstorget, Oslo', max_guests: 35, rsvp_count: 12, public_slug: 'fastapi-hack-night', status: 'open', isNew: false },
    { id: 'ev_8688', name: 'Volunteer Thank-You Brunch', event_date: '2026-12-06', place: 'Grünerløkka Kantine, Oslo', max_guests: 30, rsvp_count: 28, public_slug: 'volunteer-brunch', status: 'open', isNew: false }
  ]);

  decorated = computed(() => this.events().map((e) => ({
    id: e.id,
    name: e.name,
    event_date: e.event_date,
    place: e.place,
    max_guests: e.max_guests,
    rsvp_count: e.rsvp_count,
    public_slug: e.public_slug,
    isNew: e.isNew,
    state: this.stateOf(e),
    pct: e.max_guests > 0 ? Math.min(100, Math.round((e.rsvp_count / e.max_guests) * 100)) : 0
  })));

  rows = computed(() => {
    const q = this.query().trim().toLowerCase();
    const t = this.tab();
    return this.decorated().filter((r) => {
      const matches = q === '' || r.name.toLowerCase().includes(q) || r.place.toLowerCase().includes(q);
      if (!matches) return false;
      if (t === 'upcoming') return r.state === 'Open';
      if (t === 'full') return r.state === 'Full';
      if (t === 'past') return r.state === 'Past';
      if (t === 'cancelled') return r.state === 'Cancelled';
      return true;
    });
  });

  totalGuests = computed(() => this.events().reduce((n, e) => n + (e.status === 'cancelled' ? 0 : e.rsvp_count), 0));

  placesLeft = computed(() => this.decorated().reduce((n, r) => n + (r.state === 'Open' ? r.max_guests - r.rsvp_count : 0), 0));

  summary = computed(() => {
    const n = this.events().length;
    const word = n === 1 ? 'event' : 'events';
    return 'You own ' + n + ' ' + word + '. Each one carries its own guest link, so people RSVP without signing up for anything.';
  });

  filterWords = computed(() => {
    const q = this.query().trim();
    const t = this.tabs().length;
    const label = this.tabs.find((x) => x.value === this.tab());
    if (q && this.tab() !== 'all') return '"' + q + '" under ' + label.label.toLowerCase();
    if (q) return '"' + q + '"';
    return 'the ' + label.label.toLowerCase() + ' filter';
  });

  tint(p) { return 'color-mix(in srgb, ' + this.brand.primaryColor + ' ' + p + '%, transparent)'; }
  accentTint(p) { return 'color-mix(in srgb, ' + this.brand.accentColor + ' ' + p + '%, transparent)'; }

  fieldLine(key) { return this.errors()[key] ? this.accentTint(80) : this.tint(20); }

  stateOf(e) {
    if (e.status === 'cancelled') return 'Cancelled';
    if (e.event_date < this.today) return 'Past';
    if (e.rsvp_count >= e.max_guests) return 'Full';
    return 'Open';
  }

  stateIcon(state) {
    if (state === 'Full') return 'Users';
    if (state === 'Cancelled') return 'X';
    if (state === 'Past') return 'Clock';
    return 'CheckCircle';
  }

  day(iso) { return iso.slice(8, 10); }
  yr(iso) { return iso.slice(0, 4); }
  mon(iso) {
    const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return m[Number(iso.slice(5, 7)) - 1];
  }
  weekday(iso) {
    const d = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return d[new Date(iso + 'T00:00:00').getDay()];
  }

  openCreate() {
    this.creating.set(true);
    this.created.set(null);
  }

  clearFilters() {
    this.query.set('');
    this.tab.set('all');
  }

  reconnect() {
    this.conn.set('loading');
    setTimeout(() => {
      this.conn.set('ok');
      this.lastSynced.set('just now');
    }, 800);
  }

  submit() {
    const name = this.fName().trim();
    const date = this.fDate();
    const place = this.fPlace().trim();
    const max = Number(this.fMax());
    const found = {};
    if (!name) found['name'] = 'Give the event a name your guests will recognise.';
    if (!date) found['event_date'] = 'Pick the day the event happens.';
    if (!place) found['place'] = 'Say where guests should turn up.';
    if (!this.fMax() || isNaN(max) || max < 1) found['max_guests'] = 'Maximum guests must be a whole number, at least 1.';
    this.errors.set(found);
    if (Object.keys(found).length > 0) return;

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) + '-' + Math.random().toString(36).slice(2, 6);
    const row = {
      id: 'ev_' + Math.floor(Math.random() * 9000 + 1000),
      name: name,
      event_date: date,
      place: place,
      max_guests: Math.floor(max),
      rsvp_count: 0,
      public_slug: slug,
      status: 'open',
      isNew: true
    };
    this.events.set([row, ...this.events().map((e) => ({ ...e, isNew: false }))]);
    this.created.set(name);
    this.creating.set(false);
    this.errors.set({});
    this.fName.set('');
    this.fDate.set('');
    this.fPlace.set('');
    this.fMax.set('40');
    this.query.set('');
    this.tab.set('all');
  }
}
