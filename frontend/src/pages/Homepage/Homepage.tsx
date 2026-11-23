import bigLogo from "../../assets/logo-big.svg";
import { FaInstagram, FaFacebook, FaYoutube, FaTwitch } from "react-icons/fa";
import { useAuth } from "../../hooks/auth";

const Homepage = () => {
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

  const { user } = useAuth();

  return (
    <>
      <div className="flex min-h-full flex-col">
        <section
          className="
            flex grow justify-center items-center px-4 py-12 text-center
            bg-[url('/src/assets/phone-bg.png')] bg-cover bg-center
            min-[44rem]:bg-[url('/src/assets/tablet-bg.png')]
            xl:bg-[url('/src/assets/desktop-bg.png')]
          "
        >
          <div>
            <img src={bigLogo} alt="IT logo" />
            <h1 className={`text-5xl font-bold font-["Finger_Paint"] md:text-7xl`}>VLOGS</h1>
          </div>
        </section>

        <div className="bg-blue-700 px-4 py-5 text-center text-white">
          <p className="mx-auto max-w-lg text-lg font-semibold md:text-2xl">
            {user
              ? "Ai intrat in cont! Hatz cu vlog"
              : "Bine ai venit la platforma de vloguri a departamentului de IT!"}
          </p>
        </div>
      </div>

      <div
        className="
          flex min-h-svh flex-col justify-end
          bg-[url('/src/assets/homepage-phone-2.png')] bg-cover bg-center bg-no-repeat
          min-[44rem]:bg-[url('/src/assets/homepage-tablet-2.png')]
          xl:bg-[url('/src/assets/homepage-desktop-2.png')]
        "
      >
        <div className="flex justify-center gap-12 px-4 py-6 text-blue-700">
          {socials.map(({ name, href, Icon }) => (
            <a key={name} href={href}>
              <Icon className="size-8" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Homepage;
