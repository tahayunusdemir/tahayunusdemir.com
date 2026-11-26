import type { APIRoute } from "astro";
import { SITE } from "@/consts";
import { experience } from "@/data/cv";

// Telefon numarası bilerek yok (sitedeki kuralla aynı).
export const GET: APIRoute = () => {
  const job = experience[0];
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Demir;Taha Yunus;;;",
    `FN:${SITE.name}`,
    `ORG:${job.company}`,
    `TITLE:${job.position.en}`,
    `EMAIL;TYPE=INTERNET:${SITE.email}`,
    "ADR;TYPE=HOME:;;;Ankara;;;Türkiye",
    `URL:${SITE.url}`,
    "END:VCARD",
    "",
  ].join("\r\n");
  return new Response(card, { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
};
