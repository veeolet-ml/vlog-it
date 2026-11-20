import SignUp from "./pages/SignUp/SignUp";
import NavBar from "./components/NavBar/NavBar";
import { Navigate, Route, Routes } from "react-router";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";

function App() {
  return (
    <div className="flex flex-col min-h-svh">
      <NavBar></NavBar>
      <main
        className="bg-white bg-contain bg-top bg-no-repeat flex flex-1 justify-center px-4 py-8 xl:bg-cover
        bg-[url('/src/assets/phone-bg.png')]
        min-[44rem]:bg-[url('/src/assets/tablet-bg.png')]
        xl:bg-[url(/src/assets/desktop-bg.png')]"
      >
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="register" element={<SignUp />} />
          <Route path="login" element={<Login />} />
          <Route path="login/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
