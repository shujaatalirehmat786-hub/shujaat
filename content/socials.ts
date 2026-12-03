import type { Social } from "./types";
import { profile } from "./profile";

/** `href: null` hides the link everywhere. */
export const socials: Social[] = [
  { id: "email", label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
  // CV: "linkedin.com/in/shujaat-ali-rehmat-2ab917327"
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/shujaat-ali-rehmat-2ab917327", handle: "in/shujaat-ali-rehmat" },
  // TODO: REPLACE: GitHub is not in the CV. Add the profile URL to show this link.
  { id: "github", label: "GitHub", href: null, handle: "github" },
  // TODO: REPLACE: WhatsApp needs a public number. The CV phone is private, so this stays hidden until the client confirms one.
  { id: "whatsapp", label: "WhatsApp", href: null, handle: "whatsapp" },
];
