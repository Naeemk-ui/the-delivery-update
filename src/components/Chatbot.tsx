"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";


type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const helpLinks = [
  "https://shop.thedelivery.co.za/",
  "https://thedelivery.co.za/vendor/apply",
  "https://thedelivery.co.za/deliveryman/apply",
  "https://app.thedelivery.co.za/contact-us",
  "hello@thedelivery.co.za",
];

function replyWithLinks(text: string) {
  return text.split(/(https?:\/\/[^\s)\]]+|hello@thedelivery\.co\.za)/g).map((part, index) => {
    const link = part.replace(/[.,;!?]+$/, "");
    const target = link === "https://shop.thedelivery.co.za" ? link + "/" : link;
    if (!helpLinks.includes(target)) return part;
    return <span key={index}><a className="font-semibold underline underline-offset-2" href={target.startsWith("https:") ? target : "mailto:" + target}>{link}</a>{part.slice(link.length)}</span>;
  });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedInput = input.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedInput,
    };
    const assistantMessageId = crypto.randomUUID();
    const conversation = [...messages, userMessage];

    setError(null);
    setMessages([
      ...conversation,
      {
        id: assistantMessageId,
        role: "assistant",
        content: "",
      },
    ]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: conversation.slice(-9).map(({role, content}) => ({role, content: content.slice(0,1500)})) }),
      });

      if (!response.ok) throw new Error("Help chat is temporarily unavailable.");

      if (!response.body) {
        throw new Error("The chat response did not include a stream.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) {
          break;
        }

        assistantText += decoder.decode(value, { stream: true });

        setMessages((currentMessages) =>
          currentMessages.map((message) =>
            message.id === assistantMessageId
              ? { ...message, content: assistantText }
              : message
          )
        );
      }

      assistantText += decoder.decode();
      if (!assistantText.trim()) throw new Error("No reply received.");

      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === assistantMessageId
            ? { ...message, content: assistantText }
            : message
        )
      );
    } catch {
      setError("Chat is temporarily unavailable. You can use the help centre below.");
      setMessages(current => current.filter(item => item.id !== assistantMessageId));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={isOpen ? "fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5" : "flex justify-end bg-[#faf8f2] px-5 pb-5 sm:fixed sm:right-5 sm:bottom-5 sm:z-40 sm:bg-transparent sm:p-0"}>

        {isOpen && (
          <section id="delivery-assistant" role="region" aria-label="Delivery assistant"
            className="absolute bottom-16 right-0 flex h-[min(28rem,calc(100dvh-6rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl sm:w-96"
          >
            <div className="z-10 flex items-center justify-between bg-secondary p-4 text-white shadow-md">
              <div>
                <h3 className="font-bold">The Delivery Support</h3>
                <p className="text-xs text-white/90">Shopping and account help</p>
              </div>
              <button
                aria-label="Close assistant"
                onClick={() => setIsOpen(false)}
                className="text-white/80 transition-colors hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-gray-50 p-4">
              <div className="w-max max-w-[85%] rounded-2xl rounded-tl-sm border border-gray-100 bg-white p-3 text-sm text-gray-800 shadow-sm">
                Ask about shops, registration or orders. OpenAI helps answer your question. Please keep payment, ID and login details out of chat.
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[85%] rounded-2xl p-3 text-sm whitespace-pre-wrap break-words shadow-sm ${
                    message.role === "user"
                      ? "self-end rounded-tr-sm bg-secondary text-white"
                      : "self-start rounded-tl-sm border border-gray-100 bg-white text-gray-800"
                  }`}
                >
                  {message.content ? (message.role === "assistant" ? replyWithLinks(message.content) : message.content) : (
                    <span className="flex items-center gap-2 text-gray-500">
                      <Loader2 size={14} className="animate-spin" />
                      Thinking...
                    </span>
                  )}
                </div>
              ))}

              {error && (
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-red-100 bg-red-50 p-3 text-sm text-red-700 shadow-sm">
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <a href="/contact-us" className="border-t px-4 py-2 text-sm font-semibold underline underline-offset-2">Order and account help</a>
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 border-t border-gray-100 bg-white p-3"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                aria-label="Your question" maxLength={1500}
                placeholder="Ask a question"
                className="min-w-0 flex-1 rounded-xl bg-gray-100 px-4 py-2 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20"
                disabled={isLoading}
              />
              <button
                aria-label="Send question" type="submit"
                disabled={isLoading || !input.trim()}
                className="rounded-xl bg-secondary p-2 text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>
          </section>
        )}


      <button
        aria-label={isOpen ? "Close help chat" : "Open help chat"} aria-expanded={isOpen} aria-controls="delivery-assistant"
        onClick={() => setIsOpen(!isOpen)}
        className="flex min-h-12 items-center justify-center gap-2 rounded-full px-4 sm:size-14 sm:p-0 bg-secondary text-white shadow-xl transition-transform hover:scale-110 hover:shadow-primary/40"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}{!isOpen && <span className="font-semibold sm:hidden">Ask for help</span>}
      </button>
    </div>
  );
}
