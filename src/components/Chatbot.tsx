
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiChatAlt2,
  HiX,
  HiPaperAirplane,
  HiRefresh,
  HiMinus,
} from "react-icons/hi";

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
};

const quickQuestions = [
  "What services do you offer?",
  "Tell me about your projects",
  "Where are you located?",
  "How can I contact you?",
];

const knowledgeBase = [
  {
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon"],
    answer:
      "Hello! 👋 Welcome to Hometech Studio. We're delighted to have you here. How can we help you bring your vision to life?",
  },
  {
    keywords: ["service", "services", "what do you do", "offer"],
    answer:
      "At Hometech Studio, we offer a range of professional services:\n\n🏠 Architectural design\n🏗️ Building and construction\n✨ Interior design\n📐 Project planning and management\n\nWe help transform ideas into beautiful, functional spaces.",
  },
  {
    keywords: ["architecture", "architect", "design a house", "house design"],
    answer:
      "Our architectural services focus on creating beautiful, functional and modern spaces. We work on residential and commercial architectural projects, from initial concepts to detailed designs.",
  },
  {
    keywords: ["construction", "building", "build", "contractor"],
    answer:
      "We provide construction solutions with a focus on quality workmanship, professional execution and attention to detail. Whether you're planning a residential or commercial development, we'd love to hear about it.",
  },
  {
    keywords: ["interior", "decoration", "interior design", "furniture"],
    answer:
      "Our interior design approach combines elegance, comfort and functionality. We help create sophisticated spaces through thoughtful layouts, material selection and beautiful finishes.",
  },
  {
    keywords: ["project", "projects", "portfolio", "work", "previous work"],
    answer:
      "We showcase our work in the Selected Projects section of this website. You'll find examples of residential, commercial, civil and interior projects. Scroll to the Projects section to explore them!",
  },
  {
    keywords: ["location", "located", "office", "address", "where"],
    answer:
      "Our office is located in Nairobi, Kenya, in the Westlands area (00100). You can find directions using the office location link in our Contact section.",
  },
  {
    keywords: ["contact", "reach", "phone", "call", "email", "number"],
    answer:
      "We'd love to hear from you!\n\n📍 Nairobi, Kenya - Westlands\n📧 mathukelvin7@gmail.com\n\nYou can also use the contact form on our website to send us an enquiry.",
  },
  {
    keywords: ["price", "cost", "pricing", "budget", "quote", "quotation"],
    answer:
      "Project costs depend on the size, complexity, materials and requirements of each project. Please contact our team with your project details so we can discuss your requirements and provide appropriate guidance.",
  },
  {
    keywords: ["consultation", "meeting", "appointment"],
    answer:
      "We'd be happy to discuss your project! Please reach out through our contact form or email us at mathukelvin7@gmail.com to arrange a discussion.",
  },
  {
    keywords: ["residential", "home", "house", "villa"],
    answer:
      "We work on residential spaces, focusing on modern architecture, beautiful interiors and practical living environments. Tell us about your dream home!",
  },
  {
    keywords: ["commercial", "office", "business"],
    answer:
      "We also work on commercial spaces, including professional environments designed around functionality, aesthetics and the needs of businesses.",
  },
  {
    keywords: ["thank", "thanks"],
    answer:
      "You're most welcome! 😊 Thank you for considering Hometech Studio. We're always happy to help.",
  },
  {
    keywords: ["bye", "goodbye", "see you"],
    answer:
      "Thank you for visiting Hometech Studio! We look forward to helping you bring your next project to life. Have a wonderful day! 👋",
  },
];

const getBotResponse = (input: string) => {
  const message = input.toLowerCase().trim();

  if (!message) {
    return "Please type a question so I can help you.";
  }

  const match = knowledgeBase.find((item) =>
    item.keywords.some((keyword) => {
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`\\b${escaped}\\b`, "i").test(message);
    })
  );

  if (match) return match.answer;

  return "Thanks for your question! I may not have that information available right now. 😊\n\nYou can ask me about our services, projects, location, pricing or how to contact our team.\n\nFor anything else, please reach out through our contact form or email mathukelvin7@gmail.com.";
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! 👋 Welcome to Hometech Studio. I'm your virtual assistant. How can I help you today?",
      sender: "bot",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(false);

useEffect(() => {
  mountedRef.current = true;

  return () => {
    mountedRef.current = false;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
}, []);

useEffect(() => {
  if (isOpen) {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }
}, [messages, isTyping, isOpen]);
  const sendMessage = (text: string) => {
    const trimmed = text.trim();

    if (!trimmed || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      text: trimmed,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const response = getBotResponse(trimmed);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: response,
          sender: "bot",
        },
      ]);

      setIsTyping(false);
    }, 900);
  };

  const resetChat = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    setIsTyping(false);
    setMessages([
      {
        id: Date.now(),
        text: "Hello again! 👋 Welcome to Hometech Studio. How can I help you?",
        sender: "bot",
      },
    ]);
  };

  return (
    <>
      {/* FLOATING CHAT BUTTON */}

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open chat assistant"
            className="relative z-20 flex h-16 w-16 items-center justify-center rounded-full bg-[#c78665] text-white shadow-2xl transition hover:bg-[#ad6f51]"
          >
            <HiChatAlt2 size={30} />
            <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* CHAT WINDOW */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-5 right-4 z-[999] flex h-[min(650px,calc(100dvh-40px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#f8f5f2] shadow-2xl sm:bottom-6 sm:right-6"
            role="dialog"
            aria-label="Hometech Studio chat assistant"
          >
            {/* HEADER */}

            <div className="flex items-center justify-between bg-[#221d1a] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c78665]">
                  <HiChatAlt2 size={23} />
                </div>

                <div>
                  <h3 className="font-semibold tracking-wide">
                    Hometech Assistant
                  </h3>
                  <p className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    Here to help
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  className="rounded-full p-2 transition hover:bg-white/10"
                >
                  <HiRefresh size={19} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded-full p-2 transition hover:bg-white/10"
                >
                  <HiX size={21} />
                </button>
              </div>
            </div>

            {/* MESSAGES */}

            <div
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
              aria-live="polite"
              aria-relevant="additions"
            >
              <div className="text-center text-[10px] uppercase tracking-[2px] text-gray-400">
                Hometech Studio · Virtual Assistant
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.sender === "user"
                        ? "rounded-br-sm bg-[#c78665] text-white"
                        : "rounded-bl-sm border border-black/5 bg-white text-[#302b27] shadow-sm"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-xl bg-white px-4 py-4 shadow-sm">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1,
                          delay: dot * 0.2,
                        }}
                        className="h-2 w-2 rounded-full bg-[#c78665]"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* QUICK QUESTIONS */}

            <div className="border-t border-black/5 bg-[#f8f5f2] px-4 py-3">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Quick questions
              </p>

              <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    disabled={isTyping}
                    onClick={() => sendMessage(question)}
                    className="shrink-0 rounded-full border border-[#c78665]/40 px-3 py-2 text-xs text-[#9a6a3a] transition hover:bg-[#c78665] hover:text-white disabled:opacity-40"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* INPUT */}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-black/5 bg-white px-4 py-4"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
                placeholder="Type your message..."
                aria-label="Your message"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#302b27] outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c78665] text-white transition hover:bg-[#ad6f51] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <HiPaperAirplane size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
