import { profile } from "@/data/portfolio";
export const MESSAGE_LIMIT = 2000;
export type ContactFields = { name: string; email: string; message: string };
export function validateContact(fields: ContactFields): string | null {
  if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim())
    return "Please complete your name, email and message.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    return "Please enter a valid email address.";
  if (fields.message.length > MESSAGE_LIMIT)
    return `Your message must be ${MESSAGE_LIMIT} characters or fewer.`;
  return null;
}
export function createContactDraft(fields: ContactFields) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${fields.name.trim()}`)}&body=${encodeURIComponent(`Hi Latika,\n\n${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`)}`;
}
