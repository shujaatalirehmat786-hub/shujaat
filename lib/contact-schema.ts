import { z } from "zod";

/** Shared by the client form (React Hook Form) and the Server Action. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email").max(120),
  missionType: z.string().min(1, "Pick a mission type"),
  budget: z.string().min(1, "Pick a budget range"),
  timeline: z.string().min(1, "Pick a launch window"),
  message: z.string().trim().min(20, "A couple of sentences helps: at least 20 characters").max(4000),
  /** honeypot: must stay empty */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactResult = { ok: true } | { ok: false; error: string; fields?: Partial<Record<keyof ContactInput, string>> };
