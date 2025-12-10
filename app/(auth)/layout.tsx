export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-primary-shade-70 flex items-center justify-center px-4 py-8 sm:py-10">
      {children}
    </div>
  );
}
