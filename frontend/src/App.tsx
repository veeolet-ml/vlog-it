import SignUp from "./pages/sign_up/SignUp";
import NavBar from "./components/NavBar/NavBar";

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
        <SignUp></SignUp>
      </main>
    </div>
  );
}

export default App;
