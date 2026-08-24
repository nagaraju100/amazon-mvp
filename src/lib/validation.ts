/** Email format: standard practical pattern (local@domain.tld). */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Minimum password length for the MVP demo. */
export const MIN_PASSWORD_LENGTH = 8;

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): ValidationResult {
  const value = email.trim();
  if (!value) {
    return { valid: false, error: "Email is required." };
  }
  if (!EMAIL_RE.test(value)) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { valid: false, error: "Password is required." };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      valid: false,
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    };
  }
  return { valid: true };
}

export interface CredentialsValidationResult {
  valid: boolean;
  email?: string;
  errors?: { email?: string; password?: string };
}

/**
 * Validates a register/login form payload. Returns the trimmed email on
 * success so callers never re-derive it.
 */
export function validateCredentials(
  email: string,
  password: string,
): CredentialsValidationResult {
  const emailResult = validateEmail(email);
  const passwordResult = validatePassword(password);
  if (!emailResult.valid || !passwordResult.valid) {
    return {
      valid: false,
      errors: {
        email: emailResult.error,
        password: passwordResult.error,
      },
    };
  }
  return { valid: true, email: email.trim() };
}
