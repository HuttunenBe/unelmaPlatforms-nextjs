"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub } from "react-icons/fa"; // 💙 new
import LoadingSpinner from "@/components/Common/LoadingSpinner/LoadingSpinner";

export default function SocialLoginPrompt() {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const handleSignIn = async (provider: string) => {
    setLoadingProvider(provider);
    try {
      await signIn(provider);
    } finally {
      setTimeout(() => setLoadingProvider(null), 3000);
    }
  };

  return (
    <div className="flex flex-col items-center text-center border border-gray-200 rounded-md p-6 bg-gray-50 mt-6">
      <p className="text-gray-700 mb-3">Log in with</p>
      <div className="flex gap-4">
        <button
          onClick={() => handleSignIn("google")}
          disabled={loadingProvider !== null}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-60 flex items-center justify-center w-10 h-10"
        >
          {loadingProvider === "google" ? (
            <LoadingSpinner size="small" />
          ) : (
            <FcGoogle size={22} />
          )}
        </button>

        <button
          onClick={() => handleSignIn("facebook")}
          disabled={loadingProvider !== null}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-60 flex items-center justify-center w-10 h-10"
        >
          {loadingProvider === "facebook" ? (
            <LoadingSpinner size="small" />
          ) : (
            <FaFacebook size={22} color="#4267B2" />
          )}
        </button>

        <button
          onClick={() => handleSignIn("github")}
          disabled={loadingProvider !== null}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-60 flex items-center justify-center w-10 h-10"
        >
          {loadingProvider === "github" ? (
            <LoadingSpinner size="small" />
          ) : (
            <FaGithub size={22} />
          )}
        </button>
      </div>
    </div>
  );
}

