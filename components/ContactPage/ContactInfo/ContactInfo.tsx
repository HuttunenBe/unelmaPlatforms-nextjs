import Image from "next/image";
import { useTranslations } from "next-intl";

export default function ContactInfo() {
  const t = useTranslations("ContactInfo");

  const card =
    "p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col transition hover:shadow-md hover:border-gray-300 hover:bg-blue-50/40 bg-gray-50";

  return (
    <div className="grid gap-6 md:grid-cols-4 p-6 text-[#0E2839]">
      
      {/* EMAIL */}
      <section className={card}>
        <Image
          src="/icons/email.svg"
          alt="Mail icon"
          width={24}
          height={24}
          className="w-6 h-6"
        />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">
          {t("emailTitle")}
        </h2>
        <p className="text-sm text-gray-600">info@unelmaplatforms.com</p>
      </section>

      {/* PHONE */}
      <section className={card}>
        <Image
          src="/icons/phone.svg"
          alt="Phone icon"
          width={24}
          height={24}
          className="w-6 h-6"
        />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">
          {t("phoneTitle")}
        </h2>
        <ul className="text-sm text-gray-600">
          <li>+358(0)449889771 (EU)</li>
          <li>+1 (302) 703-7343 (US)</li>
          <li>+977 56-562130 (NP)</li>
        </ul>
      </section>

      {/* HOURS */}
      <section className={card}>
        <Image
          src="/icons/clock.svg"
          alt="Clock icon"
          width={24}
          height={24}
          className="w-6 h-6"
        />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">
          {t("hoursTitle")}
        </h2>
        <p className="text-sm text-gray-600">
          {t("hoursRange")}
          <br />
          {t("hoursTime")}
        </p>
      </section>

      {/* LOCATIONS */}
      <section className={card}>
        <Image
          src="/icons/location.svg"
          alt="Location icon"
          width={24}
          height={24}
          className="w-6 h-6"
        />
        <h2 className="font-bold text-lg mt-2 mb-2 text-gray-800">
          {t("locationsTitle")}
        </h2>
        <ul className="text-sm text-gray-600">
          <li>{t("location1")}</li>
          <li>{t("location2")}</li>
          <li>{t("location3")}</li>
          <li>{t("location4")}</li>
        </ul>
      </section>

    </div>
  );
}