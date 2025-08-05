// pages/SignInPage.jsx
import React from "react";
import { SignIn } from "@clerk/clerk-react";

const SignInPage = () => <SignIn routing="path" path="/sign-in" />;

export default SignInPage;
