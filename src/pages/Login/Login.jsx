import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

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
  };

  return (
    <main className="min-h-screen w-full bg-[#fff8f0] pt-[72px] text-[#1e1b13]">
      <section className="relative flex min-h-[calc(100vh-72px)] w-full items-center justify-center overflow-hidden bg-[#f5eddf] px-5 py-10 md:px-12">

        {/* Background Image */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10 blur-sm"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYJyeZKtm03wX6i3nhx_IVTQIcb7lJHfg6po9j0FNbk9yn1EQT9dsHbYcEzihW_YzjAuBj4pU48Q7TLHdU_p8rEYPV9HD4DPDDiWWVJD5Uq5xufmPYcHgFeawdItlzlGjMuNxOwv8EVpjOzEtyqlQ3WugsU1lbGp0oWloSPMby210gwuAgdz3icK7VzFLntsbeZQ8rdD4W7kYdcXVq7beP6Kilp46lxrwKo6MCBg')",
          }}
        />

        {/* Left Decoration */}
        <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 text-[#464741] opacity-20">
          {decoration}
        </div>

        {/* Right Decoration */}
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 scale-x-[-1] text-[#464741] opacity-20">
          {decoration}
        </div>

        {/* Login Card */}
        <div className="relative z-10 w-full max-w-[460px] rounded-xl bg-[#fff8f0] p-8 shadow-sm md:p-10">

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

            <button
              type="button"
              className="relative z-10 -mb-px flex-1 border-b-2 border-[#7d5700] pb-2 text-center text-sm font-semibold text-[#1e1b13]"
            >
              Log In
            </button>

            <Link
              to="/signup"
              className="relative z-10 -mb-px flex-1 border-b-2 border-transparent pb-2 text-center text-sm font-normal text-[#777870] transition-colors hover:text-[#1e1b13]"
            >
              Sign Up
            </Link>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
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
                  placeholder="••••••••"
                  required
                  className="h-12 w-full rounded-lg bg-white pl-4 pr-12 text-base outline-none shadow-sm transition-shadow placeholder:text-[#777870] focus:shadow-[0_0_0_2px_rgba(125,87,0,0.25)]"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 flex h-8 w-8 items-center justify-center text-[#464741] transition-colors hover:text-[#7d5700]"
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-[18px] w-[18px]"
                    >
                      <path d="M3 3l18 18" strokeLinecap="round" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" strokeLinecap="round" />
                      <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.3 3.2M6.2 6.2C3.9 7.7 2.5 10 2 12c1 2.5 4.5 7 10 7 1.2 0 2.3-.2 3.3-.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-[18px] w-[18px]"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex cursor-pointer select-none items-center gap-2">
                <input
                  name="remember"
                  type="checkbox"
                  className="h-4 w-4 cursor-pointer accent-[#072315]"
                />

                <span className="text-xs text-[#464741]">
                  Remember me
                </span>
              </label>

              <a
                href="#"
                className="text-xs font-medium text-[#7d5700] transition-colors hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="mt-1 flex h-12 w-full items-center justify-center rounded-lg bg-[#072315] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#314d3c] active:scale-[0.99]"
            >
              Log In
            </button>


            {/* Sign Up Link */}
            <div className="pt-2 text-center text-xs text-[#464741]">
              New to THARA?
              <Link
                to="/signup"
                className="ml-1 font-semibold text-[#7d5700] hover:underline"
              >
                Sign Up
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}