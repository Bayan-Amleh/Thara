import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const decoration = (
    <svg
      className="h-full w-full stroke-[0.75]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 200 200"
    >
      <path d="M10,10 C45,35 75,70 110,125" strokeLinecap="round" />
      <path d="M40,30 C30,22 15,28 20,38 C25,48 42,42 40,30 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M65,55 C78,48 85,32 75,28 C65,24 58,40 65,55 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M85,85 C98,75 105,60 95,55 C85,50 78,70 85,85 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M48,70 C36,75 28,90 38,96 C48,102 56,84 48,70 Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M105,120 C120,110 128,95 118,90 C108,85 100,105 105,120 Z" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Your passwords match! Registration is not connected yet.");
  };

  return (
    <main className="min-h-screen w-full bg-[#fff8f0] pt-[72px] text-[#1e1b13]">
      <section className="relative flex min-h-[calc(100vh-72px)] w-full items-center justify-center overflow-hidden bg-[#f5eddf] px-5 py-10 md:px-12">

        {/* Background Image */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10 blur-sm"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDr2HYauLNdPDae0WoiBIhYLN-IBmtiwL9SJq6Jk13mtiRCtB48EKxhbZrn7NU0rJx_f6kMH1b5DInoHMo_MY-ZTr3ljfhCjCPhWw6G3mKtSWx3XUaHfzqj9wTyItDYCexxwT1TmHEbcz0UOYmbBuP_i_ji3yW89uLMEOS2_uiDy-2gD9rwcUuW0Lo-AtJvIdIQmAA47bXVnsHNNDgwZk8RMS9uGn-oZGtyQ5wGZg')",
          }}
        />

        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#f2be60]/30 blur-[140px]" />

        {/* Left Decoration */}
        <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 text-[#464741] opacity-20">
          {decoration}
        </div>

        {/* Right Decoration */}
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 scale-x-[-1] text-[#464741] opacity-20">
          {decoration}
        </div>

        {/* Signup Card */}
        <div className="relative z-10 my-auto w-full max-w-[460px] rounded-xl bg-[#fff8f0] p-8 shadow-[0_8px_30px_rgb(28,31,23,0.06)] md:p-10">

     {/* Title */}
<div className="mb-6 flex flex-col items-center text-center">

 
  <div className="mb-2 flex h-8 w-8 items-center justify-center">
    <span className="text-[#C9993F] text-2xl">✥</span>
  </div>

  <h1 className="font-['EB_Garamond'] text-3xl font-medium">
    Welcome to THARA
  </h1>

 
  <p className="mt-1 font-['EB_Garamond'] text-lg italic text-[#464741]">
    Unlock the stories of Palestine.
  </p>

</div>

          {/* Login and Signup Tabs */}
          <div className="relative mb-6 flex items-center gap-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-[#efe7d9]" />

            <Link
              to="/login"
              className="relative z-10 -mb-px flex-1 border-b-2 border-transparent pb-2 text-center text-sm font-normal text-[#777870] transition-colors hover:text-[#1e1b13]"
            >
              Log In
            </Link>

            <button
              type="button"
              className="relative z-10 -mb-px flex-1 border-b-2 border-[#7d5700] pb-2 text-center text-sm font-semibold text-[#1e1b13]"
            >
              Sign Up
            </button>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fullname" className="text-sm font-medium">
                Full Name
              </label>

              <input
                id="fullname"
                name="fullname"
                type="text"
                placeholder="Enter your full name"
                required
                className="h-12 w-full rounded-lg bg-white px-4 text-base outline-none shadow-sm transition-shadow placeholder:text-[#777870] focus:shadow-[0_0_0_2px_rgba(125,87,0,0.25)]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="h-12 w-full rounded-lg bg-white px-4 text-base outline-none shadow-sm transition-shadow placeholder:text-[#777870] focus:shadow-[0_0_0_2px_rgba(125,87,0,0.25)]"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>

              <div className="relative flex items-center">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg bg-white pl-4 pr-12 text-base outline-none shadow-sm transition-shadow placeholder:text-[#777870] focus:shadow-[0_0_0_2px_rgba(125,87,0,0.25)]"
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 flex items-center justify-center p-1 text-[#464741] transition-colors hover:text-[#1e1b13]"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {showPassword ? (
                      <>
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 5 9 7a10.8 10.8 0 01-2.1 3.1" />
                        <path d="M6.2 6.2C3.7 7.8 3 11 3 12c0 2 4 7 9 7 1 0 2-.2 2.9-.6" />
                      </>
                    ) : (
                      <>
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm_password" className="text-sm font-medium">
                Confirm Password
              </label>

              <div className="relative flex items-center">
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg bg-white pl-4 pr-12 text-base outline-none shadow-sm transition-shadow placeholder:text-[#777870] focus:shadow-[0_0_0_2px_rgba(125,87,0,0.25)]"
                />

                <button
                  type="button"
                  aria-label="Toggle confirm password visibility"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 flex items-center justify-center p-1 text-[#464741] transition-colors hover:text-[#1e1b13]"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {showConfirmPassword ? (
                      <>
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 5 9 7a10.8 10.8 0 01-2.1 3.1" />
                        <path d="M6.2 6.2C3.7 7.8 3 11 3 12c0 2 4 7 9 7 1 0 2-.2 2.9-.6" />
                      </>
                    ) : (
                      <>
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Terms and Privacy */}
            <label className="flex cursor-pointer select-none items-start gap-2 pt-1 text-xs text-[#464741]">
              <input
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#072315]"
              />

              <span>
                I agree to the{" "}
                <a href="#" className="font-semibold text-[#7d5700] hover:underline">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="font-semibold text-[#7d5700] hover:underline">
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            {/* Create Account Button */}
            <button
              type="submit"
              className="mt-1 flex h-12 w-full items-center justify-center rounded-lg bg-[#072315] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#314d3c] active:scale-[0.99]"
            >
              Create Account
            </button>


            {/* Login Link */}
            <div className="pt-2 text-center text-xs text-[#464741]">
              Already have an account?
              <Link
                to="/login"
                className="ml-1 font-semibold text-[#7d5700] hover:underline"
              >
                Log In
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}