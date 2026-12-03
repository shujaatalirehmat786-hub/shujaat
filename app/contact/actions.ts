"use server";
import { headers } from "next/headers";
import { Resend } from "resend";
import { contactSchema, type ContactResult } from "@/lib/contact-schema";

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Mission briefing → validated with Zod → delivered with Resend. */
export async function sendBriefing(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message;
    return { ok: false, error: "Some fields need attention.", fields };
  }
  const data = parsed.data;
  if (data.company) return { ok: true }; // bot: pretend success

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) return { ok: false, error: "Too many transmissions. Please try again in a few minutes." };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY / CONTACT_EMAIL not set. Briefing received (dev only):", { ...data, message: data.message.slice(0, 80) });
      return { ok: true };
    }
    return { ok: false, error: "Transmission failed: the form isn't connected yet." };
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Altitude Mission Control <onboarding@resend.dev>",
      to: [to],
      replyTo: data.email,
      subject: `New mission briefing: ${data.missionType} · ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nMission: ${data.missionType}\nBudget: ${data.budget}\nTimeline: ${data.timeline}\n\n${data.message}`,
      html: `<h2>New mission briefing</h2><table cellpadding="6">${(
        [
          ["Name", data.name],
          ["Email", data.email],
          ["Mission", data.missionType],
          ["Budget", data.budget],
          ["Timeline", data.timeline],
        ] as const
      )
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`)
        .join("")}</table><p style="white-space:pre-wrap">${esc(data.message)}</p>`,
    });
    if (error) return { ok: false, error: "Transmission failed." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Transmission failed." };
  }
}
