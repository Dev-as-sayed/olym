"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import {
  useRegisterMutation,
  useRequestOtpMutation,
} from "@/store/api/authApi";
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Phone,
  Lock,
  User,
  ChevronRight,
} from "lucide-react";

type Mode = "login" | "register";

export default function Auth() {
  const [mode, setMode] = useState<Mode>("login");
  const [useOtp, setUseOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [registerUser, { isLoading: registerLoading }] = useRegisterMutation();
  const [requestOtp, { isLoading: otpLoading }] = useRequestOtpMutation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate email format
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Validate phone format (basic international format)
  const isValidPhone = (phone: string) => {
    return /^\+?[1-9]\d{1,14}$/.test(phone.replace(/\s/g, ""));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (mode === "register") {
      if (!name.trim()) newErrors.name = "Name is required";
      if (!email.trim() && !phone.trim())
        newErrors.identifier = "Email or phone is required";
      if (email.trim() && !isValidEmail(email))
        newErrors.email = "Invalid email format";
      if (phone.trim() && !isValidPhone(phone))
        newErrors.phone = "Invalid phone format";
      if (password.length < 8)
        newErrors.password = "Password must be at least 8 characters";
    } else {
      if (!identifier.trim())
        newErrors.identifier = "Email or phone is required";
      if (!useOtp && password.length < 8)
        newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* =========================
     PASSWORD LOGIN
  ========================= */
  const handlePasswordLogin = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await signIn("credentials", {
        identifier,
        password,
        redirect: true,
        callbackUrl: "/admin",
      });
    } catch (error) {
      setErrors({ submit: "Invalid credentials" });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================
     REQUEST OTP
  ========================= */
  const handleRequestOtp = async () => {
    if (!identifier.trim()) {
      setErrors({ identifier: "Email or phone is required" });
      return;
    }

    try {
      await requestOtp({ phone: identifier }).unwrap();
      // Show success message in UI instead of alert
    } catch (error) {
      setErrors({ submit: "Failed to send OTP" });
    }
  };

  /* =========================
     VERIFY OTP LOGIN
  ========================= */
  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setErrors({ otp: "OTP is required" });
      return;
    }

    setIsSubmitting(true);
    try {
      await signIn("credentials", {
        identifier,
        otp,
        redirect: true,
        callbackUrl: "/admin",
      });
    } catch (error) {
      setErrors({ submit: "Invalid OTP" });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================
     REGISTER
  ========================= */
  const handleRegister = async () => {
    console.log("Register handler called");
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      console.log({ name, email, phone, password });

      await registerUser({ name, email, phone, password }).unwrap();
      // Auto login
      await signIn("credentials", {
        identifier: email || phone,
        password,
        redirect: true,
        callbackUrl: "/admin",
      });
    } catch (error: any) {
      setErrors({ submit: error?.data?.message || "Registration failed" });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================
     PROVIDER LOGIN
  ========================= */
  const handleProviderLogin = async (provider: "google" | "facebook") => {
    setIsSubmitting(true);
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } catch (error) {
      setErrors({ submit: `Failed to login with ${provider}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
            <span className="text-white text-2xl font-bold">S</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gray-600">
            {mode === "login"
              ? "Sign in to your account to continue"
              : "Join our community to get started"}
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Error Message */}
          {errors.submit && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{errors.submit}</p>
            </div>
          )}

          {/* Social Login */}
          <div className="space-y-4 mb-8">
            <button
              onClick={() => handleProviderLogin("google")}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="font-medium text-gray-700">
                Continue with Google
              </span>
            </button>

            <button
              onClick={() => handleProviderLogin("facebook")}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-5 h-5 text-blue-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="font-medium text-gray-700">
                Continue with Facebook
              </span>
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Registration Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="text-black space-y-5"
          >
            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>
            )}

            {/* Identifier Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email or Phone Number
              </label>
              <div className="relative">
                {identifier.includes("@") ? (
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                ) : (
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                )}
                <input
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                    errors.identifier ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="you@example.com or +1234567890"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    setEmail(e.target.value);
                    setPhone(e.target.value);
                    if (errors.identifier)
                      setErrors({ ...errors, identifier: "" });
                  }}
                />
              </div>
              {errors.identifier && (
                <p className="mt-1 text-sm text-red-600">{errors.identifier}</p>
              )}
            </div>

            {/* Password Login */}
            {mode === "login" && !useOtp && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors({ ...errors, password: "" });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}

                <button
                  onClick={handlePasswordLogin}
                  disabled={isSubmitting}
                  className="w-full mt-6 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Sign In
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  )}
                </button>
              </div>
            )}

            {/* OTP Login */}
            {mode === "login" && useOtp && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={handleRequestOtp}
                  disabled={otpLoading || isSubmitting}
                  className="w-full bg-linear-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {otpLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending OTP...
                    </span>
                  ) : (
                    "Send OTP"
                  )}
                </button>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verification Code
                  </label>
                  <input
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-center tracking-widest text-lg ${
                      errors.otp ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="123456"
                    value={otp}
                    maxLength={6}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, ""));
                      if (errors.otp) setErrors({ ...errors, otp: "" });
                    }}
                  />
                  {errors.otp && (
                    <p className="mt-1 text-sm text-red-600">{errors.otp}</p>
                  )}
                </div>

                <button
                  onClick={handleVerifyOtp}
                  disabled={isSubmitting}
                  className="w-full bg-linear-to-r from-green-500 to-green-600 text-white font-semibold py-3.5 px-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying...
                    </span>
                  ) : (
                    "Verify & Sign In"
                  )}
                </button>
              </div>
            )}

            {/* Registration */}
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                        errors.password ? "border-red-500" : "border-gray-300"
                      }`}
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 8 characters"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password)
                          setErrors({ ...errors, password: "" });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleRegister}
                  disabled={registerLoading || isSubmitting}
                  className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                >
                  {registerLoading || isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Creating account...
                    </span>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </>
            )}
          </form>

          {/* Mode Toggles */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => setUseOtp(!useOtp)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                >
                  {useOtp ? "← Use password instead" : "Use verification code"}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode(mode === "login" ? "register" : "login");
                  setErrors({});
                }}
                className="text-gray-600 hover:text-gray-800 font-medium text-sm transition-colors"
              >
                {mode === "login" ? (
                  <span>
                    Don&apos;t have an account?{" "}
                    <span className="font-semibold text-blue-600">Sign up</span>
                  </span>
                ) : (
                  <span>
                    Already have an account?{" "}
                    <span className="font-semibold text-blue-600">Sign in</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            By continuing, you agree to our{" "}
            <a
              href="#"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Terms
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
