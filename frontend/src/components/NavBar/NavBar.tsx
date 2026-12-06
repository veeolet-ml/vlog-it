import vlogSvg from "../../assets/vlog.svg";
import logoSvg from "../../assets/logo.svg";
import { useState } from "react";
import { NavLink } from "react-router";
import { useAuth } from "../../hooks/auth";

const navLinkClass = (isActive: boolean) =>
  `rounded-sm border px-2 py-0.5 ${isActive ? "border-white" : "border-transparent hover:underline"}`;

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const { user, status, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
      setOpen(false);
    } catch {
      setLogoutError("Could not log out. try again.");
    }
  };

  return (
    <nav className="relative flex flex-wrap items-center justify-between px-6 py-2 rounded-b-xl bg-blue-700 text-white">
      <NavLink to="/" className="inline-flex items-center gap-1">
        <img src={vlogSvg} alt="vlog word svg" className="h-4 w-auto" />
        <img src={logoSvg} alt="IT logo svg" className="h-7 w-auto" />
      </NavLink>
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
            strokeLinecap="round"
            strokeWidth="2"
            d="M5 7h14M5 12h14M5 17h14"
          />
        </svg>
      </button>
      <div
        className={`${open ? "flex" : "hidden"} absolute bg-blue-700 right-6 top-full z-20 min-w-36 gap-4 rounded-b-xl flex-col p-4 text-left shadow-md md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}
      >
        <NavLink
          to="/vlogs"
          className={({ isActive }) => navLinkClass(isActive)}
          onClick={() => setOpen(false)}
        >
          Search
        </NavLink>

        {status === "ready" &&
          (user ? (
            <>
              <NavLink to="/profile" className={({ isActive }) => navLinkClass(isActive)}>
                Profile
              </NavLink>
              <button
                type="button"
                className={`${navLinkClass(false)} text-left`}
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => navLinkClass(isActive)}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => navLinkClass(isActive)}>
                Sign up
              </NavLink>
            </>
          ))}
        {logoutError && <span role="alert">{logoutError}</span>}
      </div>
    </nav>
  );
};

export default NavBar;
