import Image from 'next/image';

type SocialMediaLinksProps = {
  style?: React.CSSProperties; // allows inline styles
};

export default function SocialmediaLinks({ style }: SocialMediaLinksProps) {
  return (
    <div className="flex gap-4 mt-4">
      <a
        href="https://www.facebook.com/unelmaplatforms"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image src="/icons/facebook.png" alt="Facebook" style={style} width={40} height={40} />
        {/* link 1 */}
      </a>

      <a
        href="https://x.com/unelmaplatforms"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image src="/icons/twitter.png" alt="Twitter" style={style} width={40} height={40} />
        {/* link 2 */}
      </a>

      <a
        href="https://www.linkedin.com/company/unelma-platforms"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image src="/icons/linkedin.png" alt="LinkedIn" style={style} width={40} height={40} />
        {/* link 3 */}
      </a>
    </div>
  );
}
