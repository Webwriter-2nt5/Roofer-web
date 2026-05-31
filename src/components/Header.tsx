import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-navy text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-montserrat font-extrabold text-2xl tracking-tight">
              Industrial<span className="text-safety-orange">Roofing</span>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/services" className="hover:text-safety-orange transition-colors font-medium">Services</Link>
            <Link href="/gallery" className="hover:text-safety-orange transition-colors font-medium">Gallery</Link>
            <Link href="/about" className="hover:text-safety-orange transition-colors font-medium">About Us</Link>
            <Link href="/contact" className="hover:text-safety-orange transition-colors font-medium">Contact</Link>
            <Link href="/contact" className="bg-safety-orange text-white px-6 py-2 rounded-sm font-bold font-montserrat hover:bg-opacity-90 transition-all shadow-[0_2px_0_rgba(0,0,0,0.2)]">
              Get a Quote
            </Link>
          </nav>
          <div className="md:hidden flex items-center">
            {/* Simple Mobile Menu Placeholder */}
            <button className="text-white p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
