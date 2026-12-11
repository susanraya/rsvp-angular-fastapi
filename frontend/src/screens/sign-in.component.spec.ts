import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";

import { api } from "@/api/client";

import Screen from "./sign-in.component";

vi.mock("@/api/client", () => ({
  api: { POST: vi.fn() },
}));

function okResponse() {
  return { data: { message: "Check your email to verify your address." }, error: undefined, response: { ok: true, status: 201 } };
}

function errorResponse(status: number, detail: string | { msg: string }[]) {
  return { data: undefined, error: { detail }, response: { ok: false, status } };
}

describe("Sign in or create account screen - registration form", () => {
  async function setup() {
    TestBed.configureTestingModule({ imports: [Screen], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Screen);
    const instance = fixture.componentInstance as any;
    fixture.detectChanges();
    await fixture.whenStable();
    instance.switchTab("register");
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, instance };
  }

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("[AC-001] submits a valid email and password and shows the verify-your-email message", async () => {
    const { fixture, instance } = await setup();
    (api.POST as any).mockResolvedValue(okResponse());

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(api.POST).toHaveBeenCalledWith("/auth/register", {
      body: { email: "new.organiser@example.com", password: "validPass123" },
    });
    expect(instance.registeredEmail()).toBe("new.organiser@example.com");
    expect(fixture.nativeElement.textContent).toContain("Check your inbox");
    expect(fixture.nativeElement.textContent).toContain(
      "Your account is created. We sent a verification link to",
    );
  });

  it("[AC-001] clears the password after a successful registration", async () => {
    const { instance } = await setup();
    (api.POST as any).mockResolvedValue(okResponse());

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();

    expect(instance.regPassword()).toBe("");
  });

  it("[AC-002] shows a duplicate-email message and does not show the success state when the server rejects it", async () => {
    const { fixture, instance } = await setup();
    (api.POST as any).mockResolvedValue(errorResponse(409, "This email address is already registered."));

    instance.regEmail.set("taken@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(instance.regErrors().email).toBe("That email already has an account.");
    expect(instance.duplicateEmail()).toBe("taken@example.com");
    expect(instance.registeredEmail()).toBe("");
    expect(fixture.nativeElement.textContent).not.toContain("Check your inbox");
  });

  it("[AC-002] offers to sign in with the duplicate email instead", async () => {
    const { fixture, instance } = await setup();
    (api.POST as any).mockResolvedValue(errorResponse(409, "This email address is already registered."));

    instance.regEmail.set("taken@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain("Sign in with taken@example.com");
  });

  it("[AC-003] rejects a blank email without calling the API", async () => {
    const { fixture, instance } = await setup();

    instance.regEmail.set("");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(instance.regErrors().email).toBe("Enter an email address so we can verify your account.");
  });

  it("[AC-003] rejects a blank password without calling the API", async () => {
    const { fixture, instance } = await setup();

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(api.POST).not.toHaveBeenCalled();
    expect(instance.regErrors().password).toBe("Choose a password of at least 10 characters.");
  });

  it("[AC-003] rejects a password that is too short", async () => {
    const { instance } = await setup();

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("short1");
    await instance.submitRegister();

    expect(api.POST).not.toHaveBeenCalled();
    expect(instance.regErrors().password).toBe("Too short. Use at least 10 characters.");
  });

  it("[AC-003] rejects a password missing a number", async () => {
    const { instance } = await setup();

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("onlyletters");
    await instance.submitRegister();

    expect(api.POST).not.toHaveBeenCalled();
    expect(instance.regErrors().password).toBe("Add at least one letter and one number.");
  });

  it("[AC-003] shows the server's specific problem when the password is rejected server-side", async () => {
    const { fixture, instance } = await setup();
    (api.POST as any).mockResolvedValue(errorResponse(422, "Password does not meet the required rules."));

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(instance.regErrors().password).toBe("Password does not meet the required rules.");
    expect(instance.registeredEmail()).toBe("");
  });

  it("[AC-003] falls back to a generic message when the server gives a validation error list", async () => {
    const { instance } = await setup();
    (api.POST as any).mockResolvedValue(errorResponse(422, [{ msg: "field required" }]));

    instance.regEmail.set("new.organiser@example.com");
    instance.regPassword.set("validPass123");
    await instance.submitRegister();

    expect(instance.regErrors().password).toBe("field required");
  });
});
