import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="w-full bg-[#1C1F17] text-[#F3EBDD] pt-16 pb-10">
      <div className="max-w-7xl mx-auto lg:px-12">

<div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">



<div className="md:col-span-4 flex flex-col mt-4">

  <div className="flex items-center gap-3 mb-4">
    <span className="text-[#C9993F] text-2xl ">✥</span>

    <span className="font-heading text-2xl tracking-[0.22em] text-[#F3EBDD] font-medium ">
      THARA
    </span>
  </div>

  <p className="font-heading italic text-lg text-[#F3EBDD]/90 mb-3">
    Seven Cities. One Story.
  </p>

  <p className="text-sm text-[#F3EBDD]/60 max-w-sm leading-relaxed">
    Curated heritage journeys, artisanal treasures, and cultural encounters across ancient sanctuaries and living landscapes.
  </p>

</div>

<div className="md:col-span-2 ">

  <h4 className="text-xs uppercase tracking-[0.16em] text-[#C9993F] font-semibold mb-4">
    Explore
  </h4>

  <ul className="space-y-2.5 text-sm text-[#F3EBDD]/80">

    <li>
      <a href="/" className="hover:text-[#C9993F] transition-colors">
        Home
      </a>
    </li>

    <li>
      <a href="/cities" className="hover:text-[#C9993F] transition-colors">
        Cities
      </a>
    </li>

 <li>
    <Link to="/plan" className="hover:text-[#C9993F] transition-colors">
      Plan Your Trip
    </Link>
  </li>

  <li>
    <Link to="/products" className="hover:text-[#C9993F] transition-colors">
      Shop
    </Link>
  </li>

  </ul>
  
</div>

<div className="md:col-span-2">

  <h4 className="text-xs uppercase tracking-[0.16em] text-[#C9993F] font-semibold mb-4">
    Company
  </h4>

  <ul className="space-y-2.5 text-sm text-[#F3EBDD]/80">

    <li>
      <a href="/about" className="hover:text-[#C9993F] transition-colors">
        About
      </a>
    </li>

    <li>
      <a href="/Contact" className="hover:text-[#C9993F] transition-colors">
        Contact
      </a>
    </li>

  </ul>
</div>


<div className="md:col-span-2">

  <h4 className="text-xs uppercase tracking-[0.16em] text-[#C9993F] font-semibold mb-4">
    Contact
  </h4>

  <ul className="space-y-2 text-sm text-[#F3EBDD]/80 mb-5">

    <li>
      <a href="mailto:hello@thara.ps" className="hover:text-[#C9993F] transition-colors">
        hello@thara.ps
      </a>
    </li>

    <li>+970 595 777 000</li>

    <li>Palestine</li>

  </ul>
  
<div className="flex items-center gap-5 mt-6">


  <a href="#" aria-label="Instagram"
    className="text-[#F3EBDD]/70 hover:text-[#C9993F] transition-colors">
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"
      stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  </a>


  <a href="#" aria-label="Facebook"
    className="text-[#F3EBDD]/70 hover:text-[#C9993F] transition-colors">
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8z" />
    </svg>
  </a>

  
  <a href="#" aria-label="WhatsApp"
    className="text-[#F3EBDD]/70 hover:text-[#C9993F] transition-colors">
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"
      stroke="currentColor" strokeWidth="1.8">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
      <path d="M9 9c.5 2 2 3.5 4 4l1-1 2 1-.5 2c-4 .5-8-3.5-7.5-7.5l2-.5 1 2z" />
    </svg>
  </a>

</div>

</div>

      </div>
      
      </div>
      
    </footer>
  );
}

export default Footer;
