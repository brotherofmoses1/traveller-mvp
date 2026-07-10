// Placeholder auth service.
//
// TRA-9 (auth UI) needs sign-up/sign-in/reset forms to submit *something*
// before the real Supabase auth backend (TRA-8) exists. Every function here
// has the exact shape the real implementation will have — same params,
// same return type, same error strings where possible — so TRA-8 is a
// body-only swap. Nothing in the (auth) pages should need to change when
// that lands.
//
// Simulated network delay is intentional: it lets the loading states in
// the forms be tested/reviewed now instead of only after the real backend
// ships.

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string };

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function signUpWithPassword(
  name: string,
  email: string,
  _password: string,
): Promise<AuthResult> {
  void _password; // not needed by the mock; kept for the real signature
  await delay(600);
  if (email.toLowerCase() === "taken@example.com") {
    return { ok: false, error: "An account with that email already exists." };
  }
  console.info("[mock-auth] sign-up", { name, email });
  return { ok: true };
}

export async function signInWithPassword(
  email: string,
  password: string,
): Promise<AuthResult> {
  await delay(600);
  if (password.length < 8) {
    return { ok: false, error: "Incorrect email or password." };
  }
  console.info("[mock-auth] sign-in", { email });
  return { ok: true };
}

export async function requestPasswordReset(email: string): Promise<AuthResult> {
  await delay(600);
  console.info("[mock-auth] password-reset requested", { email });
  return { ok: true };
}

export async function signInWithGoogle(): Promise<AuthResult> {
  await delay(400);
  return {
    ok: false,
    error: "Google sign-in isn't wired up yet — use email for now.",
  };
}
