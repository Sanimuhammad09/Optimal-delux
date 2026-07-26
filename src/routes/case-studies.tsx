import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/case-studies')({
  component: CaseStudies,
})

function CaseStudies() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative py-section-padding-desktop bg-surface-container-low overflow-hidden">
        <div className="max-w-max-width mx-auto px-gutter relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block font-label-md text-label-md text-primary border border-primary px-4 py-1 rounded-full mb-6">
              IMPACT REPORT 2024
            </span>
            <h1 className="font-display-lg text-display-lg mb-6 text-on-background">
              Cultivating Success: Real Stories of{' '}
              <span className="text-primary">Sustainable Growth</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Discover how our strategic agricultural interventions and modern
              efficiency solutions have transformed local communities and
              empowered farmers across the region.
            </p>
          </div>
        </div>
        {/* Decorative atmospheric element */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none"></div>
      </section>

      {/* Case Studies Bento Grid */}
      <section className="py-section-padding-desktop bg-surface">
        <div className="max-w-max-width mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Feature Case Study: Large Card */}
            <div className="md:col-span-8 bg-surface-container-lowest border border-surface-variant rounded-lg overflow-hidden flex flex-col md:flex-row lux-shadow transition-all card-hover group">
              <div className="md:w-1/2 relative min-h-[320px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBY-wmsVGp6Qq5xsttuvl8l3BSM1Zx4tnWTkU18WzPlWPfvJTEJ4sq60xAgAOULw3a_PfnkgHwtq4LVK7F_yn8vbeJO_8FPdphP-loFgofji1-vc2TGK1JxPtjJS96K2xjwLXuQSOODzWfZhbT14RXUpFx1MZqi4JTkxkI1-MQ7VNTWOh9bYmKbBJyNoKm1WLQ5vcZ2i1H7pv_4Xq20agV85kIZl9F-xilpdwlvwnskoTwrHtdz7aOTVrAZmy9dIn-wv08wsLI5wsc')",
                  }}
                ></div>
              </div>
              <div className="md:w-1/2 p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label-md text-label-md text-secondary">
                      PROJECT 001
                    </span>
                    <span className="w-8 h-[1px] bg-outline-variant"></span>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      KILIMO BORA INITIATIVE
                    </span>
                  </div>
                  <h3 className="font-headline-lg text-headline-lg mb-4 text-on-background">
                    Scaling Smallholder Productivity in Western Plains
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                    Implementing a full-cycle supply chain optimization for 500+
                    small-scale farmers, integrating modern irrigation and soil
                    management techniques.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-surface-variant pt-6">
                  <div>
                    <p className="font-display-lg text-headline-lg text-primary mb-1">
                      215%
                    </p>
                    <p className="font-label-md text-[12px] uppercase tracking-wider text-on-surface-variant">
                      Yield Increase
                    </p>
                  </div>
                  <div>
                    <p className="font-display-lg text-headline-lg text-primary mb-1">
                      $4.2M
                    </p>
                    <p className="font-label-md text-[12px] uppercase tracking-wider text-on-surface-variant">
                      Community Revenue
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Case Study 1 */}
            <div className="md:col-span-4 bg-surface-container-lowest border border-surface-variant rounded-lg p-8 lux-shadow transition-all card-hover flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-primary-container/20 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary">eco</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">
                  Sustainable Dairy Cooperative
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Modernizing cold-chain logistics for remote dairy farmers,
                  reducing waste and increasing market access by 300%.
                </p>
              </div>
              <div className="bg-surface-container p-6 rounded">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Income Growth
                  </span>
                  <span className="font-headline-md text-primary">+85%</span>
                </div>
                <div className="w-full bg-outline-variant h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>

            {/* Side Case Study 2 */}
            <div className="md:col-span-4 bg-surface-container-lowest border border-surface-variant rounded-lg p-8 lux-shadow transition-all card-hover flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-secondary-container/20 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-secondary">
                    water_drop
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">
                  Solar-Powered Irrigation
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Replacing diesel pumps with sustainable solar solutions for
                  year-round vegetable production in arid regions.
                </p>
              </div>
              <div className="bg-surface-container p-6 rounded">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    Cost Reduction
                  </span>
                  <span className="font-headline-md text-primary">60%</span>
                </div>
                <div className="w-full bg-outline-variant h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>

            {/* Medium Case Study: Centered Content */}
            <div className="md:col-span-8 bg-tertiary text-on-tertiary border border-outline rounded-lg overflow-hidden relative group">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-fixed-dim/40 via-transparent to-transparent"></div>
              </div>
              <div className="relative z-10 p-12 flex flex-col md:flex-row items-center gap-10">
                <div className="w-full md:w-1/3">
                  <div className="aspect-square rounded-full border-[12px] border-tertiary-container/50 overflow-hidden">
                    <img
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb4rpltVtcRAGdr8D898CKRQ1oRKIBNaHYV57BfwFXvfE-Ox81_ND0O8QiBEb1v_CHprthIiuAtmyXTMQ9mt7hN0hmmvRtN2RIGtRFmA8gShJBRSLqpOD1gDOxR-zJ6YS3cokprJFwAuZTZvfNbIRWYZDD1yMDwd7F3r2kA03b_2d1ZNBh7jOxKd91rY_u2tVYwKJAZ3sM2wMZz_wNnAy8uewhlyYS9c8-OKjNzm1OX2h-PaVrbxTeYN-1AQ-1ZDOnoMpVt3IxwAg"
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <span className="font-label-md text-label-md text-primary-fixed-dim mb-4 block">
                    EXECUTIVE SPOTLIGHT
                  </span>
                  <blockquote className="font-headline-lg text-headline-lg italic mb-6">
                    "Optimal Delux didn't just provide equipment; they provided a
                    roadmap for our entire village to achieve financial
                    independence."
                  </blockquote>
                  <div>
                    <p className="font-label-md text-label-md font-bold text-surface-container-lowest">
                      Sarah J. Mwangi
                    </p>
                    <p className="font-label-md text-label-md text-tertiary-fixed-dim">
                      Chairperson, Unity Farming Collective
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-section-padding-desktop bg-inverse-surface text-surface-container-lowest">
        <div className="max-w-max-width mx-auto px-gutter grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="font-display-lg text-display-lg text-primary-fixed-dim mb-2">
              12k+
            </p>
            <p className="font-label-md text-label-md uppercase tracking-widest text-outline-variant">
              Farmers Impacted
            </p>
          </div>
          <div>
            <p className="font-display-lg text-display-lg text-primary-fixed-dim mb-2">
              85%
            </p>
            <p className="font-label-md text-label-md uppercase tracking-widest text-outline-variant">
              Income Increase
            </p>
          </div>
          <div>
            <p className="font-display-lg text-display-lg text-primary-fixed-dim mb-2">
              450
            </p>
            <p className="font-label-md text-label-md uppercase tracking-widest text-outline-variant">
              New Cooperatives
            </p>
          </div>
          <div>
            <p className="font-display-lg text-display-lg text-primary-fixed-dim mb-2">
              1.2M
            </p>
            <p className="font-label-md text-label-md uppercase tracking-widest text-outline-variant">
              Trees Planted
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-section-padding-desktop bg-surface-container-lowest">
        <div className="max-w-max-width mx-auto px-gutter text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-background">
            Partners in Growth
          </h2>
        </div>
        <div className="max-w-max-width mx-auto px-gutter overflow-hidden flex justify-between items-center grayscale opacity-60 gap-12 flex-wrap">
          <div className="h-12 w-32 bg-surface-variant/50 rounded flex items-center justify-center font-bold text-on-surface-variant">
            AGRI-GLOBAL
          </div>
          <div className="h-12 w-32 bg-surface-variant/50 rounded flex items-center justify-center font-bold text-on-surface-variant">
            ECO-VILLAGE
          </div>
          <div className="h-12 w-32 bg-surface-variant/50 rounded flex items-center justify-center font-bold text-on-surface-variant">
            SUSTAIN-CO
          </div>
          <div className="h-12 w-32 bg-surface-variant/50 rounded flex items-center justify-center font-bold text-on-surface-variant">
            FARM-TECH
          </div>
          <div className="h-12 w-32 bg-surface-variant/50 rounded flex items-center justify-center font-bold text-on-surface-variant">
            GROWTH-FUND
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section-padding-desktop">
        <div className="max-w-max-width mx-auto px-gutter">
          <div className="bg-primary rounded-xl p-12 text-center text-on-primary relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-headline-lg text-headline-lg mb-6">
                Ready to Create Your Own Success Story?
              </h2>
              <p className="font-body-lg text-body-lg mb-10 opacity-90">
                Join the ranks of thousands of successful farmers and business
                owners who have optimized their operations with our bespoke
                agricultural consulting and management services.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link to="/contact" className="bg-surface text-primary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-opacity-90 transition-all">
                  Start a Partnership
                </Link>
                <Link to="/sustainability" className="border border-surface text-surface px-8 py-4 rounded-full font-label-md text-label-md hover:bg-surface/10 transition-all">
                  Download Full Impact Report
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
