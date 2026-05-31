import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-white py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight tracking-tight">
              Engineered for Integrity.<br />
              <span className="text-safety-orange uppercase">Built to Last.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-4xl mx-auto leading-relaxed">
              For over two decades, Industrial Integrity Roofing has set the standard for heavy-duty commercial and industrial roofing solutions across the nation.
            </p>
          </div>
          <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAzIeq-tdhYR-Xp94QlTq5EtxXmIIGJpmWb3axsHhFVB-67GE6BcV_neBzIeBxBigj5ItmJxp1zzoOGtJxFc-eGxbosb9xc6PiNTjRPUmriEJ7-No6Kf4WjRV0h6N_RY5Ge5HtlxCsXVuf5DWd9M81fh61vWCwAyNOn7jxaY4CwtOBXII_O7zj7QWGRTKgOZfjxk8ec1wo8Y9TLhb-lmyZxpWKCrTLrG8wCYmedewwxFdA1mGJK0gSOtPN2IsW1T0H_bxXRQ2CVx56z')] bg-cover bg-center opacity-10"></div>
        </section>

        {/* Legacy Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-safety-orange font-bold uppercase tracking-widest text-sm mb-4 block">Our Legacy</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-8">20+ Years of Industrial Excellence</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Founded in 2004, Industrial Integrity Roofing began with a single mission: to provide the heavy industry sector with roofing solutions that surpass standard building codes. What started as a local contracting firm has evolved into a nationwide leader in complex industrial roofing systems.
                </p>
                <p>
                  Our journey is defined by the projects that others deemed too difficult. From massive logistics hubs to sensitive chemical processing plants, we have consistently delivered structural stability where it matters most.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                <div>
                  <div className="text-4xl font-extrabold text-navy mb-2">500+</div>
                  <div className="text-slate-500 font-bold uppercase tracking-wider text-sm">Projects Completed</div>
                </div>
                <div>
                  <div className="text-4xl font-extrabold text-navy mb-2">20M</div>
                  <div className="text-slate-500 font-bold uppercase tracking-wider text-sm">Sq Ft Installed</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd9Wb3hO1uQcuKmEiAu7nlHCpYlQb2sTbhVzWi3rNsExzwdKp1ppvD8-BqVY11kh8CdxuBfOjwavuiLHA5hL1kWYItAUcQHNza7lkxGZ4mxe0JfnOs_nAetgfn042jVzoB9Ubp7rq0Yt8dVNmSYLNjGLEtm2rsYUthpFompNQiKpR-RWG00VvImZPt2qOsD1zYaahRccJfxQ-0tZlVZXTnJQm1XRajSjDtQn86SDgjgcF-_o-FBlGVONbEjbvgZ6ZVQO_GjCDq4s1e" 
                alt="Industrial Project Execution" 
                className="rounded-lg shadow-2xl border-l-8 border-safety-orange"
              />
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Our Core Values</h2>
              <div className="h-1.5 w-24 bg-safety-orange mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Integrity", 
                  desc: "We believe in transparent contracts, honest assessments, and standing by our work long after the project is finished.",
                  icon: (
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.704a2 2 0 011.94 1.515l.604 2.417a9.896 9.896 0 010 4.136l-.604 2.417A2 2 0 0118.704 22H5.296a2 2 0 01-1.94-1.515l-.604-2.417a9.896 9.896 0 010-4.136l.604-2.417A2 2 0 015.296 10H10m4-8l2 4m0 0l2 4m-2-4H8m4-4L9 6m0 0L7 10" />
                    </svg>
                  )
                },
                { 
                  title: "Safety", 
                  desc: "Safety isn't a checkbox; it's our culture. We protect our workers and your assets with uncompromising rigor.",
                  icon: (
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )
                },
                { 
                  title: "Quality", 
                  desc: "Using only the highest-grade industrial materials and precision engineering to ensure structural longevity.",
                  icon: (
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )
                }
              ].map((value, idx) => (
                <div key={idx} className="bg-white p-10 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-center">
                  <div className="text-safety-orange flex justify-center mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-extrabold text-navy mb-4">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-10">
              <div className="flex items-center gap-3 font-bold text-navy uppercase tracking-widest text-xs">
                <span className="text-success text-xl">✓</span> OSHA Compliant
              </div>
              <div className="flex items-center gap-3 font-bold text-navy uppercase tracking-widest text-xs">
                <span className="text-success text-xl">✓</span> GAF Certified
              </div>
              <div className="flex items-center gap-3 font-bold text-navy uppercase tracking-widest text-xs">
                <span className="text-success text-xl">✓</span> ISO 9001
              </div>
              <div className="flex items-center gap-3 font-bold text-navy uppercase tracking-widest text-xs">
                <span className="text-success text-xl">✓</span> Bonded & Insured
              </div>
            </div>
          </div>
        </section>

        {/* Safety First */}
        <section className="py-24 bg-navy text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Safety First. No Exceptions.</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Our safety record is among the best in the construction industry. We maintain full OSHA compliance on every job site, utilizing state-of-the-art fall protection systems and rigorous on-site monitoring.
              </p>
              <ul className="space-y-4">
                {[
                  "Daily safety briefings and site inspections.",
                  "Mandatory 30-hour OSHA training for all field supervisors.",
                  "Advanced drone-assisted structural risk assessments."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="text-safety-orange text-xl mt-1">✓</span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800 p-8 rounded border-2 border-dashed border-slate-700 text-center relative">
              <div className="text-safety-orange mb-6 text-6xl font-bold">100%</div>
              <p className="text-white font-bold uppercase tracking-widest text-sm mb-4">Zero Incident Protocol</p>
              <p className="text-slate-400 text-sm">Our rigorous safety culture ensures every team member returns home safely and every facility remains secure during execution.</p>
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Leadership Team</h2>
                <p className="text-slate-600">The minds behind our structural integrity.</p>
              </div>
              <button className="hidden md:block bg-navy text-white px-6 py-3 rounded-sm font-bold hover:bg-slate-800 transition-all uppercase tracking-widest text-xs">
                VIEW ALL STAFF
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  name: "Marcus Thorne", 
                  role: "FOUNDER & CEO", 
                  bio: "30 years of industrial engineering expertise and a vision for durable infrastructure.",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAe007nZ5S-FrBoQREmmNCaHduAVlrGaDGsfty8C4uLEk4Sellt8oh8cBe2V3ZyOVorI2JhRP2PA0n3MLobJS6v_EcpYr08w00GSTvpL3BsnhWokVJoviCd0YNFpl-a5j_7aXxfVC-C-QLvZnszPi4MjR3TByXX9R8ketTgjmpWAikOKhh5JUkajkdkqfNaagp8RFN3Ke1GOCWhuw2VGKbxqqwyON46fHu8_c56fKrwGWgq40Nn5z36d93J_Wr2IWU9eVdy7sGY7kHV"
                },
                { 
                  name: "Sarah Jenkins", 
                  role: "COO", 
                  bio: "Specializing in operational logistics for nationwide multi-site roofing rollouts.",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAGRWY_CRwUx-2ENAUF4TznVVlHJBhlRjgRVspn8aN23O1bWhTHYsoqDzvckEtUpCj522Sddl0DPVmQIFDa_2iWESMfmucBnyjg9uVu8HEqfFg3RrxMmiX_zN3mRK8imjRp3WS_u35LJQbu70r7Rojn5kBfoEgZTA-YOzdsWPeXcvOQcETVLkqXZYSQSNgJ0V4vJReciln5pUPTZid-hrnWZzA61wcUUIAwmpWNcuxELI74mi-GEg7fzqRCcpE8jq4-EhfMYy1r4eN"
                },
                { 
                  name: "David Chen", 
                  role: "SAFETY DIRECTOR", 
                  bio: "Certified OSHA inspector ensuring zero-incident operations across all work zones.",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAL4v1f9AtmVkQg4xVh-KQva52g4fnLhaEnSdEK2pw2Yxi2fgdYqDP2RjogidXVoSKGozEbxsTlbUOzOa5aOdr5ZgBhasWj846VnDHF4jDbMGF83_TOJnELQHYOKD4Qn9UNHeqTDzGpDIwGT_zp51LJ6BbVDLsjt3HKOZyjFg8i_gQxaQz7zqymcDHVuJoB1KLtmrpZZufFiwEqSKFn7TlRo4ALQEN_6fqV4-CTPdEJlQYBexd131kaObIz_1j11wdZnovCf3X5jrdn"
                },
                { 
                  name: "Elena Rodriguez", 
                  role: "HEAD OF QUALITY", 
                  bio: "Architectural specialist focused on structural longevity and material science.",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBshe5iy3eY3l0lCGBby7usl77-SrtvJRfV8jZfGdpZ3ntI0VtxGXw3b5oHq-gMVPmVmVWAxL9n-x2pA2fayvYcrk3AIfdJx66OPZGn4ZVmuz3sGqOn72NizYNaRdAl5OUOtIbNz-64sn6auxBMYTu14w2ahq3umrva40XDxIvHJzUbV6ECnjxzHgOH8JV_609vQ9aJdOsdfXhkc1tfennx3h1CGP8DRnaB_yLi6fQrXeD3JpGGu_xoXnLs3rqDKgM7Clwh3goHo-tp"
                }
              ].map((member, idx) => (
                <div key={idx} className="group">
                  <div className="overflow-hidden rounded mb-6 bg-surface grayscale hover:grayscale-0 transition-all duration-500">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="h-80 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-xl font-extrabold text-navy mb-1 uppercase tracking-tight">{member.name}</h3>
                  <p className="text-safety-orange font-bold text-xs mb-4 tracking-widest">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
            
            <button className="block md:hidden mt-12 w-full bg-navy text-white px-6 py-4 rounded-sm font-bold shadow-[0_4px_0_rgba(0,0,0,0.2)]">
              VIEW ALL STAFF
            </button>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-surface text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-navy mb-6">Ready to secure your facility&apos;s future?</h2>
            <p className="text-slate-600 text-lg mb-10">Request a comprehensive structural assessment from our industrial experts today.</p>
            <Link href="/contact" className="bg-safety-orange text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-opacity-90 transition-all shadow-[0_4px_0_rgba(0,0,0,0.2)]">
              GET A QUOTE
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
