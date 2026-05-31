import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-white py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Integrity in Every <span className="text-safety-orange uppercase">Shingle and Weld.</span>
              </h1>
              <p className="text-xl text-slate-200 leading-relaxed">
                Secure your investment with our industrial-grade roofing solutions. From emergency repairs to full-scale installations, we provide the stability your business depends on.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHzu4WYcdIHo-LGstPhfPz60yj4W_cuTjYxhht41Kqyg3tTf67E6ioBn5bl1IHmPN9-CYvQ8P3V_ViPOW-GRgJKtR8c0rCkcz0OfqNhJ2KBWdkv-XJD7ufOltYnsEMxy6gnog5pVGNzD1WIAyGiv-2DSSVpC6VU0EuChSu80AnAoNYUHHEnC9dTWWfJLrUyhtk1BFtM26VUvXXD0AQmU3YrlFS0vWZ_5thhB1iz-mJMeh4XYpm-5R10CsLAZ_qryE6gaVUFkRJeXTx')] bg-cover bg-center opacity-10"></div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-extrabold text-navy mb-8">Contact Information</h2>
              <p className="text-slate-600 text-lg mb-12">
                Our expert team is standing by to provide technical consultation and rapid-response estimates for your commercial or residential property.
              </p>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="bg-surface p-4 rounded-sm text-safety-orange border border-slate-100 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy text-lg mb-1 uppercase tracking-tight">Phone Support</h4>
                    <p className="text-2xl font-bold text-safety-orange">+1 (800) 555-ROOF</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="bg-surface p-4 rounded-sm text-safety-orange border border-slate-100 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy text-lg mb-1 uppercase tracking-tight">Main Headquarters</h4>
                    <p className="text-slate-600">4200 Industrial Way, Suite 100<br />Chicago, IL 60601</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="bg-surface p-4 rounded-sm text-safety-orange border border-slate-100 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy text-lg mb-1 uppercase tracking-tight">Direct Email</h4>
                    <p className="text-slate-600 font-bold">contracts@industrial-roofing.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-16 bg-navy p-8 rounded border-b-4 border-safety-orange relative overflow-hidden">
                <div className="relative z-10 flex items-center gap-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-safety-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <div>
                    <h4 className="text-white font-extrabold text-lg">Serving Greater Chicago & Tri-State</h4>
                    <p className="text-slate-400 text-sm tracking-wider uppercase font-bold">Priority dispatch available 24/7</p>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-10 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAiy3367gbB28fmYrVFg01C6BJalSRmlqRxGh1x1X19j9GtjTxG9A7LwE4p-8KL8hJIfFOBLXAdBh43oFXGUf8cBD6zBNd1R52gY0jox0nqLUaUt-JzIIkqrR-H6Fyhzn6dZtKeTFyoF-Htgz22RPmubzEPXRboPhg5pQFVnJPdFGQzMx_Z8c6cyKDl-SohsR5nOQYyFxfxD95NWu_yty6Ljn3tLEfMOZ0PLM9FAJmjDMumYffonqskYtrBUAF7OBhGdJJWqjXizRLw')] bg-cover bg-center"></div>
              </div>
            </div>

            {/* Quote Form */}
            <div className="bg-surface p-10 rounded-lg border border-slate-200 shadow-xl relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-safety-orange opacity-5 transform translate-x-12 -translate-y-12 rounded-full"></div>
              <h3 className="text-2xl font-extrabold text-navy mb-8">Request a Professional Quote</h3>
              
              <form className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white border-2 border-slate-200 p-4 rounded-sm focus:border-safety-orange focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">Email Address</label>
                  <input type="email" className="w-full bg-white border-2 border-slate-200 p-4 rounded-sm focus:border-safety-orange focus:outline-none transition-colors" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">Service Type</label>
                  <select className="w-full bg-white border-2 border-slate-200 p-4 rounded-sm focus:border-safety-orange focus:outline-none transition-colors appearance-none">
                    <option>Commercial Flat Roof Replacement</option>
                    <option>Residential Roof Repair</option>
                    <option>Industrial Coating System</option>
                    <option>Emergency Leak Response</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-widest mb-2">Project Details</label>
                  <textarea rows={4} className="w-full bg-white border-2 border-slate-200 p-4 rounded-sm focus:border-safety-orange focus:outline-none transition-colors" placeholder="Describe your facility and roofing needs..."></textarea>
                </div>
                <button type="button" className="w-full bg-safety-orange text-white py-5 rounded-sm font-extrabold text-xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-3 shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                  Submit Request 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                <p className="text-center text-slate-500 text-sm italic">Response guaranteed within 24 business hours.</p>
              </form>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 bg-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-navy text-center mb-16 underline decoration-safety-orange decoration-4 underline-offset-8">Contractor FAQs</h2>
            
            <div className="space-y-6">
              {[
                { 
                  q: "Are you fully insured for industrial sites?", 
                  a: "Yes. We carry 0M in General Liability and comprehensive Workers' Comp coverage specifically rated for high-elevation industrial projects. Certificates of Insurance (COI) are provided with every quote." 
                },
                { 
                  q: "What is your emergency response time?", 
                  a: "For critical structural failures or massive leaks in commercial facilities, we guarantee an on-site technician within 4 hours for clients within our primary service radius." 
                },
                { 
                  q: "Do you offer warranties on repairs?", 
                  a: "Absolutely. We provide a 5-year workmanship warranty on minor repairs and up to a 25-year manufacturer-backed NDL (No Dollar Limit) warranty on full replacements." 
                },
                { 
                  q: "Can work proceed during facility hours?", 
                  a: "We specialize in 'zero-interruption' industrial roofing. Our teams can work in shifts, including nights and weekends, to ensure your business operations never cease during construction." 
                }
              ].map((faq, idx) => (
                <div key={idx} className="bg-white p-8 rounded-lg border border-slate-200 hover:border-safety-orange transition-colors group">
                  <h4 className="text-xl font-extrabold text-navy mb-4 flex gap-4 items-start">
                    <span className="text-safety-orange mt-1">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                    {faq.q}
                  </h4>
                  <p className="text-slate-600 leading-relaxed ml-10">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Logos */}
        <section className="py-16 bg-navy text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center gap-4 group opacity-70 hover:opacity-100 transition-opacity">
              <div className="text-safety-orange group-hover:scale-110 transition-transform">
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <span className="font-bold text-xs uppercase tracking-widest text-center">GAF Master Certified</span>
            </div>
            <div className="flex flex-col items-center gap-4 group opacity-70 hover:opacity-100 transition-opacity">
              <div className="text-safety-orange group-hover:scale-110 transition-transform">
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-bold text-xs uppercase tracking-widest text-center">OSHA Compliant</span>
            </div>
            <div className="flex flex-col items-center gap-4 group opacity-70 hover:opacity-100 transition-opacity">
              <div className="text-safety-orange group-hover:scale-110 transition-transform">
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
                </svg>
              </div>
              <span className="font-bold text-xs uppercase tracking-widest text-center">BBB A+ Rated</span>
            </div>
            <div className="flex flex-col items-center gap-4 group opacity-70 hover:opacity-100 transition-opacity">
              <div className="text-safety-orange group-hover:scale-110 transition-transform">
                <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.704a2 2 0 011.94 1.515l.604 2.417a9.896 9.896 0 010 4.136l-.604 2.417A2 2 0 0118.704 22H5.296a2 2 0 01-1.94-1.515l-.604-2.417a9.896 9.896 0 010-4.136l.604-2.417A2 2 0 015.296 10H10m4-8l2 4m0 0l2 4m-2-4H8m4-4L9 6m0 0L7 10" />
                </svg>
              </div>
              <span className="font-bold text-xs uppercase tracking-widest text-center">NRCA Member</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
