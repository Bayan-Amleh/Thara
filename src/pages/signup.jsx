import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const decoration = (
    <svg
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.2"
      viewBox="0 0 200 200"
    >
      <path d="M20,180 Q80,120 170,30" />
      <path d="M60,140 Q45,115 65,110 Q75,130 60,140 Z" fill="currentColor" fillOpacity="0.08" />
      <path d="M85,120 Q105,100 115,118 Q95,130 85,120 Z" fill="currentColor" fillOpacity="0.08" />
      <path d="M110,95 Q90,75 110,65 Q125,85 110,95 Z" fill="currentColor" fillOpacity="0.08" />
      <circle cx="98" cy="115" fill="currentColor" fillOpacity="0.25" r="4.5" />
      <path d="M135,70 Q155,50 165,68 Q145,80 135,70 Z" fill="currentColor" fillOpacity="0.08" />
      <path d="M150,52 Q130,30 152,22 Q165,42 150,52 Z" fill="currentColor" fillOpacity="0.08" />
      <circle cx="146" cy="62" fill="currentColor" fillOpacity="0.25" r="4" />
    </svg>
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#fff8f0] pt-[72px] text-[#1e1b13]">
      <section className="relative flex min-h-[calc(100vh-72px)] w-full flex-col items-center justify-center overflow-hidden bg-[#f5eddf] px-5 py-10 md:px-12">

        {/* Background Image */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10 blur-sm mix-blend-multiply"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDr2HYauLNdPDae0WoiBIhYLN-IBmtiwL9SJq6Jk13mtiRCtB48EKxhbZrn7NU0rJx_f6kMH1b5DInoHMo_MY-ZTr3ljfhCjCPhWw6G3mKtSWx3XUaHfzqj9wTyItDYCexxwT1TmHEbcz0UOYmbBuP_i_ji3yW89uLMEOS2_uiDy-2gD9rwcUuW0Lo-AtJvIdIQmAA47bXVnsHNNDgwZk8RMS9uGn-oZGtyQ5wGZg')",
          }}
        />

        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#f2be60]/30 blur-[140px]" />

        {/* Left Decoration */}
        <div className="pointer-events-none absolute -left-6 -top-6 h-56 w-56 -rotate-12 select-none text-[#f2be60]/35">
          {decoration}
        </div>

        {/* Right Decoration */}
        <div className="pointer-events-none absolute -right-6 -top-8 h-60 w-60 rotate-45 scale-x-[-1] select-none text-[#f2be60]/35">
          {decoration}
        </div>

        {/* Sign Up Card */}
        <div className="relative z-10 my-auto w-full max-w-[460px] rounded-xl bg-[#fff8f0] p-8 shadow-[0_8px_30px_rgb(28,31,23,0.06)] md:p-10">

          {/* Title */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#f2be60]/20 text-[#7d5700]">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C13.2 5.5 15.5 7.8 19 9C15.5 10.2 13.2 12.5 12 16C10.8 12.5 8.5 10.2 5 9C8.5 7.8 10.8 5.5 12 2Z" />
                <path d="M12 8C12.5 10.5 14.5 12.5 17 13C14.5 13.5 12.5 15.5 12 18C11.5 15.5 9.5 13.5 7 13C9.5 12.5 11.5 10.5 12 8Z" opacity="0.65" />
              </svg>
            </div>

            <h1 className="font-['EB_Garamond'] text-3xl font-medium tracking-tight">
              Welcome to THARA
            </h1>

            <p className="mt-1 font-['EB_Garamond'] text-lg italic text-[#464741]/80">
              Unlock the stories of Palestine.
            </p>
          </div>

          {/* Login and Signup Tabs */}
          <div className="relative mb-6 grid grid-cols-2 text-center">
            <Link
              to="/login"
              className="border-b-2 border-transparent pb-2.5 text-sm text-[#777870] transition-colors hover:text-[#1e1b13]"
            >
              Log In
            </Link>

            <div className="relative flex flex-col items-center border-b-2 border-[#f2be60] pb-2.5 text-sm font-semibold text-[#1e1b13]">
              <span>Sign Up</span>
            </div>

            <div className="absolute bottom-0 -z-10 h-px w-full bg-[#e9e2d4]" />
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fullname" className="text-sm font-medium text-[#464741]">
                Full name
              </label>

              <input
                id="fullname"
                name="fullname"
                type="text"
                placeholder="e.g. Layla Mansour"
                required
                className="h-12 w-full rounded-lg bg-white px-4 text-base outline-none transition-all placeholder:text-[#777870]/60 focus:bg-[#fff8f0] focus:shadow-[0_0_0_2px_rgba(242,190,96,0.35)]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-[#464741]">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="layla@example.com"
                required
                className="h-12 w-full rounded-lg bg-white px-4 text-base outline-none transition-all placeholder:text-[#777870]/60 focus:bg-[#fff8f0] focus:shadow-[0_0_0_2px_rgba(242,190,96,0.35)]"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium text-[#464741]">
                Password
              </label>

              <div className="relative w-full">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg bg-white pl-4 pr-11 text-base outline-none transition-all placeholder:text-[#777870]/60 focus:bg-[#fff8f0] focus:shadow-[0_0_0_2px_rgba(242,190,96,0.35)]"
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center p-1 text-[#777870] transition-colors hover:text-[#1e1b13]"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm_password" className="text-sm font-medium text-[#464741]">
                Confirm password
              </label>

              <div className="relative w-full">
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg bg-white pl-4 pr-11 text-base outline-none transition-all placeholder:text-[#777870]/60 focus:bg-[#fff8f0] focus:shadow-[0_0_0_2px_rgba(242,190,96,0.35)]"
                />

                <button
                  type="button"
                  aria-label="Toggle confirm password visibility"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center p-1 text-[#777870] transition-colors hover:text-[#1e1b13]"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showConfirmPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Terms and Privacy Policy */}
            <div className="flex items-start gap-2 pt-1">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 cursor-pointer accent-[#072315]"
              />

              <label
                htmlFor="terms"
                className="cursor-pointer select-none text-xs leading-tight text-[#464741]"
              >
                I agree to the{" "}
                <a href="#" className="text-[#1e1b13] underline underline-offset-2 hover:text-[#7d5700]">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#1e1b13] underline underline-offset-2 hover:text-[#7d5700]">
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Create Account */}
            <button
              type="submit"
              className="mt-1 flex h-12 w-full items-center justify-center rounded-lg bg-[#072315] text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#000602]"
            >
              Create Account
            </button>

            {/* Divider */}
            <div className="relative my-1 flex items-center justify-center">
              <div className="h-px w-full bg-[#e9e2d4]" />
              <span className="absolute bg-[#fff8f0] px-3 text-[11px] uppercase tracking-widest text-[#777870]">
                or
              </span>
            </div>

            {/* Google Button */}
            <button
              type="button"
              className="flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-white text-sm font-semibold text-[#1e1b13] shadow-sm transition-colors hover:bg-[#efe7d9]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" fill="#4285F4" />
                <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" fill="#34A853" />
                <path d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z" fill="#FBBC05" />
                <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" fill="#EA4335" />
              </svg>

              Continue with Google
            </button>

            {/* Bottom Login Link */}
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