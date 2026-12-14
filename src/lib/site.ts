import { z } from "astro/zod";
import raw from "../content/site.json";

// Editors change site.json (later through a CMS). Validation makes a bad edit
// fail the build instead of publishing a broken or unsafe page.
const httpsUrl = z.url({ protocol: /^https$/, error: "Only https:// links are allowed" });

const optionalLink = z.union([z.literal(""), httpsUrl]);
const localImage = z.string().regex(/^$|^\/media\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:webp|jpe?g|png)$/i, "Use a local image under /media/");
const localVideo = z.string().regex(/^$|^\/media\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:mp4|webm)$/i, "Use a local video under /media/");
const localCaptions = z.string().regex(/^$|^\/media\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.vtt$/i, "Use a local WebVTT caption file under /media/");
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM");
const optionalTime = z.union([z.literal(""), time]);
const optionalDate = z.union([z.literal(""), z.iso.date()]);
const text = z.string().min(1);
const textItems = z.array(z.object({ title: text, text: text }));

const siteSchema = z.object({
  name: text,
  tagline: text,
  motto: text,
  mainQuestion: text,
  metaTitle: text,
  metaDescription: text,
  summary: text,
  nextMeeting: z.object({
    date: optionalDate,
    startTime: optionalTime,
    endTime: optionalTime,
    venueName: z.string(),
    address: z.string(),
    city: text,
    registrationUrl: optionalLink,
    privacyNoticeUrl: z.union([z.literal(""), z.literal("/privacy"), httpsUrl]),
  }),
  contacts: z.object({
    telegramUrl: optionalLink,
    phone: z.string().regex(/^$|^\+?[0-9 ()-]{7,20}$/, "Use a phone number with country code"),
  }),
  about: z.object({ eyebrow: text, title: text, text: text }),
  audiences: textItems,
  methodology: z.array(z.object({ number: text, title: text, text: text })).length(4),
  videoShowcase: z.object({
    title: text,
    description: text,
    emptyStatus: text,
    permissionNote: text,
    slots: z.array(z.object({
      title: text,
      person: z.string(),
      role: z.string(),
      src: localVideo,
      poster: localImage,
      photo: localImage.optional(),
      captions: localCaptions,
      caption: z.string(),
    }).refine((slot) => !slot.src || Boolean(slot.captions), "Published team videos need captions")).length(2),
  }),
  testimonials: z.array(z.object({ quote: text, name: text, role: text })),
  heroFacts: textItems,
  sections: z.object({
    audience: z.object({ label: text, title: text, description: text }),
    methodology: z.object({ label: text, title: text, description: text, location: text }),
    benefits: z.object({ label: text, title: text, description: text }),
    values: z.object({ label: text, title: text, description: text }),
    testimonials: z.object({ label: text, title: text, description: text }),
    gallery: z.object({ label: text, emptyTitle: text, emptyDescription: text }),
    faq: z.object({ label: text, title: text, contactPrompt: text, emptyContactPrompt: text }),
    meeting: z.object({ label: text, description: text, applicationPrompt: text, heroApplyLabel: text, applyLabel: text, pendingLabel: text, privacyLinkLabel: text }),
  }),
  benefits: z.array(text),
  values: textItems,
  disclaimer: text,
  faq: z.array(z.object({ question: text, answer: text })),
  gallery: z.object({
    title: text,
    description: text,
    images: z.array(z.object({ src: localImage.refine((value) => value !== "", "Image path is required"), alt: text, caption: z.string() })),
  }),
});

export const site = siteSchema.parse(raw);

const TIME_ZONE = "Europe/Minsk";

export function formatMeetingDate(isoDate: string): { day: string; weekday: string } {
  // Noon avoids the date shifting across midnight in any time zone.
  const date = new Date(`${isoDate}T12:00:00`);
  const day = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: TIME_ZONE }).format(date);
  const weekday = new Intl.DateTimeFormat("ru-RU", { weekday: "long", timeZone: TIME_ZONE }).format(date);
  return { day, weekday };
}

export function hasAnnouncedMeeting(): boolean {
  const meeting = site.nextMeeting;
  return Boolean(meeting.date && meeting.startTime && meeting.endTime && meeting.venueName && meeting.address && meeting.registrationUrl);
}

export function hasApplicationFlow(): boolean {
  return Boolean(site.nextMeeting.registrationUrl && site.nextMeeting.privacyNoticeUrl);
}
