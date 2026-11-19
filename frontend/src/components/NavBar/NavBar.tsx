import vlogSvg from "../../assets/vlog.svg";
import logoSvg from "../../assets/logo.svg";
import { useState } from "react";

const NavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex flex-wrap items-center justify-between px-6 py-2 rounded-b-xl bg-blue-700 text-white">
      <a href="#" className="inline-flex items-center gap-1">
        <img src={vlogSvg} alt="vlog word svg" className="h-4 w-auto" />
        <img src={logoSvg} alt="IT logo svg" className="h-7 w-auto" />
      </a>
      <button
        className="md:hidden"

        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          className="w-6 h-6"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="2"
            d="M5 7h14M5 12h14M5 17h14"
          />
        </svg>
      </button>
      <div
        className={`${open ? "flex" : "hidden"} absolute bg-blue-700 right-6 top-full z-20 min-w-36 gap-4 rounded-b-xl flex-col p-4 text-left shadow-md md:static md:flex md:flex-row md:items-baseline md:bg-transparent md:p-0 md:shadow-none`}
      >
        <a href="#" className="hover:underline">
          Search
        </a>
        <a href="#" className="hover:underline">
          Login
        </a>
        <a href="#" className="rounded-sm border border-white px-2 py-0.5">
          Register
        </a>
      </div>
    </nav>
  );
};

export default NavBar;
