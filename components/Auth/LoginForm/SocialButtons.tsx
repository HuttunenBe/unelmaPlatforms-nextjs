'use client';

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub } from "react-icons/fa";
import LoadingSpinner from "@/components/Common/LoadingSpinner/LoadingSpinner";

interface SocialButtonsProps {
  callbackUrl?: string;
}

export default function SocialButtons({ callbackUrl = "/" }: SocialButtonsProps) {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const handleSignIn = async (provider: string) => {
    setLoadingProvider(provider);
    try {
      await signIn(provider, { callbackUrl });
    } finally {
      setTimeout(() => setLoadingProvider(null), 3000);
    }
  };

  const buttonBase =
    "p-3 rounded-full cursor-pointer bg-white shadow-md hover:shadow-lg border border-white-shade-30 transition flex items-center justify-center w-12 h-12";

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <p className="text-sm text-primary-shade-70">Or continue with</p>

      <div className="flex gap-4">
        <button
          onClick={() => handleSignIn("google")}
          disabled={loadingProvider !== null}
          className={buttonBase}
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
          className={buttonBase}
        >
          {loadingProvider === "facebook" ? (
            <LoadingSpinner size="small" />
          ) : (
            <FaFacebook size={22} className="text-[#4267B2]" />
          )}
        </button>

        <button
          onClick={() => handleSignIn("github")}
          disabled={loadingProvider !== null}
          className={buttonBase}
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
