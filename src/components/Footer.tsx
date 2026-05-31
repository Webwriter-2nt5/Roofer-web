import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t-4 border-safety-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="font-montserrat font-extrabold text-2xl tracking-tight block mb-6">
            Industrial<span className="text-safety-orange">Roofing</span>
          </Link>
          <p className="text-slate-200 text-sm leading-relaxed mb-6">
            Setting the standard for structural excellence in high-stakes roofing projects since 1994. Built with integrity, maintained with precision.
          </p>
        </div>
        
        <div>
          <h4 className="font-montserrat font-bold text-lg mb-6 text-safety-orange uppercase tracking-wider">Our Services</h4>
          <ul className="space-y-4 text-sm text-slate-200">
            <li><Link href="/services" className="hover:text-safety-orange transition-colors">Residential Services</Link></li>
            <li><Link href="/services" className="hover:text-safety-orange transition-colors">Commercial Roofing</Link></li>
            <li><Link href="/services" className="hover:text-safety-orange transition-colors">Emergency Repair</Link></li>
            <li><Link href="/about" className="hover:text-safety-orange transition-colors">Safety Certifications</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-montserrat font-bold text-lg mb-6 text-safety-orange uppercase tracking-wider">Company</h4>
          <ul className="space-y-4 text-sm text-slate-200">
            <li><Link href="/about" className="hover:text-safety-orange transition-colors">About Us</Link></li>
            <li><Link href="/gallery" className="hover:text-safety-orange transition-colors">Project Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-safety-orange transition-colors">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-safety-orange transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-montserrat font-bold text-lg mb-6 text-safety-orange uppercase tracking-wider">Contact</h4>
          <address className="not-italic text-sm text-slate-200 space-y-4">
            <p>1500 Industrial Way, Suite 200<br />Corporate Heights, TX 75001</p>
            <p className="font-bold text-white text-lg">1-800-ROOF-PRO</p>
          </address>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-700 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Industrial Integrity Roofing. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
