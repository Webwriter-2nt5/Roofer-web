import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Gallery() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-white py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Project <span className="text-safety-orange uppercase text-5xl md:text-6xl block mt-2">Excellence</span>
              </h1>
              <p className="text-xl text-slate-200 leading-relaxed">
                A testament to durability and precision. Explore our portfolio of commercial landmarks and high-performance residential structures.
              </p>
            </div>
          </div>
          <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaRVsH998EaPlV_rgtPP7VnevUE6XuvKDgSVE0u8P_hqokWf0G5Wc0QyC2cuBSpXRDkYkTdtUEcMmaY738aKOFjOhiUpLKy3MqrEY7H475XD8jeRP3eX6yDod5vfVAfMCy8s3KfoumZhWMVpZMcJH6xNYqZeD0WIbGT7LMC7Mj3seEMYGc1G3w3hWqYu08Oh8PdDPKlPuf9liOnUPWKHpW7mb79DHvuN2ewWKQo_d3ldvk16SBHsJnDf0UeyfHqn-vQWP2Zz-d5qLB')] bg-cover bg-center opacity-20"></div>
        </section>

        {/* Featured Project */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLa0Bsx4yu4-x7RG-2rekzto9acw9FEqXr8r-kt41jxnNJxz88xO3-olrK6u5QJZSKAzDbESA7-JVVd51uGha_N8JLBMp2oYigf_Hy77UFz4o6dvIXqJDqpwMMARviq2Neo1wLTL-XWgO0ErugTC2SJXu-_-2goWEzYx5DqWEi_mXQWuLrSTY1uj3VJLpZ0vZW_qhAH53Y8SpruU8ogZRrx_vS7Fxsa_xM8NxGEuOos1gxzB8s7TtGmHpzXAwdD2SmCSo7RhyASUTJ" 
                alt="Logistics Hub Alpha" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <span className="text-safety-orange font-bold uppercase tracking-widest text-sm mb-4 block">Featured Commercial</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-6">Logistics Hub Alpha</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                An 850,000 sq. ft. installation featuring advanced thermal insulation and a reinforced single-ply membrane designed to withstand extreme coastal winds. Completed 15 days ahead of schedule.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-navy font-bold">
                  <svg className="h-5 w-5 text-safety-orange" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Location: Port of Houston
                </li>
                <li className="flex items-center gap-3 text-navy font-bold">
                  <svg className="h-5 w-5 text-safety-orange" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Material: 80-mil TPO Membrane
                </li>
              </ul>
              
              <Link href="#" className="bg-navy text-white px-8 py-4 rounded-sm font-bold hover:bg-slate-800 transition-all inline-block shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                View Full Case Study
              </Link>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">Portfolio Grid</h2>
              <p className="text-slate-600 mb-10">Filter our recent works by sector and scope.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-navy text-white px-6 py-2 rounded-sm font-bold">All Projects</button>
                <button className="bg-white text-navy border border-slate-300 px-6 py-2 rounded-sm font-bold hover:border-navy transition-colors">Commercial</button>
                <button className="bg-white text-navy border border-slate-300 px-6 py-2 rounded-sm font-bold hover:border-navy transition-colors">Residential</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Skyline Corporate Center", location: "Chicago, IL", category: "Commercial", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHK68biP19fvZd3itmgwSWw_gvnQOFna1viyLRxjX7hev2gEGXZsC5FkRhWPBkSh3jLkfwuZwhPERLWzIDTjkbmve7ssrderJi9vMFJiYf9VnDdq0gmRp1zSd75Gdy8r05qPbwCpxK4AcRnUqjg2nP04DSzI-e2fabJvyABVV4F2tLuLJV7iCPndrsz1lO-N6HO03QqZEJoHhhh3jnmvsQsj1AQvRThggEBofKnAjG5J3VJiS3BZoxKnjSaDtXU1qiANDHUUfNenll" },
                { title: "The Ridge Estate", location: "Aspen, CO", category: "Residential", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjs0e0GeoVYkxW8EnsjoTxG5wVnJDJzo2q5x0PWCDRxEbnuP1O7-1CRii_6gC7HGuuB8mlHkaWKnxyiKU39eLA2cnKS0_NRilTtySbocztjZnsSbJ-PUNpFQ3_heJH5rvWwC-ymOzHUHa9FvH_fQ6IoCbV-obNmJGxdAy9SYugX8rIV1X1wCZaq_e8Zk6INMoLkZk1lqhJJ1Mk5Ku7bXdicxWL5rDvvE66O6p248v2SlXbOFkKFU11b9pcgGFI_GsutqUg9R-ruKMw" },
                { title: "Amazon Logistics Hub", location: "Dallas, TX", category: "Commercial", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLoEG-rZjikEINnXBzMdjeyV4IomMBQU0c_Ei-tDuw8kwtg0GwI_XQxRPpukYP2N5QLNCndl82VB_aVGcCW4y7ComHr_gNhiAxm1KVkbBcBJM26UQWF8-A-tuIH9Ot1-o9-OJw27c_quVqMbApx277TR4TO6y_ipukJJx_iIKN2nfxBSsfU_nyqBT8_X_yAqoE1nE47GQdX-LVu6FgAxIfWhuFbG8Q6QWE5eJKZbtkN4uXqQquA2FkLrn1wteVeTzlEY2F_YjGFiL3" },
                { title: "Summit Modern Living", location: "Austin, TX", category: "Residential", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvCBr_tH2eX2DSomtICqvW6Cbc6mFTG0w6Out5LkXkALuaNjCsjB73-CwTTZCLM6EKBHd1vpaz7O3gOiwJ8yyYn_eh68lsDFlu4xW8VTvh5plbmgDbsG3iO-8LvpuJAGgqjRj8W7vG6sPLC9sCnO2p-bvLSFNbRWnIkRdkkH-r6sxNJNjDWk6Cr5IvYa0mUPdkMrllnsjkpkrbtH_dbDS7GCloW7XJJwHWzAK6e6K7gHOEB_O_mpx4vy1OFknIUWSRLO5PUz9ZquZi" },
                { title: "Metro Tech Center", location: "Phoenix, AZ", category: "Commercial", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDn_dByL_fCB3hZ11DHpcSLidNm3IqBtnAOIYOW19tiuKEJAzRixMyVm7-OZP-VdCrLrM27FfoIJA1hWAYVymnnmRz3Onptn2d1CZLIFBIdwcR2_OYScw_pHN35e9NNsuChVpi4HYzt_CEHC4qBEz5fxscqG1_D09Ymf8aXxqZL-UX1aKRn3pnP3CJboAG3ambNO7dQvxTZ5sLxG09wv9j8fYr9tQRv_v-Z3QAzRxCyM7To37x9bO1CUvbwPVAWyy1F0FUuVGlI1Ms" },
                { title: "Pine Valley Manor", location: "Greenwich, CT", category: "Residential", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPTCPWFaDSAke1s1ep4wGKkokvhyieVlXyUQu02t7KCWv5d_Q-H6D3u4PBsfzGXqOIrBfXaNrKRjlTJkVFlkOtx8wiDHUtG9h6AXdWw4kpTA1bbGcbyD_BbCF1h6MlD3OemOQgCX8htKbXSL7C5AWj5ka43ConI8PMBBIa3rk9GMKssbi1p85dchoLSB2F3DpZH2mjtG0giPb5DDkXJAi7_dfUbkopFrRe7ZePqvj_GbOa3bElPsy3rBFLby2FXtzCVcr821-WweKr" }
              ].map((project, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="overflow-hidden rounded-lg mb-4 bg-white border border-slate-200 shadow-sm group-hover:shadow-lg transition-all duration-300">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-navy mb-1 group-hover:text-safety-orange transition-colors">{project.title}</h4>
                  <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{project.location} • {project.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Build With Integrity */}
        <section className="py-20 bg-navy text-white text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Build With Integrity</h2>
            <p className="text-xl text-slate-300 mb-12">
              Whether it&apos;s a massive commercial facility or your family home, we apply the same industrial-grade standards to every project.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact" className="bg-safety-orange text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-opacity-90 transition-all shadow-[0_4px_0_rgba(0,0,0,0.2)]">
                Start Your Project
              </Link>
              <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-sm font-extrabold text-xl hover:bg-white hover:text-navy transition-all">
                Download Brochure
              </button>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-10 left-10"><svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg></div>
            <div className="absolute bottom-10 right-10"><svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 4.908-3.067 9.126-7.403 10.796a.75.75 0 01-.594 0C5.633 16.126 2.566 11.908 2.566 7c0-.68.056-1.35.166-2.001zm7.5 1.5a.75.75 0 01.75.75v3.25a.75.75 0 01-1.5 0v-3.25a.75.75 0 01.75-.75zM10 13a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
