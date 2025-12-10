import { getServerSession } from "next-auth/next";
import SignUpForm from "@/components/Auth/SignUpForm/SignUpForm";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return (

    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 py-20 px-4">
      <SignUpForm />
    </div>
);
}

{/* <p className="text-center text-gray-200 mb-8 sm:mb-10 text-sm sm:text-base">
  Join Unelma Platforms and unlock new possibilities.
</p> */}