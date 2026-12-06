import SignUp from "./pages/SignUp/SignUp";
import NavBar from "./components/NavBar/NavBar";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Homepage from "./pages/Homepage/Homepage";
import { useAuth } from "./hooks/auth";
import Profile from "./pages/Profile/Profile";
import Footer from "./components/Footer/Footer";
import VlogsPage from "./pages/VlogsPage/VlogsPage";

const RequireAuth = () => {
  const { user, status } = useAuth();
  if (status === "loading") return <p>Cheking your session...</p>;
  if (status === "error") return <p role="alert">Could not check your session.</p>;

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const pageArtwork = `
    bg-contain bg-top bg-no-repeat xl:bg-cover
    bg-[url('/src/assets/phone-bg.png')]
    min-[44rem]:bg-[url('/src/assets/tablet-bg.png')]
    xl:bg-[url('/src/assets/desktop-bg.png')]
  `;

  return (
    <div className={`flex min-h-svh flex-col bg-white ${isHome ? "" : pageArtwork}`}>
      <div className={`flex flex-col ${isHome ? "h-svh shrink-0" : "flex-1"}`}>
        <NavBar></NavBar>
        <main className={`flex-1 ${isHome ? "min-h-0" : "flex justify-center px-4 py-8"}`}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="register" element={<SignUp />} />
            <Route path="login" element={<Login />} />
            <Route path="login/forgot-password" element={<ForgotPassword />} />
            <Route path="vlogs" element={<VlogsPage />} />
            <Route element={<RequireAuth />}>
              <Route path="profile" element={<Profile />} />
            </Route>
          </Routes>
        </main>
      </div>

      <Footer showBg={isHome} />
    </div>
  );
}

export default App;
