import { createFileRoute, Link } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '~/data/brand'

export const Route = createFileRoute('/about')({
  component: AboutPage,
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

const MILESTONES = [
  {
    year: '2014',
    title: 'Foundation in Nigeria',
    desc: 'Optimal Delux Limited was established with a clear mission: to modernize agricultural operations through practical engineering and agronomic integrity.',
    align: 'left' as const,
  },
  {
    year: '2018',
    title: 'Northern & Central Expansion',
    desc: 'Expanded outgrower operations across Kaduna, Kano, and Abuja, introducing mechanized planting and structured commodity logistics.',
    align: 'right' as const,
  },
  {
    year: '2021',
    title: 'The Verdant Sustainability Pivot',
    desc: 'Launched our solar-powered irrigation program and climate-resilience partnerships to cut diesel reliance and regenerate degraded soils.',
    align: 'left' as const,
  },
  {
    year: 'Today',
    title: 'Precision Agronomy & R&D',
    desc: 'Operating our Abuja soil laboratory, drone surveillance fleet, and AI yield forecasting platform serving 50,000+ partner farmers across 15+ states.',
    align: 'right' as const,
  },
]

function AboutPage() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="bg-surface text-on-surface font-body-md"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-gutter bg-surface">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-block font-label-md text-xs uppercase tracking-[0.2em] text-primary bg-primary-fixed px-3.5 py-1.5 rounded-full mb-5">
              About {BRAND.name}
            </span>
            <h1 className="font-bold text-3xl sm:text-5xl text-primary mb-6 leading-tight">
              Pioneering Efficiency with Quiet Confidence.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
              From our Abuja headquarters and Kano regional hub, {BRAND.name}{' '}
              bridges traditional farming resilience with modern laboratory
              science, smart irrigation, and dependable market access.
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                <span className="material-symbols-outlined">
                  shield_with_heart
                </span>
                <span>Trust-First Approach</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                <span className="material-symbols-outlined">trending_up</span>
                <span>Scalable Growth</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="bg-primary text-on-primary px-6 py-3.5 rounded-lg font-bold text-sm hover:bg-primary-container transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Our Services</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <Link
                to="/contact"
                className="border border-primary text-primary px-6 py-3.5 rounded-lg font-bold text-sm hover:bg-primary/5 transition-colors"
              >
                Meet Our Team
              </Link>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="relative">
            <div className="aspect-[4/3] bg-surface-container-high rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/60">
              <img
                src="/images/farmers_community.webp"
                alt="Optimal Delux team working directly with Nigerian smallholder farmers"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 glass-card p-5 rounded-xl border border-outline-variant shadow-lg sm:max-w-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                Our Reach Across Nigeria
              </p>
              <p className="text-xl font-extrabold text-primary">
                240+ Agribusiness Projects Delivered
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Mission & Values (Bento Grid) */}
      <section className="bg-surface-container-low py-16 md:py-24 px-4 sm:px-gutter">
        <motion.div
          className="max-w-max-width mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeInUp} className="text-center mb-14">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Values That Drive {BRAND.shortName}
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Our foundation is built on four core pillars ensuring every
              hectare, farm block, and cooperative partnership delivers lasting
              value.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              variants={fadeInUp}
              className="md:col-span-2 bg-white p-8 sm:p-10 rounded-2xl border border-outline-variant flex flex-col justify-between lux-shadow"
            >
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-4">
                  verified_user
                </span>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Operational Excellence
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  We believe in doing things right the first time. From input
                  procurement to harvest cold-chain logistics, our systems
                  eliminate bottlenecks and protect farm profitability.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-xs font-bold uppercase tracking-wider">
                  Reliability
                </span>
                <span className="px-4 py-1.5 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-xs font-bold uppercase tracking-wider">
                  Precision
                </span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-primary text-on-primary p-8 sm:p-10 rounded-2xl shadow-lg"
            >
              <span className="material-symbols-outlined text-4xl text-primary-fixed mb-4">
                eco
              </span>
              <h3 className="font-headline-md text-headline-md mb-3">
                Verdant Sustainability
              </h3>
              <p className="opacity-90 leading-relaxed">
                Growth is meaningless if it depletes tomorrow’s soil. Our
                climate-smart protocols prioritize soil regeneration, solar
                pumping, and biodiversity.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-white p-8 sm:p-10 rounded-2xl border border-outline-variant lux-shadow"
            >
              <span className="material-symbols-outlined text-primary text-4xl mb-4">
                handshake
              </span>
              <h3 className="font-headline-md text-headline-md text-primary mb-3">
                Unyielding Integrity
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                Transparency is our benchmark across every outgrower agreement,
                institutional advisory mandate, and investor partnership.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="md:col-span-2 bg-surface-container-highest p-8 sm:p-10 rounded-2xl border border-outline-variant"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3">
                    Continuous Innovation
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    We invest continuously in soil science, multispectral drone
                    mapping, and smart irrigation so Nigerian farmers benefit
                    directly from global agri-tech breakthroughs.
                  </p>
                </div>
                <div className="h-44 rounded-xl overflow-hidden shadow-md">
                  <img
                    src="/images/digital_seed.webp"
                    alt="Optimal Delux digital seed and precision agri-tech innovation"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Responsive Journey Timeline */}
      <section className="py-16 md:py-24 px-4 sm:px-gutter relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-3">
              The Evolution of {BRAND.shortName}
            </h2>
            <p className="text-on-surface-variant">
              Over a decade of strategic growth and agricultural impact.
            </p>
          </div>

          <div className="relative">
            {/* Line: left-aligned on mobile, centered on md+ */}
            <div className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

            <div className="space-y-12 md:space-y-16">
              {MILESTONES.map((item) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55 }}
                  className={`relative flex items-start md:items-center justify-between ${
                    item.align === 'left' ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  <div
                    className={`pl-10 md:pl-0 md:w-5/12 ${
                      item.align === 'left'
                        ? 'md:text-right md:pr-10'
                        : 'md:text-left md:pl-10'
                    }`}
                  >
                    <span className="inline-block text-primary font-extrabold text-xl">
                      {item.year}
                    </span>
                    <h3 className="font-bold text-lg text-on-surface mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="absolute left-1 md:left-1/2 md:-translate-x-1/2 top-1 md:top-1/2 md:-translate-y-1/2 w-5 h-5 bg-primary rounded-full border-4 border-surface shadow z-10" />
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Minds Behind the Mission */}
      <section className="bg-tertiary text-white py-16 md:py-24 px-4 sm:px-gutter">
        <div className="max-w-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary-fixed block mb-3">
              Leadership &amp; Partnerships
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl mb-6">
              Minds Behind the Mission
            </h2>
            <p className="text-base sm:text-lg text-white/85 mb-8 leading-relaxed">
              Our strength lies in combining local Nigerian farming wisdom with
              international research partnerships—from Ahmadu Bello University
              agronomists to climate-resilience field coordinators.
            </p>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-white/10 rounded-lg text-primary-fixed">
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <div>
                  <p className="font-bold text-lg">Strategic Leadership</p>
                  <p className="text-sm text-white/75">
                    Guiding long-term agribusiness growth across Nigeria’s
                    primary agricultural corridors.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-white/10 rounded-lg text-primary-fixed">
                  <span className="material-symbols-outlined">engineering</span>
                </div>
                <div>
                  <p className="font-bold text-lg">Operational Agility</p>
                  <p className="text-sm text-white/75">
                    Executing farm infrastructure, soil diagnostics, and
                    outgrower training on schedule.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              alt="Optimal Delux leadership and university research collaboration"
              loading="lazy"
              decoding="async"
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3] border border-white/15"
              src="/images/drive_images/3_20251107_183513_0002.webp"
            />
          </div>
        </div>
      </section>
    </motion.main>
  )
}
