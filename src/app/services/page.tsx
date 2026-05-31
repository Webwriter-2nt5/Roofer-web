import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Services() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-white py-20 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Precision Roofing for <span className="text-safety-orange uppercase">Industrial Standards</span>
              </h1>
              <p className="text-xl text-slate-200 leading-relaxed">
                From enterprise facility management to high-end residential protection, our solutions are engineered for durability, safety, and structural integrity.
              </p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800 opacity-20 transform -skew-x-12 translate-x-1/2"></div>
        </section>

        {/* Residential Roofing */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-safety-orange font-bold uppercase tracking-widest text-sm mb-4 block">Service Type 01</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-6">Residential Roofing</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                We bring industrial-grade precision to the family home. Our residential services focus on long-term protection, using premium materials that withstand the harshest elements while enhancing architectural beauty.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex gap-4">
                  <div className="text-safety-orange">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">New Installs</h4>
                    <p className="text-sm text-slate-500">Precision structural setup.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-safety-orange">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">Re-roofing</h4>
                    <p className="text-sm text-slate-500">Full material replacement.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="text-navy font-bold flex items-center hover:text-safety-orange transition-colors">
                LEARN MORE <span className="ml-2">→</span>
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0z6WO1hCmEDe24YJpbJiAFL_WTkYPiLgGMH1zmSYC5Ds614Odlpnx3EKys6qpVken_OJg5fWsV7HZp7dHOpRU4kcDOvbQaWLfAtQp9075xgnjd8VvjziQq2mLWDI4qblZwsw0yuxapixCmsuRrXh5MUn53JVFtsh_LTYgnB74eHtwXPE5mbv0VNToK_Ycg_EGVDVDaE8gIw1py8hHKR6lPlAsZu97Spf8jwD6dFXFXXXJRp6xRvx8yMM20uEWg14YNTnHwOH7-9_X" 
                alt="Residential Roofing" 
                className="rounded-lg shadow-2xl border-b-8 border-safety-orange"
              />
            </div>
          </div>
        </section>

        {/* Commercial Solutions */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI-_h0C0rriwNzyG8cefd-5JpYj8NdJsC8qF-i3rr2_L_rk9zhgXsvCqShfp7mLnvI3YFTCqmx6BU07OxYcxdTX8yWI--8ycfBo9q7icAv_jpiKZZXqZrtvF43GmFbrZvv48aL3TlSmmsR1y0asebrKmSHNSuR-uzWO0M4e83rLlCQDvUDXVUHdIuzNOwkQgNr9KNAZHE3j6VgFXQ4slT_AplGoEP_syDC44dZ5A_DP7MLXogF2crJRA0RA0vGXxj4HshUqeawtNAu" 
                alt="Commercial Roofing" 
                className="rounded-lg shadow-2xl border-t-8 border-safety-orange"
              />
            </div>
            <div>
              <span className="text-safety-orange font-bold uppercase tracking-widest text-sm mb-4 block">Service Type 02</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-6">Commercial Solutions</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                High-stakes environments require technical mastery. Our commercial division specializes in large-format roofing systems designed for industrial longevity and energy efficiency.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Flat Roof & TPO Systems",
                  "Industrial UV Coatings",
                  "Multi-Unit Management Contracts"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-navy font-bold">
                    <svg className="h-5 w-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link href="/contact" className="text-navy font-bold flex items-center hover:text-safety-orange transition-colors">
                LEARN MORE <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Emergency Repairs */}
        <section className="py-24 bg-navy text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
            <div className="bg-safety-orange/20 text-safety-orange px-4 py-2 rounded-full font-bold text-sm uppercase tracking-widest mb-8 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Critical Response Team
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">24/7 Emergency Repairs</h2>
            <p className="text-xl text-slate-300 max-w-3xl mb-12">
              Storms don&apos;t wait for business hours. Our rapid response teams are equipped to handle leak containment and structural stabilization at any hour, ensuring your assets are protected from escalating damage.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="tel:8005550199" className="bg-white text-navy px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3 shadow-[0_4px_0_rgba(255,255,255,0.2)]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (800) 555-0199
              </a>
              <Link href="/contact" className="bg-safety-orange text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-opacity-90 transition-all flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                Request Online
              </Link>
            </div>
          </div>
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 L100 0 L100 100 Z" fill="white" />
            </svg>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-surface text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-navy mb-12 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-navy mb-6">Ready to protect your investment?</h2>
            <p className="text-slate-600 text-lg mb-10">Contact our enterprise estimators today for a comprehensive site analysis and custom quote.</p>
            <Link href="/contact" className="bg-safety-orange text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-opacity-90 transition-all shadow-[0_4px_0_rgba(0,0,0,0.2)]">
              Contact Us Today
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
