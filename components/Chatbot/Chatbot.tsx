"use client";

import { useState, useEffect, useRef } from "react";
import {
  ChatBubbleOvalLeftIcon,
  XMarkIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [chatLog, setChatLog] = useState<{ user: string; bot: string }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentTyping, setCurrentTyping] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const SUGGESTIONS = [
    "Where can I download UnelmaBrowser and Unelma Code Translator?",
    "How do I get started with UnelmaMail?",
    "What services does Unelma offer?",
    "How do I migrate to Unelma Platforms?",
  ];

  useEffect(() => {
    if (!isTyping) return;

    const botMsg = chatLog[chatLog.length - 1]?.bot || "";
    let i = 0;

    const interval = setInterval(() => {
      setCurrentTyping(botMsg.slice(0, i));
      i++;

      if (i > botMsg.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [isTyping, chatLog]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatLog, currentTyping, isTyping]);

  const sendMessage = async (message?: string) => {
    const userMessage = message || input;
    if (!userMessage.trim()) return;

    setChatLog((prev) => [...prev, { user: userMessage, bot: "..." }]);
    setInput("");
    setIsTyping(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage }),
      });

      console.log("RES IS", res)

      const data = await res.json();
      const answer = data.answer || "I'm not sure about this yet.";

      setChatLog((prev) =>
        prev.map((msg, i) =>
          i === prev.length - 1 ? { ...msg, bot: answer } : msg
        )
      );

      setCurrentTyping("");
      setIsTyping(true);
    } catch (err) {
      console.error(err);
    }
  };

  const resetChat = () => {
    setChatLog([]);
    setCurrentTyping("");
    setIsTyping(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="
           fixed
        bottom-2 right-6
        p-3               
        rounded-full
        bg-primary
        text-white
        shadow-lg
        hover:bg-[#1d6184]  
        hover:scale-110  
        transition
        z-50
        cursor-pointer
        "
      >
        <ChatBubbleOvalLeftIcon className="w-6 h-6 drop-shadow" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 w-96 rounded-2xl p-5 shadow-2xl bg-white/90 backdrop-blur-xl border border-black/10 animate-fadeIn">

          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-xl text-gray-900">
              Unelma Platforms Assistant
            </h3>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-500 hover:text-gray-800 transition"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          {chatLog.length === 0 && (
            <div className="mb-4">
              <p className="text-gray-700 font-medium text-sm mb-3">
                Welcome to Unelma Platforms.
                <span className="block text-gray-500">
                  How can we assist you today?
                </span>
              </p>

              <div className="flex flex-col gap-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(s)}
                    className="text-left px-3 py-2 rounded-lg text-sm bg-gray-50 hover:bg-gray-100 border border-gray-200 shadow-sm text-gray-700 transition cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <p className="mt-3 text-[10px] text-gray-500">
                AI-generated answers may contain inaccuracies. Please verify when
                needed.
              </p>
            </div>
          )}

          <div
            ref={scrollRef}
            className="flex flex-col gap-4 max-h-72 overflow-y-auto pr-1"
          >
            {chatLog.map((msg, i) => {
              const isLast = i === chatLog.length - 1;

              return (
                <div key={i}>
                  <div className="text-sm text-gray-700 mb-1">
                    <strong>You:</strong> {msg.user}
                  </div>

                  {isLast && msg.bot === "..." && (
                    <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border shadow-sm animate-pulse">
                      <strong>Assistant:</strong> Thinking…
                    </div>
                  )}

                  {isLast && isTyping && (
                    <div className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg border shadow-sm">
                      <strong>Assistant:</strong> {currentTyping}
                      <span className="inline-block ml-1 w-1 h-4 bg-gray-500 animate-pulse"></span>
                    </div>
                  )}

                  {msg.bot !== "..." && (!isTyping || !isLast) && (
                    <div className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg border shadow-sm">
                      <strong>Assistant:</strong> {msg.bot}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 mt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border rounded-xl px-3 py-2 text-sm bg-white shadow-inner"
              placeholder="Type your question..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={() => sendMessage()}
              disabled={input.trim().length === 0}
              className="bg-primary-shade-20 text-white px-4 py-2 rounded-xl shadow hover:opacity-90 transition disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </div>

          <button
            onClick={resetChat}
            className="mt-4 flex items-center gap-1 text-xs text-gray-600 hover:text-gray-800 transition cursor-pointer"
          >
            <ArrowPathIcon className="w-4 h-4" />
            Reset chat
          </button>
        </div>
      )}
    </>
  );
}
