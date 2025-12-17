import { useTranslations } from 'next-intl';
import { MapPinIcon, PhoneIcon } from '@heroicons/react/24/solid';

import type { LocationConfig } from '@/components/ContactPage/locations';

type Props = {
  title: string;
  description: string;
  location: LocationConfig;
};

export default function ContactInfo({ title, description, location }: Props) {
  const t = useTranslations('ContactInfo');

  const iconBox =
    'w-10 h-10 rounded-xl bg-primary flex items-center justify-center';
  const icon = 'w-5 h-5 text-white';
  const sectionTitle = 'mt-4 font-semibold text-gray-800';
  const text = 'text-base text-gray-600 leading-[1.8]';

  return (
    <section className="w-full bg-white text-[#0E2839]">
      <div className="w-full px-6 md:px-20 py-16">
        <div className="md:border-0 border-l-4 border-primary/30 pl-6 md:pl-0">
          <div className="grid gap-10 md:[grid-template-columns:2.2fr_0.9fr_0.9fr] md:gap-16 items-start">
            {/* HEADER */}
            <div>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900">
                {title}
              </h2>

              {/* DESCRIPTION */}
              <p className={`mt-4 max-w-[68ch] text-md ${text}`}>
                {description}
              </p>
            </div>

            {/* ADDRESS */}
            <div>
              <div className={iconBox}>
                <MapPinIcon className={icon} />
              </div>

              <h3 className={sectionTitle}>Our Address</h3>

              <div className="mt-1 text-base text-gray-600 leading-[1.7]">
                <div>{location.address.line1}</div>
                <div>{location.address.line2}</div>
              </div>
            </div>

            {/* NUMBER */}
            <div>
              <div className={iconBox}>
                <PhoneIcon className={icon} />
              </div>

              <h3 className={sectionTitle}>Our Contact Info</h3>

              <div className={`mt-2 ${text}`}>
                {location.phones.map(phone => (
                  <div key={phone}>{phone}</div>
                ))}
              </div>

              <div className={`${text}`}>info@unelmaplatforms.com</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
