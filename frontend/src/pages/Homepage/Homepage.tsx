import bigLogo from "../../assets/logo-big.svg";
import { useAuth } from "../../hooks/auth";

const Homepage = () => {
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
    </>
  );
};

export default Homepage;
