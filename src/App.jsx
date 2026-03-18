import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";

const defaultProfile = {
  fullName: "Marry Doe",
  email: "Marry@Gmail.Com",
  company: "PopX Agency",
  isAgency: "yes",
};

export default function App() {
  const [profile, setProfile] = useState(defaultProfile);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route
          path="/login"
          element={<LoginPage onLogin={(values) => setProfile((current) => ({ ...current, ...values }))} />}
        />
        <Route
          path="/signup"
          element={<SignupPage onCreateAccount={(values) => setProfile(values)} />}
        />
        <Route path="/account" element={<AccountSettingsPage profile={profile} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
