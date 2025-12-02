import { getColorClass, getInitials } from '@/lib/utils';

export default function Avatar({ name }: { name: string }) {
  const initials = getInitials(name);
  const colorClass = getColorClass(name);

  return (
    <div
      className={`
        w-10 h-10 rounded-full 
        flex items-center justify-center
        font-semibold text-white
        shadow-md
        ${colorClass}
      `}
    >
      {initials}
    </div>
  );
}
