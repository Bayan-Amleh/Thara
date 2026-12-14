
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Search, X } from 'lucide-react';

function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const navigate = useNavigate();

  const searchItems = [
    { name: 'Gaza', path: '/cities/gaza', type: 'City' },
    { name: 'Ramallah', path: '/cities/ramallah', type: 'City' },
    { name: 'Nablus', path: '/cities/nablus', type: 'City' },
    { name: 'Bethlehem', path: '/cities/bethlehem', type: 'City' },
    { name: 'Jerusalem', path: '/cities/jerusalem', type: 'City' },
    { name: 'Jericho', path: '/cities/jericho', type: 'City' },
    { name: 'Jenin', path: '/cities/jenin', type: 'City' },
    { name: 'غزة', path: '/cities/gaza', type: 'City' },
    { name: 'رام الله', path: '/cities/ramallah', type: 'City' },
    { name: 'نابلس', path: '/cities/nablus', type: 'City' },
    { name: 'بيت لحم', path: '/cities/bethlehem', type: 'City' },
    { name: 'القدس', path: '/cities/jerusalem', type: 'City' },
    { name: 'أريحا', path: '/cities/jericho', type: 'City' },
    { name: 'جنين', path: '/cities/jenin', type: 'City' },
    { name: 'Products', path: '/products', type: 'Shop' },
    { name: 'Shop', path: '/products', type: 'Shop' },
    { name: 'About', path: '/about', type: 'Page' },
    { name: 'Plan Your Trip', path: '/plan', type: 'Page' },
    { name: 'Home', path: '/', type: 'Page' },
    { name: 'Cart', path: '/cart', type: 'Page' },
    { name: 'Login', path: '/login', type: 'Page' },
    { name: 'Sign Up', path: '/signup', type: 'Page' },
  ];

  const filteredItems = searchItems.filter((item) =>
    item.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();

    if (filteredItems.length > 0 && searchText.trim()) {
      navigate(filteredItems[0].path);
      setSearchOpen(false);
      setSearchText('');
    }
  };

  return (
    <header className="w-full h-[72px] flex items-center justify-between px-8 border-b border-[#2A2E23] bg-thara-bg sticky top-0 z-50">

      <Link to="/" className="flex items-center gap-2.5 text-thara-text">
        <span className="text-thara-gold text-xl">✥</span>
        <span className="font-heading tracking-[0.25em] text-xl font-medium uppercase">
          THARA
        </span>
      </Link>

      <nav className="flex items-center gap-8 md:gap-12">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/cities" className="nav-link">Cities</Link>
        <Link to="/plan" className="nav-link">Plan Your Trip</Link>
        <Link to="/products" className="nav-link">Shop</Link>
        <Link to="/about" className="nav-link">About</Link>
      </nav>

      <div className="flex items-center gap-8 shrink-0">

        <div className="relative">
          <button
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchText('');
            }}
            aria-label="Search"
            className="text-thara-text hover:text-thara-gold transition-colors"
          >
            {searchOpen ? <X size={21} /> : <Search size={21} />}
          </button>

          {searchOpen && (
            <div className="absolute right-0 top-10 w-64 bg-[#1C1F17] border border-[#C9993F] rounded-md shadow-xl z-50">

              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  autoFocus
                  placeholder="Search cities or pages..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full px-4 py-3 bg-transparent text-thara-text outline-none text-sm border-b border-[#3A3D32]"
                />
              </form>

              {searchText.trim() !== '' && (
                <div className="max-h-60 overflow-y-auto">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          navigate(item.path);
                          setSearchOpen(false);
                          setSearchText('');
                        }}
                        className="w-full flex justify-between items-center px-4 py-3 text-left text-thara-text hover:bg-[#2F4A3A] hover:text-thara-gold transition"
                      >
                        <span>{item.name}</span>
                        <span className="text-xs text-[#C9993F]">
                          {item.type}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-sm text-gray-400">
                      No results found
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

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
  );
}

export default Header;
