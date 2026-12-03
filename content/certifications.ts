import type { Certification } from "./types";

/**
 * The CV lists NO certifications. These are placeholder slots shown as "Pending clearance" on the site.
 * TODO: REPLACE with real certifications (name, issuer, date, credential URL), or set to [] to hide the row.
 * Placeholders are excluded from JSON-LD `hasCredential`.
 */
export const certifications: Certification[] = [
  { id: "cert-1", name: "Cloud / hosting certification", issuer: "TODO", issued: "TODO", placeholder: true },
  { id: "cert-2", name: "Google Analytics certification", issuer: "TODO", issued: "TODO", placeholder: true },
  { id: "cert-3", name: "Meta / digital marketing certification", issuer: "TODO", issued: "TODO", placeholder: true },
];
