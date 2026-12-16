
import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import Background from "../assets/Background.png";

import {
  registerUser,
  loginUser,
  loginWithGoogle,
  resetPassword,
} from "../services/auth";

type AuthMode = "login" | "signup";

export default function Login() {
  const [mode, setMode] = useState<AuthMode>("login");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // EMAIL SIGNUP AND LOGIN
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const user = await registerUser(
          fullName,
          email,
          password
        );

        console.log("Account created:", user);
      } else {
        const user = await loginUser(email, password);

        console.log("Logged in:", user);
      }

      // Authentication listener handles navigation.
    } catch (err) {
      const firebaseError = err as { code?: string };

      switch (firebaseError.code) {
        case "auth/email-already-in-use":
          setError("This email is already registered.");
          break;

        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setError("Password must be at least 6 characters.");
          break;

        case "auth/invalid-credential":
          setError("Incorrect email or password.");
          break;

        case "auth/network-request-failed":
          setError("Network error. Please try again.");
          break;

        default:
          setError("Something went wrong. Please try again.");
      }

      console.error("Authentication error:", err);
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const user = await loginWithGoogle();

      console.log("Google login successful:", user);
      // Authentication listener handles navigation.
    } catch (err) {
      setError("Google login failed. Please try again.");
      console.error("Google login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      await resetPassword(email.trim());

      setSuccess(
        "Password reset email sent! Please check your inbox."
      );
    } catch (err) {
      const firebaseError = err as { code?: string };

      if (firebaseError.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (
        firebaseError.code === "auth/user-not-found"
      ) {
        setError("No account found with this email.");
      } else {
        setError("Unable to send reset email. Please try again.");
      }

      console.error("Password reset error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] flex flex-col items-center justify-center px-4 py-10">

      {/* Logo */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 bg-[#003B1B] rounded-lg flex items-center justify-center">
          <img src={Background} alt="" />
        </div>

        <span className="text-sm font-semibold text-[#181C1C]">
          LeafLedger
        </span>
      </div>

      {/* Authentication card */}
      <div className="w-full max-w-105 bg-white border border-[#C0C9BE] rounded-xl p-5 sm:p-6">

        {/* Tabs */}
        <div className="grid grid-cols-2 bg-[#F1F4F2] border border-[#DDE2DE] rounded-lg p-1 mb-5">

          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
              setSuccess("");
              setShowPassword(false);
            }}
            className={`py-2 rounded-md text-xs font-medium transition-colors ${
              mode === "login"
                ? "bg-white border border-[#DDE2DE] text-[#181C1C]"
                : "text-[#717970] hover:text-[#181C1C]"
            }`}
          >
            Log in
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError("");
              setSuccess("");
              setShowPassword(false);
            }}
            className={`py-2 rounded-md text-xs font-medium transition-colors ${
              mode === "signup"
                ? "bg-white border border-[#DDE2DE] text-[#181C1C]"
                : "text-[#717970] hover:text-[#181C1C]"
            }`}
          >
            Create account
          </button>
        </div>

        {/* Heading */}
        <h1 className="text-lg font-semibold text-[#181C1C]">
          {mode === "login"
            ? "Welcome back"
            : "Create your account"}
        </h1>

        <p className="text-xs text-[#717970] mt-1 mb-5">
          {mode === "login"
            ? "Sign in to manage your monthly budget and saving pots."
            : "Create an account to start managing your money."}
        </p>

        {/* Google login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full border border-[#DDE2DE] rounded-lg py-2.5 text-xs font-medium text-[#181C1C] hover:bg-[#F7FAF8] transition-colors disabled:opacity-50"
        >
          Continue with Google
        </button>

        <div className="flex items-center gap-3 my-4">
          <div className="h-px flex-1 bg-[#DDE2DE]" />

          <span className="text-xs text-[#717970]">
            or continue with email
          </span>

          <div className="h-px flex-1 bg-[#DDE2DE]" />
        </div>

        {/* Form */}
        <form className="space-y-3" onSubmit={handleSubmit}>

          {/* Full name */}
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-medium text-[#181C1C] mb-1.5">
                Full name
              </label>

              <input
                type="text"
                placeholder="Alex Morgan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full border border-[#DDE2DE] rounded-lg px-3 py-2.5 text-xs outline-none focus:border-[#006A61]"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-[#181C1C] mb-1.5">
              Email address
            </label>

            <input
              type="email"
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-[#DDE2DE] rounded-lg px-3 py-2.5 text-xs outline-none focus:border-[#006A61]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-[#181C1C] mb-1.5">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full border border-[#DDE2DE] rounded-lg px-3 py-2.5 pr-10 text-xs outline-none focus:border-[#006A61]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#717970]"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={15} />
                ) : (
                  <Eye size={15} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-medium text-[#181C1C] mb-1.5">
                Confirm password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full border border-[#DDE2DE] rounded-lg px-3 py-2.5 pr-10 text-xs outline-none focus:border-[#006A61]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#717970]"
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={15} />
                  ) : (
                    <Eye size={15} />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Remember / forgot password */}
          {mode === "login" && (
            <div className="flex items-center justify-between pt-1">

              <label className="flex items-center gap-2 text-xs text-[#404941]">
                <input
                  type="checkbox"
                  className="accent-[#003B1B]"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={loading}
                className="text-xs text-[#006A61] hover:underline disabled:opacity-50"
              >
                Forgot password?
              </button>
            </div>
          )}

          {/* Error message */}
          {error && (
            <p className="text-xs text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Success message */}
          {success && (
            <p className="text-xs text-green-700" role="status">
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#003B1B] hover:bg-[#006A61] text-white rounded-lg py-2.5 text-xs font-semibold transition-colors mt-2 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </button>

        </form>
      </div>
    </div>
  );
}
