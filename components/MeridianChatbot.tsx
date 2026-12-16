"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

const QUICK_PROMPTS = [
  "What divisions do you offer?",
  "Build a Shopify or custom store",
  "Digital marketing services",
  "USA immigration documentation",
];

export default function MeridianChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hello! I'm the Meraki intl corp Group assistant. How can I help you with our divisions today?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", text: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: data.reply || data.error || "Something went wrong.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Network error. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      {open ? (
        <div className="w-[340px] sm:w-[390px] bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#0F172A] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#dd1c3f]">
                MERAKI INTL CORP GROUP AI
              </p>
              <p className="text-sm font-bold">Practice &amp; Service Assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-slate-300 hover:text-white text-sm font-bold px-2 py-1 rounded transition cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`text-xs sm:text-sm rounded-2xl px-3.5 py-2.5 max-w-[85%] leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "ml-auto bg-[#dd1c3f] text-white rounded-br-xs"
                    : "bg-white border border-gray-200 text-[#0F172A] rounded-bl-xs shadow-2xs"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bg-white border border-gray-200 text-gray-500 text-xs rounded-2xl px-3.5 py-2 w-fit">
                Typing...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-white border-t border-gray-100 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="text-[11px] font-medium bg-[#F8FAFC] hover:bg-blue-50 text-gray-700 hover:text-[#1D63DC] border border-gray-200 rounded-full px-2.5 py-1 transition cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Footer Link + Input */}
          <div className="bg-white border-t border-gray-200 p-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about any service..."
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#1D63DC]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-[#dd1c3f] hover:bg-blue-700 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer"
              >
                Send
              </button>
            </form>
            <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400 px-0.5">
              <span>Powered by Gemini AI</span>
              <Link
                href="/consultation"
                onClick={() => setOpen(false)}
                className="text-[#063e63] font-semibold hover:underline"
              >
                Book Consultation →
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 bg-[#063e63] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-full shadow-lg transition cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-300" />
          <span>Ask Meraki AI</span>
        </button>
      )}
    </div>
  );
}