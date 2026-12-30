"use client";

import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-center gap-4">
      {/* CHATBOT */}
      <div className="relative z-20">
        <Chatbot />
      </div>

      {/* WHATSAPP */}
      <div className="relative z-10">
        <WhatsAppButton />
      </div>
    </div>
  );
}
