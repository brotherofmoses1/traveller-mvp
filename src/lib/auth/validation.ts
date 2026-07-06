const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Enter your email.";
  if (!EMAIL_RE.test(email)) return "That email doesn't look right.";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Enter a password.";
  if (password.length < 8) return "Use at least 8 characters.";
  return null;
}

export function validateName(name: string): string | null {
  if (!name.trim()) return "Enter your name.";
  return null;
}

export function validatePasswordMatch(
  password: string,
  confirm: string,
): string | null {
  if (password !== confirm) return "Passwords don't match.";
  return null;
}
