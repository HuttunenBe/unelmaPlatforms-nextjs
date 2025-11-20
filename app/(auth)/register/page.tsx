import SignUpForm from "@/components/LoginPage/SignUpForm/SignUpForm";

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-[#0e2839] mb-4 sm:mb-6">
        Create Your Account
      </h1>

      <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
        Join Unelma Platforms and unlock new possibilities.
      </p>

      <SignUpForm />
    </div>
  );
}
