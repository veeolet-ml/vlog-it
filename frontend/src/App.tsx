import "./App.css";

import SignUp from "./pages/sign_up/SignUp";
import NavBar from "./components/NavBar/NavBar";

function App() {
  return (
    <div className="flex flex-col min-h-svh">
      <NavBar></NavBar>
      <main className="app-background bg-white bg-contain bg-top bg-no-repeat flex flex-1 justify-center items-center px-4 py-8 xl:bg-cover">
        <SignUp></SignUp>
      </main>
    </div>
  );
}

export default App;
