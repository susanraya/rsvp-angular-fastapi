// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
const template = `
<div class="min-h-screen pb-[58px]"
     [style.background-color]="brand.backgroundColor"
     [style.color]="brand.primaryColor"
     [style.font-family]="brand.fontBody">

  <header class="border-b" [style.border-color]="hairline">
    <div class="mx-auto flex max-w-[1080px] items-center justify-between gap-[14px] px-[22px] py-[14px]">
      <span class="text-[15px] font-semibold tracking-tight">rsvp angular fastapi</span>
      <button uiButton variant="ghost" size="sm"
              class="rounded-full text-[13px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              [style.outline-color]="brand.accentColor"
              [style.color]="muted"
              (click)="navigate('sign-in')">Back to sign in</button>
    </div>
  </header>

  <main class="mx-auto w-full max-w-[1080px] px-[22px]">

    <section class="pt-[58px] pb-[22px]">
      <span class="inline-flex items-center gap-[6px] rounded-full border px-[12px] py-[6px] text-[12px]"
            [style.border-color]="brand.accentColor"
            [style.color]="brand.primaryColor">
        <ui-icon [name]="statusIcon()" class="h-4 w-4" aria-hidden="true"></ui-icon>
        {{ statusChip() }}
      </span>

      <h1 class="mt-[14px] text-[28px] font-semibold leading-tight">Confirm your account link</h1>
      <p class="mt-[11px] max-w-[378px] text-[15px] leading-relaxed" [style.color]="muted">{{ lead() }}</p>
    </section>

    <section class="pb-[22px]">
      <p id="link-purpose" class="mb-[11px] text-[13px]" [style.color]="faint">Which link did you open?</p>
      <ui-tabs [tabs]="linkTabs" [(value)]="tab"></ui-tabs>
    </section>

    <div class="grid grid-cols-1 gap-[22px] lg:grid-cols-12">

      <section class="lg:col-span-7">
        <div uiCard class="border"
             [style.border-radius]="brand.radius"
             [style.border-color]="hairline"
             [style.background-color]="surface">

          @if (linkState() === 'replaced') {
            <div uiCardHeader class="px-[22px] pt-[22px]">
              <ui-icon name="AlertCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
              <h2 uiCardTitle class="mt-[11px] text-[21px] font-semibold">This link is no longer valid</h2>
              <p uiCardDescription class="mt-[6px] text-[15px] leading-relaxed" [style.color]="muted">
                We emailed a fresh link to {{ sentTo }} at 18:19. It works once, for 30 minutes. The link you opened
                stopped working the moment the new one went out.
              </p>
            </div>
            <div uiCardContent class="px-[22px] py-[14px]">
              <p class="text-[13px]" [style.color]="faint">Nothing on your account was changed.</p>
            </div>
            <div uiCardFooter class="flex flex-wrap gap-[12px] px-[22px] pb-[22px]">
              <button uiButton
                      class="h-[48px] rounded-full px-[22px] text-[15px] font-semibold outline-none transition-[transform,opacity] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                      [style.background-color]="brand.accentColor"
                      [style.color]="brand.primaryColor"
                      [style.outline-color]="brand.accentColor"
                      (click)="navigate('sign-in')">Back to sign in</button>
            </div>
          } @else if (tab() === 'verify') {

            @if (verifyState() === 'done') {
              <div uiCardHeader class="px-[22px] pt-[22px]">
                <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                <h2 uiCardTitle class="mt-[11px] text-[21px] font-semibold">Email confirmed</h2>
                <p uiCardDescription class="mt-[6px] text-[15px] leading-relaxed" [style.color]="muted">
                  {{ sentTo }} is verified. Your organiser account is ready, so you can create an event and share its
                  public RSVP link.
                </p>
              </div>
              <div uiCardFooter class="flex flex-wrap gap-[12px] px-[22px] pb-[22px] pt-[14px]">
                <button uiButton
                        class="h-[48px] rounded-full px-[22px] text-[15px] font-semibold outline-none transition-opacity duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                        [style.background-color]="brand.accentColor"
                        [style.color]="brand.primaryColor"
                        [style.outline-color]="brand.accentColor"
                        (click)="navigate('dashboard')">Go to my events</button>
                <button uiButton variant="ghost"
                        class="h-[48px] rounded-full px-[22px] text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.color]="muted" [style.outline-color]="brand.accentColor"
                        (click)="navigate('sign-in')">Back to sign in</button>
              </div>
            } @else {
              <div uiCardHeader class="px-[22px] pt-[22px]">
                <h2 uiCardTitle class="text-[21px] font-semibold">Confirm {{ sentTo }}</h2>
                <p uiCardDescription class="mt-[6px] text-[15px] leading-relaxed" [style.color]="muted">
                  One step and this address is verified for your organiser account. Guests never see it on an event page.
                </p>
              </div>
              <div uiCardContent class="px-[22px] py-[14px]">
                <p class="text-[13px] leading-relaxed" [style.color]="faint">
                  Confirming also uses the link up, so it cannot be opened again from your inbox.
                </p>
              </div>
              <div uiCardFooter class="flex flex-wrap items-center gap-[12px] px-[22px] pb-[22px]">
                <button uiButton
                        class="inline-flex h-[48px] items-center gap-[12px] rounded-full px-[22px] text-[15px] font-semibold outline-none transition-opacity duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:opacity-90 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                        [style.background-color]="brand.accentColor"
                        [style.color]="brand.primaryColor"
                        [style.outline-color]="brand.accentColor"
                        [disabled]="verifyState() === 'checking'"
                        (click)="confirmEmail()">
                  @if (verifyState() === 'checking') {
                    <span class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                    Confirming your address
                  } @else {
                    Confirm my email address
                  }
                </button>
                <button uiButton variant="ghost"
                        class="h-[48px] rounded-full px-[22px] text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.color]="muted" [style.outline-color]="brand.accentColor"
                        (click)="navigate('sign-in')">Back to sign in</button>
              </div>
            }

          } @else {

            @if (resetState() === 'saved') {
              <div uiCardHeader class="px-[22px] pt-[22px]">
                <ui-icon name="CheckCircle" class="h-6 w-6" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>
                <h2 uiCardTitle class="mt-[11px] text-[21px] font-semibold">Password updated</h2>
                <p uiCardDescription class="mt-[6px] text-[15px] leading-relaxed" [style.color]="muted">
                  Sign in with the new password. The old one no longer works, and this reset link is now used up.
                </p>
              </div>
              <div uiCardFooter class="px-[22px] pb-[22px] pt-[14px]">
                <button uiButton
                        class="h-[48px] rounded-full px-[22px] text-[15px] font-semibold outline-none transition-opacity duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                        [style.background-color]="brand.accentColor"
                        [style.color]="brand.primaryColor"
                        [style.outline-color]="brand.accentColor"
                        (click)="navigate('sign-in')">Go to sign in</button>
              </div>
            } @else {
              <div uiCardHeader class="px-[22px] pt-[22px]">
                <h2 uiCardTitle class="text-[21px] font-semibold">Choose a new password</h2>
                <p uiCardDescription class="mt-[6px] text-[15px] leading-relaxed" [style.color]="muted">
                  For the organiser account {{ sentTo }}. We store it hashed, so nobody here can read it back.
                </p>
              </div>
              <div uiCardContent class="space-y-[14px] px-[22px] py-[14px]">
                <div>
                  <label uiLabel for="new-password" class="block text-[13px] font-medium">New password</label>
                  <p id="pw-help" class="mt-[6px] text-[13px]" [style.color]="faint">At least 10 characters, including a number.</p>
                  <input uiInput id="new-password" type="password" autocomplete="new-password"
                         class="mt-[6px] h-[48px] w-full rounded-full border bg-transparent px-[22px] text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                         [style.border-color]="pwError() ? brand.accentColor : hairline"
                         [style.color]="brand.primaryColor"
                         [style.outline-color]="brand.accentColor"
                         [attr.aria-invalid]="pwError() ? 'true' : null"
                         aria-describedby="pw-help pw-error"
                         [(ngModel)]="password" />
                  <p id="pw-error" role="alert" class="mt-[6px] text-[13px]" [style.color]="brand.accentColor">{{ pwError() }}</p>
                </div>
                <div>
                  <label uiLabel for="repeat-password" class="block text-[13px] font-medium">Repeat new password</label>
                  <input uiInput id="repeat-password" type="password" autocomplete="new-password"
                         class="mt-[6px] h-[48px] w-full rounded-full border bg-transparent px-[22px] text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                         [style.border-color]="repeatError() ? brand.accentColor : hairline"
                         [style.color]="brand.primaryColor"
                         [style.outline-color]="brand.accentColor"
                         [attr.aria-invalid]="repeatError() ? 'true' : null"
                         aria-describedby="repeat-error"
                         [(ngModel)]="repeat" />
                  <p id="repeat-error" role="alert" class="mt-[6px] text-[13px]" [style.color]="brand.accentColor">{{ repeatError() }}</p>
                </div>
              </div>
              <div uiCardFooter class="flex flex-wrap items-center gap-[12px] px-[22px] pb-[22px]">
                <button uiButton
                        class="inline-flex h-[48px] items-center gap-[12px] rounded-full px-[22px] text-[15px] font-semibold outline-none transition-opacity duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:opacity-90 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                        [style.background-color]="brand.accentColor"
                        [style.color]="brand.primaryColor"
                        [style.outline-color]="brand.accentColor"
                        [disabled]="resetState() === 'saving'"
                        (click)="savePassword()">
                  @if (resetState() === 'saving') {
                    <span class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                    Saving your password
                  } @else {
                    Save new password
                  }
                </button>
                <button uiButton variant="ghost"
                        class="h-[48px] rounded-full px-[22px] text-[15px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.color]="muted" [style.outline-color]="brand.accentColor"
                        (click)="navigate('sign-in')">Back to sign in</button>
              </div>
            }
          }
        </div>

        <p aria-live="polite" class="mt-[12px] px-[22px] text-[13px]" [style.color]="faint">{{ liveMessage() }}</p>
      </section>

      <aside class="space-y-[14px] lg:col-span-5">

        <div uiCard class="relative border" [style.border-radius]="brand.radius" [style.border-color]="hairline" [style.background-color]="surface">
          <div uiCardHeader class="px-[22px] pt-[22px]">
            <h2 uiCardTitle class="text-[15px] font-semibold">Link details</h2>
            <p uiCardDescription class="mt-[6px] text-[13px]" [style.color]="faint">{{ purposeLabel() }}</p>
          </div>
          <div uiCardContent class="px-[22px] pb-[14px]">
            <dl class="text-[13px]" style="font-variant-numeric: tabular-nums">
              @for (fact of linkFacts; track fact.label) {
                <div class="flex items-baseline justify-between gap-[12px] border-b py-[11px]" [style.border-color]="hairline">
                  <dt [style.color]="faint">{{ fact.label }}</dt>
                  <dd class="text-right">{{ fact.value }}</dd>
                </div>
              }
            </dl>
          </div>
          <div class="relative mx-[22px] border-t border-dashed" [style.border-color]="brand.accentColor">
            <span class="absolute -left-[28px] -top-[7px] block h-[13px] w-[13px] rounded-full border"
                  [style.background-color]="brand.backgroundColor" [style.border-color]="hairline" aria-hidden="true"></span>
            <span class="absolute -right-[28px] -top-[7px] block h-[13px] w-[13px] rounded-full border"
                  [style.background-color]="brand.backgroundColor" [style.border-color]="hairline" aria-hidden="true"></span>
          </div>
          <div uiCardFooter class="flex items-baseline justify-between gap-[12px] px-[22px] py-[14px]">
            <span class="text-[13px]" [style.color]="faint">Valid until</span>
            <span class="text-[15px] font-semibold" style="font-variant-numeric: tabular-nums"
                  [style.color]="linkState() === 'replaced' ? muted : brand.primaryColor">
              {{ linkState() === 'replaced' ? 'Replaced 18:19' : '18:43 today' }}
            </span>
          </div>
        </div>

        <div uiCard class="border" [style.border-radius]="brand.radius" [style.border-color]="hairline">
          <div uiCardHeader class="px-[22px] pt-[22px]">
            <h2 uiCardTitle class="text-[15px] font-semibold">Link not working?</h2>
            <p uiCardDescription class="mt-[6px] text-[13px] leading-relaxed" [style.color]="muted">
              Account links work once and last 30 minutes. Ask for a fresh one and it lands in {{ sentTo }} straight away.
            </p>
          </div>
          <div uiCardFooter class="px-[22px] pb-[22px] pt-[14px]">
            @if (linkState() === 'replaced') {
              <p class="text-[13px]" [style.color]="brand.primaryColor">
                <ui-icon name="Check" class="mr-[6px] inline h-4 w-4 align-text-bottom" aria-hidden="true"></ui-icon>
                Fresh link sent at 18:19. Open it from your inbox on this device.
              </p>
            } @else {
              <button uiButton variant="secondary"
                      class="inline-flex h-[48px] w-full items-center justify-center gap-[12px] rounded-full border px-[22px] text-[13px] font-medium outline-none transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                      [style.border-color]="hairline"
                      [style.color]="brand.primaryColor"
                      [style.outline-color]="brand.accentColor"
                      [disabled]="linkState() === 'sending'"
                      (click)="requestFreshLink()">
                @if (linkState() === 'sending') {
                  <span class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" aria-hidden="true"></span>
                  Sending
                } @else {
                  {{ resendLabel() }}
                }
              </button>
            }
          </div>
        </div>
      </aside>
    </div>

    <section class="mt-[58px] rounded-[22px] border" [style.border-color]="hairline">
      <h2 class="sr-only">Good to know</h2>
      <div class="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0" [style.border-color]="hairline">
        @for (note of notes; track note.title) {
          <div class="p-[22px]" [style.border-color]="hairline">
            <h3 class="text-[15px] font-semibold">{{ note.title }}</h3>
            <p class="mt-[6px] text-[13px] leading-relaxed" [style.color]="muted">{{ note.body }}</p>
          </div>
        }
      </div>
    </section>
  </main>
</div>
`;

@Component({
  selector: "app-account-link-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  hairline = 'rgba(252, 250, 251, 0.14)';
  surface = 'rgba(252, 250, 251, 0.04)';
  muted = 'rgba(252, 250, 251, 0.74)';
  faint = 'rgba(252, 250, 251, 0.6)';

  sentTo = 'susan.raya@quorq.ai';

  linkTabs = [
    { value: 'verify', label: 'Confirm email' },
    { value: 'reset', label: 'New password' }
  ];

  linkFacts = [
    { label: 'Sent to', value: 'susan.raya@quorq.ai' },
    { label: 'Requested', value: '11 Dec 2026, 18:13' },
    { label: 'Opened from', value: 'Firefox on macOS, Lisbon' }
  ];

  notes = [
    {
      title: 'What happens after this',
      body: 'You land on My events, where you create an event and share its public RSVP link with guests.'
    },
    {
      title: 'We never email you a password',
      body: 'Account links only confirm an address or start a reset. If an email asks for your password, it is not from us.'
    },
    {
      title: 'Opened the wrong email?',
      body: 'Both links point here. Start a new reset from the sign in page if the one you have has run out.'
    }
  ];

  tab = signal('verify');
  verifyState = signal('ready');
  resetState = signal('ready');
  linkState = signal('live');

  password = signal('');
  repeat = signal('');
  pwError = signal('');
  repeatError = signal('');
  liveMessage = signal('');

  purposeLabel = computed(() => this.tab() === 'verify' ? 'Email verification link' : 'Password reset link');

  resendLabel = computed(() => this.tab() === 'verify'
    ? 'Email me a new confirmation link'
    : 'Email me a new reset link');

  lead = computed(() => this.tab() === 'verify'
    ? 'You opened the verification link we emailed to susan.raya@quorq.ai. Confirm the address to finish setting up your organiser account.'
    : 'You opened the password reset link we emailed to susan.raya@quorq.ai. Choose a new password and you are back in.');

  statusChip = computed(() => {
    if (this.linkState() === 'sending') return 'Sending a fresh link';
    if (this.linkState() === 'replaced') return 'Link replaced at 18:19';
    return 'Link active until 18:43';
  });

  statusIcon = computed(() => {
    if (this.linkState() === 'replaced') return 'AlertCircle';
    if (this.linkState() === 'sending') return 'Clock';
    return 'Check';
  });

  confirmEmail() {
    if (this.linkState() !== 'live') return;
    this.verifyState.set('checking');
    this.liveMessage.set('Checking your verification link.');
    setTimeout(() => {
      this.verifyState.set('done');
      this.liveMessage.set('Email confirmed. Your organiser account is ready.');
    }, 700);
  }

  savePassword() {
    if (this.linkState() !== 'live') return;
    const pw = this.password();
    const again = this.repeat();
    let bad = false;

    if (!pw) {
      this.pwError.set('Enter a new password.');
      bad = true;
    } else if (pw.length < 10) {
      this.pwError.set('Use at least 10 characters. You have ' + pw.length + '.');
      bad = true;
    } else if (!/[0-9]/.test(pw)) {
      this.pwError.set('Add at least one number.');
      bad = true;
    } else {
      this.pwError.set('');
    }

    if (!again) {
      this.repeatError.set('Type the new password a second time.');
      bad = true;
    } else if (pw && again !== pw) {
      this.repeatError.set('The two passwords do not match.');
      bad = true;
    } else {
      this.repeatError.set('');
    }

    if (bad) {
      this.liveMessage.set('Password not saved yet. Fix the field shown above.');
      return;
    }

    this.resetState.set('saving');
    this.liveMessage.set('Saving your new password.');
    setTimeout(() => {
      this.resetState.set('saved');
      this.password.set('');
      this.repeat.set('');
      this.liveMessage.set('Password updated. Sign in with the new one.');
    }, 800);
  }

  requestFreshLink() {
    if (this.linkState() !== 'live') return;
    this.linkState.set('sending');
    this.liveMessage.set('Sending a fresh link to ' + this.sentTo + '.');
    setTimeout(() => {
      this.linkState.set('replaced');
      this.verifyState.set('ready');
      this.resetState.set('ready');
      this.pwError.set('');
      this.repeatError.set('');
      this.liveMessage.set('Fresh link sent to ' + this.sentTo + '. The link on this page no longer works.');
    }, 700);
  }
}
