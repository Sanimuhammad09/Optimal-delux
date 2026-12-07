import { createFileRoute, Link } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'
import { BRAND, getWhatsAppUrl } from '~/data/brand'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

function ServicesPage() {
  return (
    <motion.main initial="hidden" animate="visible" className="bg-background">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-surface">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-max-width mx-auto px-4 sm:px-gutter relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7">
            <motion.span
              variants={fadeInUp}
              className="inline-block font-label-md text-xs text-primary bg-primary-fixed px-3.5 py-1.5 rounded-full uppercase tracking-widest mb-4"
            >
              {BRAND.shortName} Solutions
            </motion.span>
            <motion.h1
              variants={fadeInUp}
              className="font-bold text-3xl sm:text-5xl text-on-surface mb-6 leading-tight"
            >
              Empowering Modern Food Systems Across Nigeria
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg text-on-surface-variant mb-8 max-w-2xl leading-relaxed"
            >
              {BRAND.name} delivers integrated agricultural engineering,
              molecular soil diagnostics, outgrower management, and cold-chain
              market access—built for commercial estates, cooperatives, and
              public-sector partners.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="bg-primary text-on-primary px-7 py-3.5 rounded-lg font-bold text-sm hover:bg-primary-container transition-colors inline-flex items-center gap-2"
              >
                <span>Request a Consultation</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href={getWhatsAppUrl(
                  'Hello Optimal Delux Limited, I would like to discuss your agricultural services.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-primary text-primary px-7 py-3.5 rounded-lg font-bold text-sm hover:bg-primary/5 transition-colors"
              >
                Chat via WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/60 aspect-[4/3]">
              <img
                src="/images/female_agronomist.webp"
                alt="Optimal Delux agronomist inspecting greenhouse crops with precision analytics"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Core Competencies Bento Grid */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="text-center mb-14">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-3">
              Our Core Competencies
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Agricultural Advisory */}
            <div className="md:col-span-7 bg-white p-8 sm:p-10 border border-outline-variant rounded-xl card-hover lux-shadow flex flex-col justify-between">
              <div>
                <span
                  className="material-symbols-outlined text-primary text-5xl mb-4"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  agriculture
                </span>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Agricultural Advisory &amp; Farm Scaling
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  Strategic consulting for commercial farms, development
                  programs, and state agricultural initiatives—combining soil
                  science, crop rotation design, and solar-powered irrigation.
                </p>
              </div>
              <ul className="space-y-3 text-sm sm:text-base">
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  Molecular Soil Analysis &amp; Nutritional Profiling
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  Solar Irrigation &amp; Mechanized Yield Optimization
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  Climate-Resilient Seed &amp; Crop Stewardship
                </li>
              </ul>
            </div>

            {/* Market Access */}
            <div className="md:col-span-5 bg-primary text-on-primary p-8 sm:p-10 rounded-xl flex flex-col justify-between overflow-hidden relative shadow-lg">
              <div className="relative z-10">
                <span
                  className="material-symbols-outlined text-primary-fixed text-5xl mb-5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  public
                </span>
                <h3 className="font-headline-md text-headline-md mb-3">
                  Outgrower &amp; Market Access
                </h3>
                <p className="opacity-90 leading-relaxed mb-8">
                  Connecting rural cooperatives and commercial growers across
                  Nigeria to reliable processors, certified off-take contracts,
                  and export-grade quality standards.
                </p>
                <Link
                  to="/contact"
                  className="bg-white text-primary font-bold text-sm px-6 py-3 rounded-full hover:bg-primary-fixed transition-colors inline-flex items-center gap-2 w-fit"
                >
                  <span>Explore Market Access</span>
                  <span className="material-symbols-outlined text-[18px]">
                    open_in_new
                  </span>
                </Link>
              </div>
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>

            {/* Ag-Tech Innovation Hub */}
            <div className="md:col-span-12 relative overflow-hidden rounded-xl min-h-[420px] sm:min-h-[460px] group shadow-lg">
              <img
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Optimal Delux Agricultural Innovation Laboratory"
                loading="lazy"
                decoding="async"
                src="/images/modern_lab.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#002807]/95 via-[#00450d]/85 to-[#00450d]/40 flex flex-col justify-center p-6 sm:p-12 text-white">
                <div className="max-w-xl">
                  <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                    OPTIMAL DELUX INNOVATION HUB
                  </span>
                  <h3 className="font-bold text-2xl sm:text-4xl mb-4">
                    Ag-Tech &amp; Soil Laboratory Solutions
                  </h3>
                  <p className="text-white/90 mb-8 leading-relaxed text-sm sm:text-base">
                    Our Abuja laboratory and IoT field sensor networks transform
                    live moisture, nutrient, and drone imagery into clear
                    agronomic decisions for farm managers.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-fixed">
                        sensors
                      </span>
                      <div>
                        <p className="font-bold">IoT Field Sensors</p>
                        <p className="text-sm text-white/80">
                          Real-time moisture &amp; microclimate telemetry
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-fixed">
                        monitoring
                      </span>
                      <div>
                        <p className="font-bold">Predictive Yield AI</p>
                        <p className="text-sm text-white/80">
                          Early pest alerts &amp; harvest forecasting
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology & Service Pillars */}
      <section className="py-16 md:py-24">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/3 lg:sticky lg:top-28">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
                Our Methodology
              </h2>
              <p className="text-on-surface-variant mb-6 leading-relaxed">
                A structured four-phase delivery framework ensuring measurable
                yield gains and environmental stewardship.
              </p>
              <div className="space-y-3">
                {[
                  {
                    step: '01. Discovery & Soil Audit',
                    desc: 'Comprehensive baseline soil, water, and site assessment.',
                    active: true,
                  },
                  {
                    step: '02. Engineering Roadmap',
                    desc: 'Custom irrigation, mechanization, and input design.',
                    active: false,
                  },
                  {
                    step: '03. Field Implementation',
                    desc: 'Active agronomic supervision and sensor deployment.',
                    active: false,
                  },
                  {
                    step: '04. Off-Take & Scale',
                    desc: 'Post-harvest storage, grading, and market integration.',
                    active: false,
                  },
                ].map((phase) => (
                  <div
                    key={phase.step}
                    className={`p-4 rounded-lg border-l-4 shadow-sm ${
                      phase.active
                        ? 'bg-surface-container border-primary'
                        : 'bg-surface border-outline-variant hover:border-primary transition-colors'
                    }`}
                  >
                    <p
                      className={`font-bold ${
                        phase.active ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {phase.step}
                    </p>
                    <p className="text-sm text-on-surface-variant">
                      {phase.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: 'psychology',
                  title: 'Strategic Agronomy',
                  desc: 'Tailored crop selection, fertilization schedules, and water management matched to local soil profiles.',
                },
                {
                  icon: 'inventory_2',
                  title: 'Supply & Cold-Chain',
                  desc: 'Integrated storage, aggregation hubs, and transport logistics that minimize post-harvest spoilage.',
                },
                {
                  icon: 'verified',
                  title: 'Quality Assurance',
                  desc: 'Laboratory testing and traceability protocols ensuring produce meets commercial and export benchmarks.',
                },
                {
                  icon: 'payments',
                  title: 'Agri-Finance Enablement',
                  desc: 'Structuring cooperative credit access, input financing, and crop-risk mitigation with partner institutions.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-8 bg-white border border-outline-variant rounded-xl card-hover lux-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
                    <span className="material-symbols-outlined text-primary">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-inverse-surface py-16 md:py-24">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter text-center">
          <h2 className="font-bold text-3xl sm:text-5xl text-white mb-5">
            Ready to Optimize Your Agricultural Output?
          </h2>
          <p className="text-base sm:text-lg text-surface-variant max-w-2xl mx-auto mb-10">
            Work with {BRAND.name} to modernize your estate, cooperative, or
            agribusiness value chain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-primary text-on-primary font-bold px-9 py-4 rounded-full hover:bg-primary-container transition-all shadow-lg"
            >
              Contact Our Experts
            </Link>
            <Link
              to="/case-studies"
              className="border border-white/70 text-white font-bold px-9 py-4 rounded-full hover:bg-white hover:text-primary transition-all"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
