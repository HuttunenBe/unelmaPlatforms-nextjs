import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import { authOptions } from '@/auth';
import LoginForm from '@/components/Auth/LoginForm/LoginForm';

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect('/');
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-primary-shade-70 py-20 px-4">
      <LoginForm />
    </div>
  );
}
