/**
 * Public site configuration.
 * Legal name, street address, map coordinates, GSTIN and profile URLs stay
 * blank until the owner confirms them. Do not invent values.
 * No individual is named on the public site: credentials are presented as the team's.
 * TODO(confirm): final brand lockup, legal name, domain, WhatsApp, email,
 * booking link, profile URLs, GSTIN, fee anchors.
 */
export const site = {
  brandName: "JK Advisory",
  legalName: "",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  team: "The JK Advisory team",
  teamShort: "JK Advisory team",
  title: "Agri-Biologicals & Crop Protection Specialists",
  city: "Coimbatore",
  state: "Tamil Nadu",
  country: "IN",
  address: "",
  geo: {
    lat: "",
    lng: "",
  },
  serviceArea: [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Andhra Pradesh",
    "Telangana",
    "Maharashtra",
    "Gujarat",
    "India",
  ],
  whatsappE164: process.env.NEXT_PUBLIC_WHATSAPP_E164 ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  mapEmbedUrl: process.env.NEXT_PUBLIC_MAP_EMBED_URL ?? "",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  // Profile URLs: blank renders a placeholder icon in the footer (components/profile-links.tsx).
  linkedin: "",
  orcid: "",
  googleScholar: "",
  researchGate: "",
  gstin: "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  lastReviewedRegulatory: "27 Oct 2026",
  heroVariant: "v1" as const,
  tagline: "Every batch carries a farmer’s season.",
  promise:
    "From strain to shelf — we are an experienced agri-biologicals team helping bio-input companies scale production, clear regulation, and commercialise faster.",
};

export const contentDate = "2026-10-27";

export function absoluteUrl(path: string) {
  const base = site.domain.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
