import { getServerSession } from "next-auth/next";
import LoginForm from "@/components/Auth/LoginForm/LoginForm";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return <LoginForm />;
}