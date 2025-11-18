// components/home/WorkflowSection.tsx
import Image from 'next/image';
export default function WorkflowSection() {
  return (
    <section className="w-full bg-gray-800 flex flex-col items-center text-white">
      <Image
        src="/path/path.jpg"
        alt="Path"
        width={1920}
        height={430}
        className="w-full h-full object-cover"
      />
    </section>
  );
}
