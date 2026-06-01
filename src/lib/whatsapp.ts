import { siteConfig } from "@/lib/site";

export function getWhatsAppUrl(message?: string): string {
  const { phoneE164, defaultMessage } = siteConfig.organization.whatsapp;
  const text = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${phoneE164}?text=${text}`;
}

export const whatsappConfig = siteConfig.organization.whatsapp;
