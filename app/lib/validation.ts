/** Input rules shared by the forms and the API routes that receive them. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 10;

export type ContactFields = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Returns one message per invalid field, or an empty object when everything is valid. */
export function validateContact({ name, email, message }: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  if (!name.trim()) errors.name = 'Please enter your name.';
  else if (name.trim().length < MIN_NAME_LENGTH) errors.name = `Please enter at least ${MIN_NAME_LENGTH} characters.`;

  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email, like you@company.com.';

  if (!message.trim()) errors.message = 'Please describe your project.';
  else if (message.trim().length < MIN_MESSAGE_LENGTH) errors.message = `Please enter at least ${MIN_MESSAGE_LENGTH} characters.`;

  return errors;
}
