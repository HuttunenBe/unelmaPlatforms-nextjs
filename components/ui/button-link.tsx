'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: 'default' | 'secondary' | 'outline' | 'clean';
  size?: 'default' | 'sm' | 'lg';
}

export function ButtonLink({
  href,
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonLinkProps) {
  const variants = {
    default: 'bg-primary text-white hover:bg-[#265f7c]',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-100',
    clean: '',
  };

  const sizes = {
    default: 'px-5 py-2 text-base',
    sm: 'px-3 py-1 text-sm',
    lg: 'px-7 py-3 text-lg',
  };

  return (
    <Link
      href={href}
      className={cn(
        'rounded-lg transition font-medium inline-flex items-center justify-center',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
