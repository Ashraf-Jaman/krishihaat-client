"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

type AssistantSource = "gemini" | "fallback";

type Message = {
  id: string;
  sender: "user" | "ai";
  text: string;
  source?: AssistantSource;
};

const QUICK_PROMPTS = [
  "এই মাসে ১০ কেজি ভালো আম কোন ব্যাচ থেকে নিতে পারব?",
  "এখন কোন কোন জেলার হারভেস্ট ব্যাচ খোলা আছে?",
  "৫০০ টাকার মধ্যে চাল বা মধুর ব্যাচ আছে?",
  "হিমসাগর আম ঘরে এনে কীভাবে সংরক্ষণ করব?",
  "প্রি-অর্ডার ও পেমেন্ট কীভাবে করব?",
];

export default function AiAssistantPage() {
  const { data: session } = useSession();
  const user = session?.user as { role?: string; name?: string } | undefined;
  const isBuyer = user?.role === "user";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "আসসালামু আলাইকুম! আমি কৃষিহাট হারভেস্ট অ্যাসিস্ট্যান্ট। বাংলা বা ইংরেজিতে জিজ্ঞেস করুন — খোলা ব্যাচ, দাম, জেলা, সর্বনিম্ন অর্ডার পরিমাণ বা সংরক্ষণ নিয়ে।",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [assistantSource, setAssistantSource] =
    useState<AssistantSource | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messageSeq = useRef(0);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  async function sendQuestion(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    if (!user) {
      toast.error(
        "হারভেস্ট অ্যাসিস্ট্যান্ট ব্যবহার করতে অনুগ্রহ করে বায়ার হিসেবে লগইন করুন।"
      );
      return;
    }
    if (!isBuyer) {
      toast.error("হারভেস্ট অ্যাসিস্ট্যান্ট শুধু বায়ার অ্যাকাউন্টের জন্য।");
      return;
    }

    messageSeq.current += 1;
    const userMsg: Message = {
      id: `u-${messageSeq.current}`,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await apiFetch<{
        answer: string;
        source?: AssistantSource;
      }>("/api/ai/assistant", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ question: trimmed }),
      });

      setAssistantSource(res.source ?? null);
      messageSeq.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${messageSeq.current}`,
          sender: "ai",
          text: res.answer,
          source: res.source,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "অ্যাসিস্ট্যান্ট এখন ব্যস্ত আছে, একটু পরে আবার চেষ্টা করুন।";
      toast.error(msg);
      messageSeq.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${messageSeq.current}`,
          sender: "ai",
          text: `দুঃখিত, উত্তর দিতে সমস্যা হচ্ছে: ${msg}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#dce8dd] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6efe7] bg-[#f6faf7] px-6 py-5 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1f5c2c] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#14251b]">
                কৃষিহাট AI হারভেস্ট অ্যাসিস্ট্যান্ট
              </h1>
              <p className="text-xs font-medium text-[#54705c]">
                {assistantSource === "gemini"
                  ? "Google Gemini · লাইভ খোলা ব্যাচের ডেটা"
                  : assistantSource === "fallback"
                    ? "লোকাল হারভেস্ট গাইড · লাইভ খোলা ব্যাচের ডেটা"
                    : "সবসময় বাংলায় উত্তর দেবে · লাইভ খোলা ব্যাচের ডেটা"}
              </p>
            </div>
          </div>

          {!user ? (
            <Link
              href="/login?callbackUrl=/ai-assistant"
              className="rounded-full bg-[#1f5c2c] px-4 py-2 text-xs font-bold text-white hover:bg-[#174822]"
            >
              বায়ার হিসেবে লগইন
            </Link>
          ) : !isBuyer ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              বায়ার অ্যাকাউন্ট প্রয়োজন
            </span>
          ) : null}
        </div>

        {/* Quick prompts */}
        <div className="flex flex-wrap gap-2 border-b border-[#edf3ee] px-6 py-3">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => sendQuestion(q)}
              className="rounded-full border border-[#d4e3d6] bg-[#f9fcf9] px-3 py-1.5 text-xs font-semibold text-[#1f5c2c] transition hover:bg-[#eaf5ec] disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div
          ref={messagesContainerRef}
          className="max-h-[460px] min-h-[300px] space-y-4 overflow-y-auto p-6"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${
                m.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  m.sender === "user"
                    ? "bg-[#1f5c2c] text-white"
                    : "bg-[#e6f4ea] text-[#1f5c2c]"
                }`}
              >
                {m.sender === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>
              <div
                className={`max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-[#1f5c2c] text-white"
                    : "border border-[#e3eee5] bg-[#f8fbf8] text-[#14251b]"
                }`}
              >
                {m.text}
                {m.sender === "ai" && m.source ? (
                  <span className="mt-2 block text-[10px] font-bold uppercase tracking-wide text-[#6b8272]">
                    {m.source === "gemini" ? "Gemini" : "লোকাল গাইড"}
                  </span>
                ) : null}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-sm text-[#4f6456]">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6f4ea] text-[#1f5c2c]">
                <Bot className="h-4 w-4 animate-pulse" />
              </div>
              <span className="animate-pulse font-medium">
                লাইভ ব্যাচ দেখে উত্তর তৈরি হচ্ছে...
              </span>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="flex items-center gap-2 border-t border-[#e6efe7] p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="আম, চাল, দাম বা সংরক্ষণ নিয়ে বাংলা/English-এ প্রশ্ন করুন..."
            className="h-11 flex-1 rounded-full border border-[#d6e4d8] bg-[#f9fcf9] px-4 text-sm text-[#14251b] outline-none focus:border-[#2f7b40] focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f5c2c] px-5 text-sm font-bold text-white transition hover:bg-[#174822] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            পাঠান
          </button>
        </form>
      </div>
    </div>
  );
}
