'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ChatBubbleOvalLeftIcon,
  XMarkIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/solid';
import { useTranslations } from 'next-intl';

export default function Chatbot() {
  const t = useTranslations('Chatbot');

  const [open, setOpen] = useState(false);
  const [chatLog, setChatLog] = useState<{ user: string; bot: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentTyping, setCurrentTyping] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const SUGGESTIONS = t.raw('suggestions') as string[];

  useEffect(() => {
    if (!isTyping) return;

    const botMsg = chatLog[chatLog.length - 1]?.bot || '';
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

    setChatLog(prev => [...prev, { user: userMessage, bot: '...' }]);
    setInput('');
    setIsTyping(false);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage }),
      });

      const data = await res.json();
      const answer = data.answer || t('fallbackAnswer');

      setChatLog(prev =>
        prev.map((msg, i) =>
          i === prev.length - 1 ? { ...msg, bot: answer } : msg,
        ),
      );

      setCurrentTyping('');
      setIsTyping(true);
    } catch {
      setChatLog(prev =>
        prev.map((msg, i) =>
          i === prev.length - 1 ? { ...msg, bot: t('errorAnswer') } : msg,
        ),
      );
    }
  };

  const resetChat = () => {
    setChatLog([]);
    setCurrentTyping('');
    setIsTyping(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-3 rounded-full bg-primary text-white shadow-lg hover:bg-[#1d6184] transition cursor-pointer"
      >
        <ChatBubbleOvalLeftIcon className="w-6 h-6" />
      </button>

      {open && (
        <div className="absolute z-50 bottom-16 right-0 w-96 shadow-2xl bg-white border animate-fadeIn max-[400px]:scale-[0.9] max-[400px]:origin-bottom-right">
          <div className="flex items-center justify-between px-6 py-4 bg-primary text-white">
            <div className="flex items-center gap-3">
              {/* BOT */}
              <img
                src="/bot.png"
                alt="Assistant"
                className="w-21 h-21 rounded-full object-cover"
              />

              {/* TITLE */}
              <h3 className="font-semibold text-xl leading-tight text-center ">
                {t('title')}
              </h3>
            </div>

            <button onClick={() => setOpen(false)}>
              <XMarkIcon className="w-5 h-5 text-white/80 hover:text-white transition" />
            </button>
          </div>

          {/* BODY */}
          <div className="p-5 bg-white">
            {chatLog.length === 0 && (
              <div className="mb-4">
                <p className="text-gray-700 font-semibold text-base mb-3 text-start">
                  {t('welcome')}
                  <span className="text-sm block text-gray-500 mb-8 text-start">
                    {t('subtitle')}
                  </span>
                </p>

                <div className="flex flex-col gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(s)}
                      className="text-left px-3 py-2 rounded-lg text-sm bg-gray-50 hover:bg-gray-100 border shadow-sm transition cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <p className="mt-3 text-[10px] text-gray-500">
                  {t('disclaimer')}
                </p>
              </div>
            )}

            <div
              ref={scrollRef}
              className="flex flex-col gap-4 max-h-72 overflow-y-auto"
            >
              {chatLog.map((msg, i) => {
                const isLast = i === chatLog.length - 1;

                return (
                  <div key={i}>
                    <div className="text-sm text-gray-700 mb-1">
                      <strong>{t('you')}:</strong> {msg.user}
                    </div>

                    {isLast && msg.bot === '...' && (
                      <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg animate-pulse">
                        <strong>{t('assistant')}:</strong> {t('thinking')}
                      </div>
                    )}

                    {msg.bot !== '...' && (
                      <div className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg">
                        <strong>{t('assistant')}:</strong>{' '}
                        {isLast && isTyping ? currentTyping : msg.bot}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-2 mt-4">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={t('inputPlaceholder')}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                className="flex-1 border rounded-xl px-3 py-2 text-sm"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim()}
                className="bg-primary text-white px-4 py-2 rounded-xl disabled:opacity-40"
              >
                {t('send')}
              </button>
            </div>

            <button
              onClick={resetChat}
              className="mt-4 flex items-center gap-1 text-xs text-gray-600 hover:text-gray-800"
            >
              <ArrowPathIcon className="w-4 h-4" />
              {t('reset')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
