/**
 * WhatsApp oficial do Diego: 5521983120628 — (21) 98312-0628.
 * Formato: 55 + DDD + número, somente dígitos.
 */
export const WHATSAPP_NUMBER = "5521983120628";

export const WHATSAPP_MESSAGE =
  "Olá Diego, quero falar sobre automação e sistemas para minha empresa.";

export const GITHUB_URL = "https://github.com/deviego";

export const HLS_SRC =
  "https://motionsites.org/assets/prompt-video/investor-deck-881239de39/index.m3u8";

export function whatsappUrl(): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}
