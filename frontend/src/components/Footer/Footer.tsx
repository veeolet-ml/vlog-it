import { FaInstagram, FaFacebook, FaYoutube, FaTwitch } from "react-icons/fa";
type FooterProps = {
  showBg: boolean;
};

const Footer = ({ showBg }: FooterProps) => {
  const bgClasses = `
    flex min-h-svh flex-col justify-end bg-cover bg-center bg-no-repeat
    bg-[url('/src/assets/homepage-phone-2.png')]
    min-[44rem]:bg-[url('/src/assets/homepage-tablet-2.png')]
    xl:bg-[url('/src/assets/homepage-desktop-2.png')]
  `;

  const socials = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/lsacbucuresti/",
      Icon: FaInstagram,
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/LsacBucuresti/",
      Icon: FaFacebook,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/user/LSACBucuresti",
      Icon: FaYoutube,
    },
    {
      name: "Twitch",
      href: "https://www.twitch.tv/lsac_bucuresti",
      Icon: FaTwitch,
    },
  ];

  return (
    <footer className={showBg ? bgClasses : "bg-transparent"}>
      <div className="flex justify-center gap-12 px-4 py-6 text-blue-700">
        {socials.map(({ name, href, Icon }) => (
          <a key={name} href={href}>
            <Icon className="size-8" />
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
