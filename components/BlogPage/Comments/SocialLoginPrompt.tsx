"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function SocialLoginPrompt() {
  return (
    <div className="flex flex-col items-center text-center border border-gray-200 rounded-md p-6 bg-gray-50 mt-6">
      <p className="text-gray-700 mb-3">Log in with</p>
      <div className="flex gap-4">
        <button
          onClick={() => signIn("google")}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          <FcGoogle size={22} />
        </button>
        <button
          onClick={() => signIn("facebook")}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          <FaFacebook size={22} color="#4267B2" />
        </button>
      </div>
    </div>
  );
}

