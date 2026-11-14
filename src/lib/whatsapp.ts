import { siteConfig } from "@/config/site";

/**
 * Returns a wa.me URL with the academy's default greeting pre-filled.
 * Use this everywhere a WhatsApp link is needed so the number and
 * message stay in one place.
 */
export function getWhatsAppUrl(message?: string): string {
  const text = message ?? siteConfig.contact.whatsapp.defaultMessage;
  return `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(text)}`;
}
