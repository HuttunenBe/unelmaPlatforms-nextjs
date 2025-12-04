import { getServerSession } from "next-auth/next";
import SignUpForm from "@/components/Auth/SignUpForm/SignUpForm";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return <SignUpForm />;
}