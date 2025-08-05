import { Route, Routes } from "react-router-dom";
import HomePages from "./pages/HomePages";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import ProfilePages from "./pages/ProfilePages";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

const App = () => {
  return (
    <div className="bg-black text-white w-full h-screen">
      <Routes>
        {/* Public route */}
        <Route path="/" element={<HomePages />} />

        {/* Login page is public */}
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />

        {/* Profile is protected - show only when SignedIn */}
        <Route
          path="/profile"
          element={
            <>
              <SignedIn>
                <ProfilePages />
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
