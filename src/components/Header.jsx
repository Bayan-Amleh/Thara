import { Link, NavLink } from 'react-router-dom'

const links = [
  { name: 'Home', to: '/' },
  { name: 'Cities', to: '/cities' },
  { name: 'Plan Your Trip', to: '/plan' },
  { name: 'Shop', to: '/shop' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
]

const iconClass = 'text-thara-text transition-colors hover:text-thara-gold'

const svgProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-[72px] w-full items-center justify-between border-b border-thara-border bg-thara-bg px-8">
      <Link to="/" className="flex items-center gap-2.5 text-thara-text">
        <span className="text-xl text-thara-gold">✥</span>
        <span className="font-heading text-xl font-medium uppercase tracking-[0.25em]">
          THARA
        </span>
      </Link>

      <nav className="flex items-center gap-8 md:gap-12">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `text-sm tracking-wide transition-colors hover:text-thara-gold ${
                isActive ? 'text-thara-gold' : 'text-thara-text'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-8">
        <Link to="/search" aria-label="Search" className={iconClass}>
          <svg {...svgProps}>
            <circle cx="11" cy="11" r="6" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </Link>

        <Link to="/cart" aria-label="Cart" className={iconClass}>
          <svg {...svgProps}>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </Link>

        <Link to="/login" aria-label="Login" className={iconClass}>
          <svg {...svgProps}>
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21a7 7 0 0 1 14 0" />
          </svg>
        </Link>
      </div>
    </header>
  )
}