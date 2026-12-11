// @ts-nocheck -- generated from the approved design under its plain-JavaScript contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Component, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { ScreenBase } from "@/lib/screen-base";
import { UI_KIT } from "@/lib/ui";
import { api } from "@/api/client";
const template = `
<style>
  .rise { animation: rsvp-rise 450ms cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  &#64;keyframes rsvp-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  .pressable { transition: transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1), background-color 450ms cubic-bezier(0.2, 0.7, 0.2, 1), border-color 450ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 450ms cubic-bezier(0.2, 0.7, 0.2, 1); }
  .pressable:hover { opacity: 0.86; }
  .pressable:active { transform: scale(0.985); }
  &#64;media (prefers-reduced-motion: reduce) { .rise { animation: none; } .pressable { transition: none; } .pressable:active { transform: none; } }
</style>

<div class="min-h-screen w-full" [style.--fg]="brand.primaryColor" [style.--accent]="brand.accentColor"
     [style.background-color]="brand.backgroundColor" [style.color]="brand.primaryColor"
     [style.font-family]="brand.fontBody" style="font-variant-numeric: tabular-nums">

  <header style="border-bottom: 1px solid color-mix(in srgb, var(--fg) 12%, transparent)">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3" style="padding: 14px 22px">
      <div class="flex items-center gap-3">
        <span aria-hidden="true" class="inline-block h-3 w-3 rounded-full" [style.background-color]="brand.accentColor"></span>
        <span class="font-semibold" style="font-size: 15px; letter-spacing: -0.01em">rsvp angular fastapi</span>
      </div>
      <nav class="flex items-center gap-3" aria-label="Guest pages">
        <button uiButton type="button" (click)="navigate('public-event')"
          class="pressable focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
          style="font-size: 13px; min-height: 44px; padding: 11px 22px; border-radius: 50px; background-color: transparent; border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)">RSVP to an event</button>
        <button uiButton type="button" (click)="navigate('my-rsvp')"
          class="pressable focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
          style="font-size: 13px; min-height: 44px; padding: 11px 22px; border-radius: 50px; background-color: transparent; border: 0">Manage my RSVP</button>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-[1120px]" style="padding: 58px 22px">
    <div class="grid lg:grid-cols-12" style="gap: 58px 22px">

      <div class="lg:col-span-5">
        <h1 class="font-semibold" style="font-size: 28px; line-height: 1.2; letter-spacing: -0.02em; max-width: 378px">Sign in or create an account</h1>
        <p class="opacity-75" style="font-size: 15px; line-height: 1.55; margin-top: 14px; max-width: 378px">
          One organiser account covers every event you run. Your guests never need one: they open your link, leave a name and email, and the server holds the places.
        </p>

        <ul class="list-none" style="margin-top: 22px; max-width: 378px">
          @for (point of pitch; track point.title) {
            <li class="flex items-start gap-3" style="padding: 11px 0; border-bottom: 1px solid color-mix(in srgb, var(--fg) 10%, transparent)">
              <ui-icon name="Check" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor" style="margin-top: 2px"></ui-icon>
              <span>
                <span class="font-medium" style="font-size: 15px">{{ point.title }}</span>
                <span class="block opacity-70" style="font-size: 13px; line-height: 1.5; margin-top: 6px">{{ point.body }}</span>
              </span>
            </li>
          }
        </ul>

        <p class="opacity-70" style="font-size: 13px; line-height: 1.5; margin-top: 22px; max-width: 378px; padding: 14px 22px; border-radius: 22px; border: 1px solid color-mix(in srgb, var(--fg) 14%, transparent)">
          On a shared computer, leave <span class="font-medium opacity-100">Stay signed in</span> unticked and sign out when you are done. Sessions also end on their own after 30 days without activity.
        </p>
      </div>

      <div class="lg:col-span-7">
        <div uiCard class="rise mx-auto w-full lg:mx-0" [style.color]="brand.primaryColor"
          style="max-width: 468px; border-radius: 50px; padding: 22px; background-color: color-mix(in srgb, var(--fg) 5%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 16%, transparent)">
          <div uiCardContent style="padding: 22px">

            @if (sessionNotice() && !registeredEmail() && !resetSentTo()) {
              <div class="rise flex items-start gap-3" style="padding: 12px 22px; border-radius: 22px; margin-bottom: 22px; border: 1px solid color-mix(in srgb, var(--fg) 18%, transparent)">
                <ui-icon name="Clock" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor" style="margin-top: 2px"></ui-icon>
                <p class="flex-1 opacity-80" style="font-size: 13px; line-height: 1.5">Your last session ended after 30 days without activity. Sign in to pick up your guest lists.</p>
                <button type="button" (click)="sessionNotice.set(false)" aria-label="Dismiss session notice"
                  class="pressable shrink-0 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.outline-color]="brand.accentColor" style="padding: 6px">
                  <ui-icon name="X" class="h-4 w-4" aria-hidden="true"></ui-icon>
                </button>
              </div>
            }

            @if (registeredEmail()) {
              <div class="rise" role="status">
                <span aria-hidden="true" class="inline-flex items-center justify-center rounded-full" [style.background-color]="brand.accentColor" style="width: 44px; height: 44px">
                  <ui-icon name="CheckCircle" class="h-5 w-5" [style.color]="brand.primaryColor"></ui-icon>
                </span>
                <h2 class="font-semibold" style="font-size: 21px; margin-top: 14px">Check your inbox</h2>
                <p class="opacity-75" style="font-size: 15px; line-height: 1.55; margin-top: 11px; max-width: 378px">
                  Your account is created. We sent a verification link to <span class="font-medium opacity-100">{{ registeredEmail() }}</span>. Open it within 24 hours to finish setting up.
                </p>
                <button uiButton type="button" (click)="navigate('account-link')"
                  class="pressable w-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                  style="margin-top: 22px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; border: 0">I have the link</button>
                <button uiButton type="button" (click)="startOver()"
                  class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                  style="margin-top: 12px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; background-color: transparent; border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)">Use a different email</button>
              </div>
            } @else if (resetSentTo()) {
              <div class="rise" role="status">
                <span uiBadge class="inline-flex items-center gap-3" [style.color]="brand.primaryColor"
                  style="font-size: 12px; padding: 6px 12px; border-radius: 50px; background-color: transparent; border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)">
                  <ui-icon name="Check" class="h-3 w-3" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon> Reset requested
                </span>
                <h2 class="font-semibold" style="font-size: 21px; margin-top: 14px">If that address has an account, the link is on its way</h2>
                <p class="opacity-75" style="font-size: 15px; line-height: 1.55; margin-top: 11px; max-width: 378px">
                  We sent it to {{ resetSentTo() }}. The link works once and expires in 60 minutes. Nothing changes until you set a new password.
                </p>
                <button uiButton type="button" (click)="backToSignIn()"
                  class="pressable w-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                  style="margin-top: 22px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; border: 0">Back to sign in</button>
              </div>
            } @else if (resetOpen()) {
              <form class="rise" (ngSubmit)="submitReset()" novalidate>
                <h2 class="font-semibold" style="font-size: 21px">Reset your password</h2>
                <p class="opacity-75" style="font-size: 15px; line-height: 1.55; margin-top: 11px; max-width: 378px">Enter the email on your account. We will send a link to set a new one.</p>

                <div style="margin-top: 22px">
                  <label uiLabel for="reset-email" class="block font-medium" style="font-size: 13px">Email</label>
                  <input uiInput id="reset-email" name="resetEmail" type="email" autocomplete="email" [(ngModel)]="resetEmail"
                    [attr.aria-invalid]="resetError() ? 'true' : null" [attr.aria-describedby]="resetError() ? 'reset-email-error' : null"
                    class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                    style="margin-top: 6px; padding: 14px 22px; border-radius: 50px; font-size: 15px; background-color: color-mix(in srgb, var(--fg) 7%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)" />
                  @if (resetError()) {
                    <p id="reset-email-error" class="rise flex items-center gap-3" style="margin-top: 6px; font-size: 13px">
                      <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>{{ resetError() }}
                    </p>
                  }
                </div>

                <button uiButton type="submit" [disabled]="busy() === 'reset'"
                  class="pressable w-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                  style="margin-top: 22px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; border: 0">{{ busy() === 'reset' ? 'Sending the link...' : 'Send reset link' }}</button>

                <button uiButton type="button" (click)="backToSignIn()"
                  class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                  style="margin-top: 12px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; background-color: transparent; border: 0">Back to sign in</button>
              </form>
            } @else {
              <div role="group" aria-label="Account options" class="flex gap-3" style="padding: 6px; border-radius: 50px; border: 1px solid color-mix(in srgb, var(--fg) 16%, transparent)">
                @for (option of tabs; track option.value) {
                  <button type="button" (click)="switchTab(option.value)" [attr.aria-pressed]="tab() === option.value"
                    class="pressable flex-1 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    [style.background-color]="tab() === option.value ? brand.accentColor : 'transparent'"
                    [style.color]="brand.primaryColor" [style.outline-color]="brand.accentColor"
                    style="padding: 11px 22px; border-radius: 50px; font-size: 14px; min-height: 44px; border: 0">{{ option.label }}</button>
                }
              </div>

              @if (tab() === 'sign-in') {
                <form class="rise" (ngSubmit)="submitSignIn()" novalidate>
                  <h2 class="font-semibold" style="font-size: 21px; margin-top: 22px">Sign in to your events</h2>

                  <div style="margin-top: 22px">
                    <label uiLabel for="signin-email" class="block font-medium" style="font-size: 13px">Email</label>
                    <input uiInput id="signin-email" name="signinEmail" type="email" autocomplete="email" [(ngModel)]="email"
                      [attr.aria-invalid]="signInErrors().email ? 'true' : null" [attr.aria-describedby]="signInErrors().email ? 'signin-email-error' : null"
                      class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                      style="margin-top: 6px; padding: 14px 22px; border-radius: 50px; font-size: 15px; background-color: color-mix(in srgb, var(--fg) 7%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)" />
                    @if (signInErrors().email) {
                      <p id="signin-email-error" class="rise flex items-center gap-3" style="margin-top: 6px; font-size: 13px">
                        <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>{{ signInErrors().email }}
                      </p>
                    }
                  </div>

                  <div style="margin-top: 14px">
                    <label uiLabel for="signin-password" class="block font-medium" style="font-size: 13px">Password</label>
                    <input uiInput id="signin-password" name="signinPassword" type="password" autocomplete="current-password" [(ngModel)]="password"
                      [attr.aria-invalid]="signInErrors().password ? 'true' : null" [attr.aria-describedby]="signInErrors().password ? 'signin-password-error' : null"
                      class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                      style="margin-top: 6px; padding: 14px 22px; border-radius: 50px; font-size: 15px; background-color: color-mix(in srgb, var(--fg) 7%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)" />
                    @if (signInErrors().password) {
                      <p id="signin-password-error" class="rise flex items-center gap-3" style="margin-top: 6px; font-size: 13px">
                        <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>{{ signInErrors().password }}
                      </p>
                    }
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-3" style="margin-top: 14px">
                    <span class="flex items-center gap-3">
                      <input uiCheckbox id="stay-signed-in" name="staySignedIn" type="checkbox" [(ngModel)]="stay"
                        class="h-5 w-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.accent-color]="brand.accentColor" [style.outline-color]="brand.accentColor" />
                      <label uiLabel for="stay-signed-in" style="font-size: 13px">Stay signed in for 7 days</label>
                    </span>
                    <button type="button" (click)="openReset()"
                      class="pressable underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.accentColor" style="font-size: 13px; min-height: 44px; padding: 11px 12px; border-radius: 50px">Forgot your password?</button>
                  </div>

                  @if (signInError()) {
                    <div class="rise flex items-start gap-3" role="alert"
                      style="margin-top: 14px; padding: 12px 22px; border-radius: 22px; background-color: color-mix(in srgb, var(--accent) 20%, transparent); border: 1px solid color-mix(in srgb, var(--accent) 65%, transparent)">
                      <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.primaryColor" style="margin-top: 2px"></ui-icon>
                      <p style="font-size: 13px; line-height: 1.5">{{ signInError() }}</p>
                    </div>
                  }

                  <button uiButton type="submit" [disabled]="busy() === 'sign-in'"
                    class="pressable w-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                    style="margin-top: 22px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; border: 0">{{ busy() === 'sign-in' ? 'Signing you in...' : 'Sign in' }}</button>

                  <p class="opacity-70" style="font-size: 13px; margin-top: 14px">New here? Pick <span class="font-medium opacity-100">Create account</span> above. It takes one email and one password.</p>
                </form>
              } @else {
                <form class="rise" (ngSubmit)="submitRegister()" novalidate>
                  <h2 class="font-semibold" style="font-size: 21px; margin-top: 22px">Create your organiser account</h2>

                  <div style="margin-top: 22px">
                    <label uiLabel for="reg-email" class="block font-medium" style="font-size: 13px">Email</label>
                    <span id="reg-email-hint" class="block opacity-70" style="font-size: 12px; margin-top: 6px">We send your verification link here.</span>
                    <input uiInput id="reg-email" name="regEmail" type="email" autocomplete="email" [(ngModel)]="regEmail"
                      [attr.aria-invalid]="regErrors().email ? 'true' : null"
                      [attr.aria-describedby]="regErrors().email ? 'reg-email-hint reg-email-error' : 'reg-email-hint'"
                      class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                      style="margin-top: 6px; padding: 14px 22px; border-radius: 50px; font-size: 15px; background-color: color-mix(in srgb, var(--fg) 7%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)" />
                    @if (regErrors().email) {
                      <p id="reg-email-error" class="rise flex items-center gap-3" style="margin-top: 6px; font-size: 13px">
                        <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>{{ regErrors().email }}
                      </p>
                    }
                    @if (duplicateEmail()) {
                      <button type="button" (click)="useDuplicateForSignIn()"
                        class="pressable underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        [style.outline-color]="brand.accentColor" style="font-size: 13px; min-height: 44px; padding: 11px 12px; border-radius: 50px">Sign in with {{ duplicateEmail() }}</button>
                    }
                  </div>

                  <div style="margin-top: 14px">
                    <label uiLabel for="reg-password" class="block font-medium" style="font-size: 13px">Password</label>
                    <span id="reg-password-hint" class="block opacity-70" style="font-size: 12px; margin-top: 6px">At least 10 characters, with a letter and a number.</span>
                    <input uiInput id="reg-password" name="regPassword" type="password" autocomplete="new-password" [(ngModel)]="regPassword"
                      [attr.aria-invalid]="regErrors().password ? 'true' : null"
                      [attr.aria-describedby]="regErrors().password ? 'reg-password-hint reg-password-error' : 'reg-password-hint'"
                      class="pressable w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      [style.outline-color]="brand.accentColor" [style.color]="brand.primaryColor"
                      style="margin-top: 6px; padding: 14px 22px; border-radius: 50px; font-size: 15px; background-color: color-mix(in srgb, var(--fg) 7%, transparent); border: 1px solid color-mix(in srgb, var(--fg) 22%, transparent)" />
                    @if (regErrors().password) {
                      <p id="reg-password-error" class="rise flex items-center gap-3" style="margin-top: 6px; font-size: 13px">
                        <ui-icon name="AlertCircle" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="brand.accentColor"></ui-icon>{{ regErrors().password }}
                      </p>
                    }
                    <ul class="list-none" style="margin-top: 11px">
                      <li class="flex items-center gap-3" style="font-size: 13px; padding: 6px 0">
                        <ui-icon [name]="pwLongEnough() ? 'CheckCircle' : 'Clock'" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="pwLongEnough() ? brand.accentColor : brand.primaryColor"></ui-icon>
                        <span [class.opacity-60]="!pwLongEnough()">10 characters or more</span>
                        <span class="sr-only">{{ pwLongEnough() ? 'met' : 'not met yet' }}</span>
                      </li>
                      <li class="flex items-center gap-3" style="font-size: 13px; padding: 6px 0">
                        <ui-icon [name]="pwMixed() ? 'CheckCircle' : 'Clock'" class="h-4 w-4 shrink-0" aria-hidden="true" [style.color]="pwMixed() ? brand.accentColor : brand.primaryColor"></ui-icon>
                        <span [class.opacity-60]="!pwMixed()">A letter and a number</span>
                        <span class="sr-only">{{ pwMixed() ? 'met' : 'not met yet' }}</span>
                      </li>
                    </ul>
                  </div>

                  <button uiButton type="submit" [disabled]="busy() === 'register'"
                    class="pressable w-full font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    [style.background-color]="brand.accentColor" [style.color]="brand.primaryColor" [style.outline-color]="brand.primaryColor"
                    style="margin-top: 22px; padding: 14px 22px; border-radius: 50px; font-size: 14px; min-height: 48px; border: 0">{{ busy() === 'register' ? 'Creating your account...' : 'Create account' }}</button>

                  <p class="opacity-70" style="font-size: 12px; line-height: 1.5; margin-top: 14px">Your password is stored hashed, never as text, and we never put it in an email.</p>
                </form>
              }
            }
          </div>
        </div>
      </div>
    </div>

    <hr uiSeparator style="margin: 58px 0 22px; border: 0; border-top: 1px solid color-mix(in srgb, var(--fg) 12%, transparent)" />

    <ul class="grid list-none sm:grid-cols-3" style="gap: 22px">
      @for (fact of facts; track fact.title) {
        <li>
          <h3 class="font-medium" style="font-size: 15px">{{ fact.title }}</h3>
          <p class="opacity-70" style="font-size: 13px; line-height: 1.5; margin-top: 6px; max-width: 378px">{{ fact.body }}</p>
        </li>
      }
    </ul>

    <p class="opacity-60" style="font-size: 12px; line-height: 1.5; margin-top: 22px">rsvp angular fastapi, free to use. Signing out ends your session on this device straight away.</p>
  </main>
</div>
`;

@Component({
  selector: "app-sign-in-screen",
  imports: [...UI_KIT, FormsModule],
  template,
})
export default class Screen extends ScreenBase {
  tabs = [
    { label: 'Sign in', value: 'sign-in' },
    { label: 'Create account', value: 'register' }
  ];

  pitch = [
    { title: 'Only your events', body: 'Your dashboard lists the events you own. No one else sees them, and you see no one else’s.' },
    { title: 'Capacity held by the server', body: 'Each event gets its own public link. RSVPs stop the moment the last place goes.' },
    { title: 'Free, with no card details', body: 'Create accounts, run events and export guest lists without a payment step.' }
  ];

  facts = [
    { title: 'Works on the phone in your hand', body: 'The organiser pages and the public RSVP page both fit a small screen without sideways scrolling.' },
    { title: 'Guest data stays guest data', body: 'Guests see places left, never the list. Remove a guest and their name and email are erased.' },
    { title: 'One link per event', body: 'Share it in a message, a poster or an email. Nobody needs an account to reply.' }
  ];

  tab = signal('sign-in');
  resetOpen = signal(false);
  sessionNotice = signal(true);
  busy = signal('');

  email = signal('susan.raya@quorq.ai');
  password = signal('');
  stay = signal(false);
  signInErrors = signal({ email: '', password: '' });
  signInError = signal('');

  regEmail = signal('');
  regPassword = signal('');
  regErrors = signal({ email: '', password: '' });
  duplicateEmail = signal('');
  registeredEmail = signal('');

  resetEmail = signal('');
  resetError = signal('');
  resetSentTo = signal('');

  pwLongEnough = computed(() => this.regPassword().length >= 10);
  pwMixed = computed(() => /[a-zA-Z]/.test(this.regPassword()) && /[0-9]/.test(this.regPassword()));

  looksLikeEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  switchTab(value) {
    this.tab.set(value);
    this.signInError.set('');
    this.signInErrors.set({ email: '', password: '' });
    this.regErrors.set({ email: '', password: '' });
    this.duplicateEmail.set('');
  }

  openReset() {
    const typed = this.email().trim();
    this.resetEmail.set(this.looksLikeEmail(typed) ? typed : '');
    this.resetError.set('');
    this.resetOpen.set(true);
  }

  backToSignIn() {
    this.resetOpen.set(false);
    this.resetSentTo.set('');
    this.registeredEmail.set('');
    this.tab.set('sign-in');
  }

  startOver() {
    this.registeredEmail.set('');
    this.regEmail.set('');
    this.regPassword.set('');
    this.tab.set('register');
  }

  useDuplicateForSignIn() {
    this.email.set(this.duplicateEmail());
    this.password.set('');
    this.duplicateEmail.set('');
    this.regErrors.set({ email: '', password: '' });
    this.tab.set('sign-in');
  }

  submitSignIn() {
    const value = this.email().trim();
    const secret = this.password();
    const errors = { email: '', password: '' };
    if (!value) {
      errors.email = 'Enter the email you registered with.';
    } else if (!this.looksLikeEmail(value)) {
      errors.email = 'That address is missing an @ or a domain. Check for a typo.';
    }
    if (!secret) {
      errors.password = 'Enter your password.';
    }
    this.signInErrors.set(errors);
    this.signInError.set('');
    if (errors.email || errors.password) {
      return;
    }
    this.busy.set('sign-in');
    setTimeout(() => {
      this.busy.set('');
      if (secret.length < 8) {
        this.signInError.set('Email or password not recognised. Check both and try again, or reset your password.');
        return;
      }
      this.sessionNotice.set(false);
      this.navigate('dashboard');
    }, 700);
  }

  extractDetail(error) {
    const detail = error && error.detail;
    if (typeof detail === 'string') {
      return detail;
    }
    if (Array.isArray(detail) && detail.length) {
      const first = detail[0];
      return typeof first?.msg === 'string' ? first.msg : '';
    }
    return '';
  }

  async submitRegister() {
    const value = this.regEmail().trim();
    const secret = this.regPassword();
    const errors = { email: '', password: '' };
    this.duplicateEmail.set('');
    if (!value) {
      errors.email = 'Enter an email address so we can verify your account.';
    } else if (!this.looksLikeEmail(value)) {
      errors.email = 'That address is missing an @ or a domain. Check for a typo.';
    }
    if (!secret) {
      errors.password = 'Choose a password of at least 10 characters.';
    } else if (secret.length < 10) {
      errors.password = 'Too short. Use at least 10 characters.';
    } else if (!/[a-zA-Z]/.test(secret) || !/[0-9]/.test(secret)) {
      errors.password = 'Add at least one letter and one number.';
    }
    this.regErrors.set(errors);
    if (errors.email || errors.password) {
      return;
    }
    this.busy.set('register');
    const { error, response } = await api.POST('/auth/register', {
      body: { email: value, password: secret },
    });
    this.busy.set('');
    if (error || !response.ok) {
      if (response.status === 409) {
        this.regErrors.set({ email: 'That email already has an account.', password: '' });
        this.duplicateEmail.set(value.toLowerCase());
        return;
      }
      const detail = this.extractDetail(error);
      this.regErrors.set({
        email: '',
        password: detail || 'Registration failed. Check your details and try again.',
      });
      return;
    }
    this.registeredEmail.set(value);
    this.regPassword.set('');
    this.sessionNotice.set(false);
  }

  submitReset() {
    const value = this.resetEmail().trim();
    if (!value) {
      this.resetError.set('Enter the email on your account.');
      return;
    }
    if (!this.looksLikeEmail(value)) {
      this.resetError.set('That address is missing an @ or a domain. Check for a typo.');
      return;
    }
    this.resetError.set('');
    this.busy.set('reset');
    setTimeout(() => {
      this.busy.set('');
      this.resetSentTo.set(value);
      this.resetOpen.set(false);
      this.sessionNotice.set(false);
    }, 700);
  }
}
