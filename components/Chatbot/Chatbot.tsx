"use client";

import { useState } from "react";
import { ChatBubbleOvalLeftIcon } from "@heroicons/react/24/solid";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleUnelmaClick = () => {
    setMessage("Unelma is a SaaS platform that offers digital tools, apps, and services for businesses and creators. 💙");
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 p-3 bg-primary-shade-20 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all cursor-pointer"
      >
        <ChatBubbleOvalLeftIcon className="w-6 h-6" />
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 w-72 bg-white shadow-xl rounded-xl p-4 border">
          <h3 className="font-semibold text-lg mb-2">🤖💙</h3>

          <button
            onClick={handleUnelmaClick}
            className="w-full py-2 px-3 bg-primary-shade-20 text-white rounded-lg text-sm mb-3 hover:bg-primary-200 transition-all cursor-pointer"
          >
            What is Unelma?
          </button>

          {message && (
            <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-800 border">
              {message}
            </div>
          )}
        </div>
      )}
    </>
  );
}
