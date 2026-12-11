// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen w-full" [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor" [style.font-family]="brand.fontBody">
  <div class="mx-auto w-full max-w-[1180px] px-[14px] py-[22px] md:px-[22px]">

    <button uiButton variant="ghost" size="sm" class="mb-[14px] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      [style.color]="muted" [style.outline-color]="brand.primaryColor" (click)="navigate('dashboard')">
      <ui-icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true"></ui-icon>
      <span style="font-size:13px">My events</span>
    </button>

    <!-- status region -->
    <div role="status" aria-live="polite" class="overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      [style.max-height]="toast() ? '120px' : '0px'" [style.opacity]="toast() ? '1' : '0'" [style.margin-bottom]="toast() ? '14px' : '0px'">
      @if (toast(); as t) {
        <div class="flex items-start gap-[11px] rounded-[22px] border px-[22px] py-[12px]"
          [style.border-color]="t.kind === 'ok' ? hairline : accentLine" [style.background-color]="t.kind === 'ok' ? surface1 : accentWash">
          <ui-icon [name]="t.kind === 'ok' ? 'CheckCircle' : 'AlertCircle'" class="mt-[2px] h-4 w-4 shrink-0" aria-hidden="true"></ui-icon>
          <p class="flex-1" style="font-size:14px">{{ t.text }}</p>
          <button uiButton variant="ghost" size="sm" class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            [style.outline-color]="brand.primaryColor" aria-label="Dismiss this message" (click)="toast.set(null)">
            <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
          </button>
        </div>
      }
    </div>

    <!-- hero band -->
    <section class="rounded-[50px] border px-[22px] py-[22px]" [style.border-color]="hairline" [style.background-color]="surface1">
      <div class="grid gap-[22px] md:grid-cols-12">
        <div class="md:col-span-7">
          <div class="flex flex-wrap items-center gap-[11px]">
            <span class="rounded-full border px-[14px] py-[6px]" style="font-size:12px;letter-spacing:0.04em;font-variant-numeric:tabular-nums"
              [style.border-color]="hairline" [style.color]="muted">{{ dayLabel() }}</span>
            @if (ev().status === 'open') {
              <span uiBadge class="rounded-full border px-[14px] py-[6px]" style="font-size:12px"
                [style.border-color]="hairline" [style.background-color]="'transparent'" [style.color]="brand.primaryColor">
                <ui-icon name="Check" class="mr-[6px] inline h-3 w-3" aria-hidden="true"></ui-icon>Taking RSVPs
              </span>
            } @else {
              <span uiBadge class="rounded-full px-[14px] py-[6px]" style="font-size:12px"
                [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">
                <ui-icon name="X" class="mr-[6px] inline h-3 w-3" aria-hidden="true"></ui-icon>Cancelled
              </span>
            }
          </div>
          <h1 class="mt-[12px] font-semibold leading-tight" style="font-size:28px" [style.font-family]="brand.fontHeading">{{ ev().name }}</h1>
          <p class="mt-[6px]" style="font-size:15px" [style.color]="muted">{{ ev().place }}</p>
          <p class="mt-[6px]" style="font-size:13px" [style.color]="muted">Created 28 Nov 2026 by susan.raya&#64;quorq.ai</p>
        </div>

        <div class="md:col-span-5">
          <div class="flex items-baseline justify-between gap-[11px]">
            <span style="font-size:13px" [style.color]="muted">Places confirmed</span>
            <span class="font-semibold" style="font-size:21px;font-variant-numeric:tabular-nums">{{ confirmed().length }} / {{ ev().max_guests }}</span>
          </div>
          <div class="mt-[11px] h-[11px] w-full overflow-hidden rounded-full border" [style.border-color]="hairline" [style.background-color]="surface2">
            <div class="h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
              [style.width]="meterPct() + '%'" [style.background-color]="brand.accentColor"></div>
          </div>
          <p class="mt-[6px]" style="font-size:12px" [style.color]="muted">{{ placesLeft() }} places left. Guests never see who else responded.</p>

          <div class="mt-[14px]">
            <label uiLabel for="publicLink" style="font-size:12px" [style.color]="muted">Public RSVP link</label>
            <div class="mt-[6px] flex flex-wrap items-center gap-[6px]">
              <input uiInput id="publicLink" readonly [value]="publicLink()"
                class="h-[44px] min-w-0 flex-1 rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style="font-size:13px" [style.border-color]="hairline" [style.background-color]="surface2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
              <button uiButton size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                [style.outline-color]="brand.primaryColor" (click)="copyLink()">
                <ui-icon name="FileText" class="mr-[6px] h-4 w-4" aria-hidden="true"></ui-icon>{{ copied() ? 'Copied' : 'Copy link' }}
              </button>
            </div>
            <button uiButton variant="ghost" size="sm" class="mt-[6px] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style="font-size:13px" [style.color]="muted" [style.outline-color]="brand.primaryColor" (click)="navigate('public-event')">
              Open the page guests see
              <ui-icon name="ChevronRight" class="ml-[6px] h-4 w-4" aria-hidden="true"></ui-icon>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- stat row -->
    <div class="mt-[14px] grid gap-[14px] md:grid-cols-3">
      <div uiCard class="rounded-[22px] border px-[22px] py-[14px]" [style.border-color]="hairline" [style.background-color]="surface1">
        <ui-stat label="Confirmed guests" [value]="confirmed().length" hint="Counted from live RSVPs"></ui-stat>
      </div>
      <div uiCard class="rounded-[22px] border px-[22px] py-[14px]" [style.border-color]="hairline" [style.background-color]="surface1">
        <ui-stat label="Places left" [value]="placesLeft()" hint="RSVPs close at the maximum"></ui-stat>
      </div>
      <div uiCard class="rounded-[22px] border px-[22px] py-[14px]" [style.border-color]="hairline" [style.background-color]="surface1">
        <ui-stat label="Records erased" [value]="erasedCount()" hint="Self-cancelled or removed"></ui-stat>
      </div>
    </div>

    <!-- main grid -->
    <div class="mt-[14px] grid gap-[14px] md:grid-cols-12">

      <!-- guest list -->
      <section uiCard class="rounded-[50px] border px-[22px] py-[22px] md:col-span-7" [style.border-color]="hairline" [style.background-color]="surface1">
        <div uiCardHeader class="flex flex-wrap items-end justify-between gap-[11px] p-0">
          <div>
            <h2 uiCardTitle class="font-semibold" style="font-size:21px" [style.font-family]="brand.fontHeading">Guest list</h2>
            <p uiCardDescription class="mt-[6px]" style="font-size:13px;font-variant-numeric:tabular-nums" [style.color]="muted">
              {{ confirmed().length }} confirmed of {{ ev().max_guests }} places. {{ syncLabel() }}
            </p>
          </div>
          <div class="flex items-center gap-[6px]">
            <button uiButton variant="secondary" size="sm" class="h-[44px] rounded-full border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style="font-size:14px" [style.border-color]="hairline" [style.background-color]="surface2" [style.color]="brand.primaryColor"
              [style.outline-color]="brand.primaryColor" (click)="reload()" [disabled]="loading()">
              <ui-icon name="Clock" class="mr-[6px] h-4 w-4" aria-hidden="true"></ui-icon>{{ loading() ? 'Refreshing' : 'Refresh' }}
            </button>
            <button uiButton variant="secondary" size="sm" class="h-[44px] rounded-full border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
              style="font-size:14px" [style.border-color]="hairline" [style.background-color]="surface2" [style.color]="brand.primaryColor"
              [style.outline-color]="brand.primaryColor" [disabled]="confirmed().length === 0" (click)="exportCsv()">
              <ui-icon name="Download" class="mr-[6px] h-4 w-4" aria-hidden="true"></ui-icon>Export CSV
            </button>
          </div>
        </div>

        <div uiCardContent class="p-0">
          <div class="mt-[14px] grid gap-[11px] sm:grid-cols-5">
            <div class="sm:col-span-3">
              <label uiLabel for="guestSearch" style="font-size:12px" [style.color]="muted">Search guests</label>
              <input uiInput id="guestSearch" type="search" [(ngModel)]="query" placeholder="Name or email"
                class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style="font-size:15px" [style.border-color]="hairline" [style.background-color]="surface2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
            </div>
            <div class="sm:col-span-2">
              <label uiLabel for="guestFilter" style="font-size:12px" [style.color]="muted">Show</label>
              <select uiSelect id="guestFilter" [(ngModel)]="listFilter"
                class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style="font-size:15px" [style.border-color]="hairline" [style.background-color]="surface2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor">
                <option value="confirmed">Confirmed only</option>
                <option value="all">All responses</option>
              </select>
            </div>
          </div>

          @if (loading()) {
            <ul class="mt-[14px] list-none space-y-[11px]" aria-label="Loading guest list">
              @for (s of skeletons; track s) {
                <li class="flex items-center gap-[11px] border-t pt-[11px]" [style.border-color]="hairline">
                  <span class="h-8 w-8 animate-pulse rounded-full" [style.background-color]="surface2"></span>
                  <span class="h-[12px] w-1/3 animate-pulse rounded-full" [style.background-color]="surface2"></span>
                  <span class="ml-auto h-[12px] w-1/4 animate-pulse rounded-full" [style.background-color]="surface2"></span>
                </li>
              }
            </ul>
          } @else if (rsvps().length === 0) {
            <div class="mt-[14px]">
              <ui-empty
                [title]="ev().status === 'cancelled' ? 'Guest records erased' : 'No one has RSVP\\'d yet'"
                [description]="ev().status === 'cancelled' ? 'This event was cancelled, so every name and email held for it has been deleted from the server.' : 'Share the public link and responses land here as they arrive.'">
                <button uiButton size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                  [style.outline-color]="brand.primaryColor" (click)="copyLink()">Copy public link</button>
              </ui-empty>
            </div>
          } @else if (visible().length === 0) {
            <div class="mt-[14px]">
              <ui-empty title="No guest matches that search" description="Try part of a name, or clear the search to see every response again.">
                <button uiButton variant="secondary" size="sm" class="h-[44px] rounded-full border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style="font-size:14px" [style.border-color]="hairline" [style.background-color]="surface2" [style.color]="brand.primaryColor"
                  [style.outline-color]="brand.primaryColor" (click)="clearSearch()">Clear search</button>
              </ui-empty>
            </div>
          } @else {
            <div class="mt-[14px] overflow-x-auto">
              <table uiTable class="w-full" style="font-variant-numeric:tabular-nums">
                <thead uiTHead>
                  <tr uiTR>
                    <th uiTH class="py-[11px] text-left" style="font-size:12px" [style.color]="muted">Guest</th>
                    <th uiTH class="py-[11px] text-left" style="font-size:12px" [style.color]="muted">Email</th>
                    <th uiTH class="hidden py-[11px] text-left md:table-cell" style="font-size:12px" [style.color]="muted">RSVP'd</th>
                    <th uiTH class="py-[11px] text-right" style="font-size:12px" [style.color]="muted">Status</th>
                  </tr>
                </thead>
                <tbody uiTBody>
                  @for (g of visible(); track g.id) {
                    <tr uiTR class="border-t" [style.border-color]="hairline">
                      <td uiTD class="py-[11px] align-middle">
                        <div class="flex items-center gap-[11px]">
                          @if (g.status === 'confirmed') {
                            <ui-avatar [name]="g.guest_name" class="h-8 w-8 shrink-0"></ui-avatar>
                            <span style="font-size:15px">{{ g.guest_name }}</span>
                          } @else {
                            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border" [style.border-color]="hairline">
                              <ui-icon name="Trash" class="h-4 w-4" aria-hidden="true"></ui-icon>
                            </span>
                            <span style="font-size:15px" [style.color]="muted">Record erased</span>
                          }
                        </div>
                      </td>
                      <td uiTD class="py-[11px] align-middle" style="font-size:13px" [style.color]="muted">
                        {{ g.status === 'confirmed' ? g.guest_email : 'Erased 7 Dec' }}
                      </td>
                      <td uiTD class="hidden py-[11px] align-middle md:table-cell" style="font-size:13px" [style.color]="muted">{{ g.created_at }}</td>
                      <td uiTD class="py-[11px] text-right align-middle">
                        <div class="flex items-center justify-end gap-[6px]">
                          @if (g.status === 'confirmed') {
                            <span uiBadge class="rounded-full border px-[12px] py-[6px]" style="font-size:12px"
                              [style.border-color]="hairline" [style.color]="brand.primaryColor">
                              <ui-icon name="Check" class="mr-[6px] inline h-3 w-3" aria-hidden="true"></ui-icon>Confirmed
                            </span>
                            <button uiButton variant="ghost" size="sm" class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                              style="font-size:13px" [style.color]="muted" [style.outline-color]="brand.primaryColor"
                              [attr.aria-label]="'Remove ' + g.guest_name + ' from this event'" (click)="askRemove(g.id)">Remove</button>
                          } @else {
                            <span uiBadge class="rounded-full px-[12px] py-[6px]" style="font-size:12px"
                              [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor">Cancelled</span>
                          }
                        </div>
                      </td>
                    </tr>
                    @if (confirmRemove() === g.id) {
                      <tr uiTR>
                        <td uiTD colspan="4" class="pb-[14px]">
                          <div class="flex flex-wrap items-center justify-between gap-[11px] rounded-[22px] border px-[22px] py-[12px]"
                            [style.border-color]="accentLine" [style.background-color]="accentWash">
                            <p style="font-size:14px">Erase {{ g.guest_name }}'s name and email? This frees one place and cannot be undone.</p>
                            <div class="flex gap-[6px]">
                              <button uiButton variant="ghost" size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                style="font-size:14px" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="confirmRemove.set(null)">Keep guest</button>
                              <button uiButton size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                                [style.outline-color]="brand.primaryColor" (click)="removeGuest(g)">Erase record</button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    }
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        @if (exportNote()) {
          <div uiCardFooter class="mt-[14px] border-t p-0 pt-[12px]" [style.border-color]="hairline">
            <p style="font-size:13px" [style.color]="muted">{{ exportNote() }}</p>
          </div>
        }
      </section>

      <!-- right column -->
      <div class="space-y-[14px] md:col-span-5">

        <section uiCard class="rounded-[50px] border px-[22px] py-[22px]" [style.border-color]="hairline" [style.background-color]="surface1">
          <h2 uiCardTitle class="font-semibold" style="font-size:21px" [style.font-family]="brand.fontHeading">Event details</h2>
          <p uiCardDescription class="mt-[6px]" style="font-size:13px" [style.color]="muted">
            {{ ev().status === 'cancelled' ? 'This event is cancelled, so its details are locked.' : 'Saved changes appear on the public page straight away.' }}
          </p>

          <div class="mt-[14px] space-y-[12px]">
            <div>
              <label uiLabel for="evName" style="font-size:12px" [style.color]="muted">Event name</label>
              <input uiInput id="evName" [(ngModel)]="fName" [disabled]="ev().status === 'cancelled'"
                [attr.aria-invalid]="errors().name ? 'true' : null" [attr.aria-describedby]="errors().name ? 'evNameErr' : null"
                class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style="font-size:15px" [style.border-color]="errors().name ? brand.accentColor : hairline" [style.background-color]="surface2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
              @if (errors().name) { <p id="evNameErr" class="mt-[6px]" style="font-size:12px">{{ errors().name }}</p> }
            </div>

            <div class="grid gap-[12px] sm:grid-cols-2">
              <div>
                <label uiLabel for="evDate" style="font-size:12px" [style.color]="muted">Date</label>
                <input uiInput id="evDate" type="date" [(ngModel)]="fDate" [disabled]="ev().status === 'cancelled'"
                  [attr.aria-describedby]="errors().date ? 'evDateErr' : null"
                  class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style="font-size:15px;font-variant-numeric:tabular-nums" [style.border-color]="errors().date ? brand.accentColor : hairline"
                  [style.background-color]="surface2" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
                @if (errors().date) { <p id="evDateErr" class="mt-[6px]" style="font-size:12px">{{ errors().date }}</p> }
              </div>
              <div>
                <label uiLabel for="evMax" style="font-size:12px" [style.color]="muted">Maximum guests</label>
                <input uiInput id="evMax" type="number" min="1" [(ngModel)]="fMax" [disabled]="ev().status === 'cancelled'"
                  [attr.aria-invalid]="errors().max ? 'true' : null" [attr.aria-describedby]="errors().max ? 'evMaxErr' : null"
                  class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style="font-size:15px;font-variant-numeric:tabular-nums" [style.border-color]="errors().max ? brand.accentColor : hairline"
                  [style.background-color]="surface2" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
                @if (errors().max) { <p id="evMaxErr" class="mt-[6px]" style="font-size:12px">{{ errors().max }}</p> }
              </div>
            </div>

            <div>
              <label uiLabel for="evPlace" style="font-size:12px" [style.color]="muted">Place</label>
              <input uiInput id="evPlace" [(ngModel)]="fPlace" [disabled]="ev().status === 'cancelled'"
                [attr.aria-describedby]="errors().place ? 'evPlaceErr' : null"
                class="mt-[6px] h-[44px] w-full rounded-[50px] border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style="font-size:15px" [style.border-color]="errors().place ? brand.accentColor : hairline" [style.background-color]="surface2"
                [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" />
              @if (errors().place) { <p id="evPlaceErr" class="mt-[6px]" style="font-size:12px">{{ errors().place }}</p> }
            </div>

            <button uiButton class="h-[44px] w-full rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
              style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
              [style.outline-color]="brand.primaryColor" [disabled]="ev().status === 'cancelled'" (click)="save()">Save changes</button>
          </div>
        </section>

        <section uiCard class="rounded-[50px] border px-[22px] py-[22px]" [style.border-color]="accentLine" [style.background-color]="surface1">
          <h2 uiCardTitle class="font-semibold" style="font-size:21px" [style.font-family]="brand.fontHeading">Cancel or delete</h2>
          <p uiCardDescription class="mt-[6px]" style="font-size:13px" [style.color]="muted">
            Both actions erase every guest name and email held for this event.
          </p>

          <div class="mt-[14px] space-y-[12px]">
            <button uiButton variant="secondary" class="h-[44px] w-full rounded-full border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
              style="font-size:14px" [style.border-color]="hairline" [style.background-color]="surface2" [style.color]="brand.primaryColor"
              [style.outline-color]="brand.primaryColor" [disabled]="ev().status === 'cancelled'"
              [attr.aria-expanded]="danger() === 'cancel'" (click)="toggleDanger('cancel')">
              {{ ev().status === 'cancelled' ? 'Event already cancelled' : 'Cancel the event' }}
            </button>

            <div class="overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
              [style.max-height]="danger() === 'cancel' ? '260px' : '0px'" [style.opacity]="danger() === 'cancel' ? '1' : '0'">
              <div class="rounded-[22px] border px-[22px] py-[12px]" [style.border-color]="accentLine" [style.background-color]="accentWash">
                <p style="font-size:14px">We email all {{ confirmed().length }} confirmed guests that the Hackney Winter Supper Club is off, close the public page, then erase their records.</p>
                <div class="mt-[12px] flex flex-wrap gap-[6px]">
                  <button uiButton size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                    [style.outline-color]="brand.primaryColor" (click)="cancelEvent()">Cancel and email guests</button>
                  <button uiButton variant="ghost" size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style="font-size:14px" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="danger.set(null)">Keep it open</button>
                </div>
              </div>
            </div>

            <button uiButton variant="secondary" class="h-[44px] w-full rounded-full border px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style="font-size:14px" [style.border-color]="hairline" [style.background-color]="surface2" [style.color]="brand.primaryColor"
              [style.outline-color]="brand.primaryColor" [attr.aria-expanded]="danger() === 'delete'" (click)="toggleDanger('delete')">Delete the event</button>

            <div class="overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
              [style.max-height]="danger() === 'delete' ? '260px' : '0px'" [style.opacity]="danger() === 'delete' ? '1' : '0'">
              <div class="rounded-[22px] border px-[22px] py-[12px]" [style.border-color]="accentLine" [style.background-color]="accentWash">
                <p style="font-size:14px">The event and its stored guest records go for good, and the public link starts reporting that the event is no longer available.</p>
                <div class="mt-[12px] flex flex-wrap gap-[6px]">
                  <button uiButton size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style="font-size:14px" [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor"
                    [style.outline-color]="brand.primaryColor" (click)="deleteEvent()">Delete for good</button>
                  <button uiButton variant="ghost" size="sm" class="h-[44px] rounded-full px-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style="font-size:14px" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor" (click)="danger.set(null)">Keep event</button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>

    <p class="mt-[22px]" style="font-size:12px" [style.color]="muted">
      Guest names and emails are kept only while the RSVP stands, and erased the moment a guest cancels or you remove them.
    </p>
  </div>
</div>
`;

@Component({
  selector: "app-event-detail-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  skeletons = [1, 2, 3, 4, 5];
  months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  ev = signal({
    id: 'ev_7c21',
    name: 'Hackney Winter Supper Club',
    event_date: '2027-01-17',
    place: 'Bridport Hall, London E8',
    max_guests: 24,
    public_slug: 'winter-supper-club-8f3a',
    status: 'open'
  });

  rsvps = signal([
    { id: 'r1', guest_name: 'Amara Okonkwo', guest_email: 'amara.okonkwo@kestrelmail.com', status: 'confirmed', created_at: '2 Dec, 19:42' },
    { id: 'r2', guest_name: 'Joost van Dijk', guest_email: 'j.vandijk@delfthaus.nl', status: 'confirmed', created_at: '2 Dec, 21:10' },
    { id: 'r3', guest_name: 'Priya Raghunathan', guest_email: 'priya.r@northline.co.uk', status: 'confirmed', created_at: '3 Dec, 08:05' },
    { id: 'r4', guest_name: null, guest_email: null, status: 'cancelled', created_at: '3 Dec, 12:28' },
    { id: 'r5', guest_name: 'Lena Kohler', guest_email: 'lena.kohler@fjordpost.dk', status: 'confirmed', created_at: '4 Dec, 17:33' },
    { id: 'r6', guest_name: 'Marcus Boateng', guest_email: 'm.boateng@harrowgate.org', status: 'confirmed', created_at: '6 Dec, 09:17' },
    { id: 'r7', guest_name: 'Sofia Marchetti', guest_email: 'sofia@marchetti-studio.it', status: 'confirmed', created_at: '8 Dec, 22:04' },
    { id: 'r8', guest_name: 'Dan Whelan', guest_email: 'dan.whelan@grebemail.com', status: 'confirmed', created_at: '10 Dec, 13:51' }
  ]);

  query = signal('');
  listFilter = signal('confirmed');
  loading = signal(false);
  syncLabel = signal('Updated 4 minutes ago.');
  exportNote = signal('');
  toast = signal(null);
  copied = signal(false);
  confirmRemove = signal(null);
  danger = signal(null);
  errors = signal({ name: '', date: '', place: '', max: '' });
  erased = signal(1);

  fName = signal('Hackney Winter Supper Club');
  fDate = signal('2027-01-17');
  fPlace = signal('Bridport Hall, London E8');
  fMax = signal('24');

  hexToRgb(hex) {
    const h = String(hex).replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }
  fgA(a) { return 'rgba(' + this.hexToRgb(this.brand.primaryColor) + ',' + a + ')'; }
  accA(a) { return 'rgba(' + this.hexToRgb(this.brand.accentColor) + ',' + a + ')'; }

  get surface1() { return this.fgA(0.04); }
  get surface2() { return this.fgA(0.07); }
  get hairline() { return this.fgA(0.16); }
  get muted() { return this.fgA(0.72); }
  get accentLine() { return this.accA(0.55); }
  get accentWash() { return this.accA(0.16); }

  confirmed = computed(() => this.rsvps().filter(r => r.status === 'confirmed'));
  erasedCount = computed(() => this.erased());
  placesLeft = computed(() => Math.max(0, this.ev().max_guests - this.confirmed().length));
  meterPct = computed(() => {
    const m = this.ev().max_guests || 1;
    return Math.min(100, Math.round((this.confirmed().length / m) * 100));
  });
  publicLink = computed(() => '/e/' + this.ev().public_slug);
  dayLabel = computed(() => {
    const parts = this.ev().event_date.split('-');
    if (parts.length !== 3) { return 'Date not set'; }
    return Number(parts[2]) + ' ' + this.months[Number(parts[1]) - 1] + ' ' + parts[0];
  });

  visible = computed(() => {
    let rows = this.rsvps();
    if (this.listFilter() === 'confirmed') { rows = rows.filter(r => r.status === 'confirmed'); }
    const q = this.query().trim().toLowerCase();
    if (q) {
      rows = rows.filter(r => ((r.guest_name || '') + ' ' + (r.guest_email || '')).toLowerCase().includes(q));
    }
    return rows;
  });

  clearSearch() { this.query.set(''); }

  copyLink() {
    this.copied.set(true);
    this.toast.set({ kind: 'ok', text: 'Public link copied. Anyone with it can RSVP until the 24 places are gone.' });
  }

  reload() {
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.syncLabel.set('Updated just now.');
    }, 700);
  }

  exportCsv() {
    const n = this.confirmed().length;
    if (n === 0) { return; }
    this.exportNote.set('winter-supper-club-guests.csv downloaded: ' + n + ' rows, name and email only. Erased records are left out.');
  }

  askRemove(id) {
    this.danger.set(null);
    this.confirmRemove.set(this.confirmRemove() === id ? null : id);
  }

  removeGuest(g) {
    this.rsvps.update(list => list.filter(r => r.id !== g.id));
    this.erased.update(n => n + 1);
    this.confirmRemove.set(null);
    this.exportNote.set('');
    this.toast.set({ kind: 'ok', text: g.guest_name + '’s record was erased. One place is free again.' });
  }

  toggleDanger(which) {
    this.confirmRemove.set(null);
    this.danger.set(this.danger() === which ? null : which);
  }

  save() {
    const errs = { name: '', date: '', place: '', max: '' };
    const name = this.fName().trim();
    const place = this.fPlace().trim();
    const max = Number(this.fMax());
    const count = this.confirmed().length;
    if (!name) { errs.name = 'Give the event a name. Guests see this on the public page.'; }
    if (!this.fDate()) { errs.date = 'Pick the date it happens.'; }
    if (!place) { errs.place = 'Add a place so guests know where to go.'; }
    if (!this.fMax() || isNaN(max) || max < 1) { errs.max = 'Maximum guests must be at least 1.'; }
    else if (max < count) { errs.max = count + ' guests are already confirmed. The maximum cannot go below that.'; }
    this.errors.set(errs);
    if (errs.name || errs.date || errs.place || errs.max) {
      this.toast.set({ kind: 'warn', text: 'Nothing was saved yet. Fix the fields marked below, your edits are still here.' });
      return;
    }
    this.ev.update(e => ({ ...e, name: name, event_date: this.fDate(), place: place, max_guests: max }));
    this.toast.set({ kind: 'ok', text: 'Changes saved. The public page shows the new details now.' });
  }

  cancelEvent() {
    const n = this.confirmed().length;
    this.ev.update(e => ({ ...e, status: 'cancelled' }));
    this.rsvps.set([]);
    this.erased.update(c => c + n);
    this.danger.set(null);
    this.exportNote.set('');
    this.toast.set({ kind: 'ok', text: 'Event cancelled. ' + n + ' guests were emailed and their names and emails are erased.' });
  }

  deleteEvent() {
    this.danger.set(null);
    this.navigate('dashboard');
  }
}
