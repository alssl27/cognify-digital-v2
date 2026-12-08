import { MessageCircle } from "lucide-react";

export function WhatsAppChat() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!number) return null;
  const message = encodeURIComponent("Hi Cognify Digital, I’d like to discuss a digital project.");

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-300/25 bg-[#17131f]/95 px-4 text-sm font-semibold text-white shadow-[0_15px_50px_rgba(0,0,0,.45)] backdrop-blur-xl transition hover:border-violet-300/60 hover:bg-[#211b2c] sm:right-6 sm:bottom-6"
      aria-label="Chat with Cognify Digital on WhatsApp in a new tab"
    >
      <MessageCircle className="size-5 text-violet-300" aria-hidden="true" />
      <span>Chat now</span>
    </a>
  );
}
