import LoginForm from "@/components/LoginPage/LoginForm/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-[#0e2839] mb-4 sm:mb-6">
        Welcome Back
      </h1>

      <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
        Log in to your account and continue your journey with Unelma.
      </p>

      <LoginForm />
    </div>
  );
}
