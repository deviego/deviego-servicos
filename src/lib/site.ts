/**
 * WhatsApp do Diego.
 *
 * PLACEHOLDER: substitua `55XXXXXXXXXXX` pelo número real.
 * Formato: 55 + DDD + número, somente dígitos. Exemplo de formato: 5511999998888.
 *
 * A landing anterior deste repositório usava o número 5521983120628.
 * Troque o placeholder abaixo antes de publicar a página para prospecção.
 */
export const WHATSAPP_NUMBER = "55XXXXXXXXXXX";

export const WHATSAPP_MESSAGE =
  "Olá Diego, quero falar sobre automação e sistemas para minha empresa.";

export const GITHUB_URL = "https://github.com/deviego";

export const HLS_SRC =
  "https://motionsites.org/assets/prompt-video/investor-deck-881239de39/index.m3u8";

export function whatsappUrl(): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}
