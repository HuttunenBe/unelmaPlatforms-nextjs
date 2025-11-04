"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function SocialLoginPrompt() {
  return (
    <div >
      <p>
        Log in with
      </p>
      <div >
        <button
          onClick={() => signIn("google")}
        >
          <FcGoogle size={20} />
        </button>
        <button
          onClick={() => signIn("facebook")}
        >
          <FaFacebook size={20} color="#4267B2" />
        </button>
      </div>
    </div>
  );
}
