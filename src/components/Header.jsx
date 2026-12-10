import { Link } from 'react-router-dom'
function Header(){
  return (
    <header className="w-full h-[72px] flex items-center justify-between px-8 border-b border-[#2A2E23] bg-thara-bg sticky top-0 z-50">
 <a href="/" className="flex items-center gap-2.5 text-thara-text">
    <span className="text-thara-gold text-xl">✥</span>

    <span className="font-heading tracking-[0.25em] text-xl font-medium uppercase">
      THARA
    </span>
  </a>
  <nav className="flex items-center gap-8 md:gap-12">

  <Link to="/" className="nav-link">Home</Link>
  <Link to="/exploring" className="nav-link">Cities</Link>
  <Link to="/plan" className="nav-link">Plan Your Trip</Link>
  <Link to="/products" className="nav-link">Shop</Link>
  <Link to="/about" className="nav-link">About</Link>
</nav>
<div className="flex items-center gap-8 shrink-0">

  {/* Search */}
  <Link
    to="/search"
    aria-label="Search"
    className="text-thara-text hover:text-thara-gold transition-colors"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="6" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  </Link>

  {/* Cart */}
  <Link
    to="/cart"
    aria-label="Cart"
    className="text-thara-text hover:text-thara-gold transition-colors"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  </Link>

  {/* Login */}
  <Link
    to="/login"
    aria-label="Login"
    className="text-thara-text hover:text-thara-gold transition-colors"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </svg>
  </Link>

</div>

    </header>
  )
}
export default Header