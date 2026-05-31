import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
                Precision Roofing for <span className="text-safety-orange uppercase">Enterprise Excellence</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed">
                Delivering structural integrity and weather-proof durability for complex industrial, commercial, and luxury residential projects across the region.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="bg-safety-orange text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-opacity-90 transition-all text-center shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                  Request a Quote
                </Link>
                <Link href="/gallery" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-white hover:text-navy transition-all text-center">
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800 opacity-20 transform skew-x-12 translate-x-1/4"></div>
        </section>

        {/* Core Competencies */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Core Competencies</h2>
              <div className="h-1.5 w-24 bg-safety-orange mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Residential */}
              <div className="bg-white p-8 rounded-lg border border-slate-200 hover:shadow-xl transition-shadow group">
                <div className="text-safety-orange mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Residential Services</h3>
                <p className="text-slate-600 mb-6">
                  Premium roof replacements and repairs for high-end residential estates requiring architectural precision.
                </p>
                <Link href="/services" className="text-navy font-bold flex items-center hover:text-safety-orange transition-colors">
                  LEARN MORE <span className="ml-2">→</span>
                </Link>
              </div>

              {/* Commercial */}
              <div className="bg-white p-8 rounded-lg border border-slate-200 hover:shadow-xl transition-shadow group">
                <div className="text-safety-orange mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Commercial Roofing</h3>
                <p className="text-slate-600 mb-6">
                  Industrial-grade solutions including flat roofs, TPO membranes, and high-capacity drainage systems.
                </p>
                <Link href="/services" className="text-navy font-bold flex items-center hover:text-safety-orange transition-colors">
                  LEARN MORE <span className="ml-2">→</span>
                </Link>
              </div>

              {/* Emergency */}
              <div className="bg-white p-8 rounded-lg border border-slate-200 hover:shadow-xl transition-shadow group">
                <div className="text-safety-orange mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Emergency Repair</h3>
                <p className="text-slate-600 mb-6">
                  24/7 rapid response for storm damage, structural failures, and critical leak mitigation for enterprises.
                </p>
                <Link href="/services" className="text-navy font-bold flex items-center hover:text-safety-orange transition-colors">
                  LEARN MORE <span className="ml-2">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Built on Trust */}
        <section className="py-20 bg-navy text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Built on Trust and Integrity</h2>
              <div className="space-y-8">
                <div className="bg-slate-800 p-6 rounded-sm border-l-4 border-safety-orange">
                  <div className="flex text-caution mb-4 text-xl">★★★★★</div>
                  <p className="text-slate-200 italic mb-4 leading-relaxed">
                    &quot;The scale of our logistics center required a roofing partner who could handle 100,000 sq ft without disrupting operations. Industrial Integrity delivered exactly as promised.&quot;
                  </p>
                  <p className="font-bold">— Marcus V., Facilities Director</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-sm border-l-4 border-safety-orange">
                  <div className="flex text-caution mb-4 text-xl">★★★★★</div>
                  <p className="text-slate-200 italic mb-4 leading-relaxed">
                    &quot;Their attention to safety protocols and the precision of their copper flashing work on our estate was unparalleled. Highly recommended for complex residential work.&quot;
                  </p>
                  <p className="font-bold">— Elizabeth S., Estate Manager</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-6 rounded text-center">
                <div className="text-safety-orange text-3xl font-bold mb-2">GAF</div>
                <p className="text-xs uppercase tracking-widest">Certified Master</p>
              </div>
              <div className="bg-white/10 p-6 rounded text-center">
                <div className="text-safety-orange text-3xl font-bold mb-2">OSHA</div>
                <p className="text-xs uppercase tracking-widest">Compliant</p>
              </div>
              <div className="bg-white/10 p-6 rounded text-center">
                <div className="text-safety-orange text-3xl font-bold mb-2">BBB</div>
                <p className="text-xs uppercase tracking-widest">Accredited A+</p>
              </div>
              <div className="bg-white/10 p-6 rounded text-center">
                <div className="text-safety-orange text-3xl font-bold mb-2">NRCA</div>
                <p className="text-xs uppercase tracking-widest">Member</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Projects */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Recent Projects</h2>
                <p className="text-slate-600">A showcase of our structural achievements across the sector.</p>
              </div>
              <Link href="/gallery" className="hidden md:block bg-navy text-white px-6 py-3 rounded-sm font-bold hover:bg-slate-800 transition-all">
                VIEW FULL GALLERY
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Innovation Hub", category: "COMMERCIAL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUz549ETyIp2HOvd9fCgSqjiOU8JLqqCOAMEUBbZbyj5dachJAmdZ2u878s2rb9S8dIbIhcCgXn_6vw67mYPMTpnKW8Qox1Z_av8gdHJ3e9v-CgGh1S1Ejj0sL1JYOppsOkBolSk5k58TSej9cfSvmZ2nrs_rRRD1_PT388UbfZhA4Iw2E2t1ewWhSL82H3OwO1fmWcSsU-QIgfthkWnleVZjQrpQ38mJd0VX3jH8eEZakoYDjxAFD6ApI-aWEaiZ412lE6WDRvks" },
                { title: "Summit Ridge Estate", category: "RESIDENTIAL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC33iRhlpXgDFTRfJ_IsM9ZBKPmrwyzbNcYPrLz6taO_JesodsWeN0AJBk4v95cTZfEuEy_wm_tJ06NSDI0BrOsmTwHBEsb5YjqwiqpN4dvFqP1gJOAFk0bE86HzpcibxvJeSl0rS-oIFNcmLqeQqEHvTcb2YZI6wAYkWscq_bryEqzp6xytsIfAN0As0M40ZKFCUBj0ejqewMO57SRmkJ68U2kZ01isTK_75DrBvWpqHBNoUCSqV16N-U1KUd1n6p7Ixg2uzXraaP2" },
                { title: "Logistics Center X", category: "INDUSTRIAL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdnbW8vyYPbZgN48BzlS958LZm3D583u8sQnCUjWKj0UsCDAid597CJqD6g1y47W4N8KHBnUbIgJB1vXJTZkf88IPHtOX_w_ZVowIbl1YrCrFaJbKCV3t17GndVhP8Y-26cZmdkBYG0livOeSvRXpNtNUsN1WlGc6ZBKJlWejJTf0YNpWAfFwQcJszm2MbOI7hF1gVt1GysbH_ZXYfkVuXrKwx2jlwedC-nNGv3BEItTEaLi1OgyYqiyaaSt-UUtpY-k0ue9FjiGnw" }
              ].map((project, idx) => (
                <div key={idx} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all">
                  <div className="relative h-64 w-full">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-safety-orange text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-navy mb-2">{project.title}</h4>
                    <Link href="/gallery" className="text-slate-500 text-sm font-bold hover:text-safety-orange flex items-center transition-colors">
                      VIEW PROJECT <span className="ml-2">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <Link href="/gallery" className="block md:hidden mt-8 w-full text-center bg-navy text-white px-6 py-4 rounded-sm font-bold shadow-[0_4px_0_rgba(0,0,0,0.2)]">
              VIEW FULL GALLERY
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-safety-orange">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">Ready to Secure Your Asset?</h2>
            <p className="text-xl mb-12 opacity-90">
              Get a comprehensive structural evaluation and a transparent enterprise quote today.
            </p>
            <Link href="/contact" className="bg-navy text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-slate-800 transition-all shadow-[0_4px_0_rgba(0,0,0,0.2)] inline-block">
              CONTACT OUR ENGINEERS
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
