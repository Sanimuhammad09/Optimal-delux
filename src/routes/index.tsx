import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TypewriterText } from '~/components/TypewriterText'
import { BRAND, getWhatsAppUrl } from '~/data/brand'

const HERO_PHRASES = [
  'Cultivating the Future of African Agriculture.',
  'Precision Agronomy & Smart Farm Infrastructure.',
  'Empowering Nigerian Farmers from Soil to Market.',
  'Sustainable Growth Built on Scientific Rigor.',
]

const HERO_SLIDES = [
  {
    image: '/images/drone_shot.webp',
    alt: 'Aerial view of Optimal Delux irrigated agricultural estate in Nigeria',
    badge: 'ESTABLISHED 2014 • ABUJA & KANO',
    subtitle:
      'Optimal Delux Limited bridges traditional farming heritage with precision agronomy, solar-powered irrigation, and resilient food-system infrastructure across Nigeria.',
  },
  {
    image: '/images/modern_lab.webp',
    alt: 'Optimal Delux agronomists conducting soil and crop analysis in our modern laboratory',
    badge: 'ISO-ALIGNED SOIL & CROP SCIENCE',
    subtitle:
      'From molecular soil profiling to real-time crop diagnostics, our Abuja R&D hub equips commercial estates and cooperatives with data-backed yield intelligence.',
  },
  {
    image: '/images/farmers_community.webp',
    alt: 'Optimal Delux field team training Nigerian smallholder farmers on mechanized planters',
    badge: '50,000+ FARMERS IN OUR NETWORK',
    subtitle:
      'Through inclusive outgrower partnerships, mechanized tools, and fair market access, we help rural farming communities scale productivity sustainably.',
  },
  {
    image: '/images/female_agronomist.webp',
    alt: 'Optimal Delux female agronomist reviewing live greenhouse analytics on a tablet',
    badge: 'CLIMATE-SMART AGRITECH',
    subtitle:
      'Deploying IoT field sensors, automated drip systems, and climate-resilient seed programs that protect soil biodiversity while boosting harvest margins.',
  },
]

const TESTIMONIALS = [
  {
    name: 'Hajiya Amina Bello',
    role: 'Chairperson, Kano Women Agro-Cooperative',
    image: '/images/testimonial_1.webp',
    quote:
      'Partnering with Optimal Delux transformed how our cooperative approaches soil preparation and off-take. Within two seasons, our grain quality and household incomes rose dramatically.',
  },
  {
    name: 'Engr. Chukwuma Okafor',
    role: 'Managing Partner, GreenBelt Commercial Farms, Nasarawa',
    image: '/images/testimonial_2.webp',
    quote:
      'Their precision irrigation engineering and agronomic monitoring eliminated dry-season guesswork. Optimal Delux delivers the technical discipline modern Nigerian agribusiness needs.',
  },
  {
    name: 'Alhaji Ibrahim Musa',
    role: 'Lead Outgrower, Kaduna Maize & Dairy Cluster',
    image: '/images/testimonial_3.webp',
    quote:
      'Optimal Delux did not just supply improved inputs—they stayed on the ground with our farmers from planting through harvest logistics and fair-price market access.',
  },
]

export const Route = createFileRoute('/')({
  component: Homepage,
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

function Homepage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  // Preload the next hero slide image quietly after mount for instant transitions
  useEffect(() => {
    const nextIdx = (currentSlide + 1) % HERO_SLIDES.length
    const preload = new Image()
    preload.src = HERO_SLIDES[nextIdx].image
  }, [currentSlide])

  const slide = HERO_SLIDES[currentSlide]
  const testimonial = TESTIMONIALS[activeTestimonial]

  return (
    <main className="bg-background">
      {/* Hero Section with Typewriter Headline */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden bg-primary">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0 z-0"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
              decoding={currentSlide === 0 ? 'sync' : 'async'}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#002807]/90 via-[#003b0b]/75 to-[#00450d]/45" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-max-width mx-auto px-4 sm:px-gutter py-16 md:py-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 text-on-primary">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs sm:text-sm font-bold tracking-wider uppercase mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {slide.badge}
            </span>

            <p className="text-primary-fixed font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
              {BRAND.name}
            </p>

            {/* Fixed min-height prevents layout shift while typewriter types & deletes */}
            <h1 className="font-bold text-3xl sm:text-5xl lg:text-[54px] leading-[1.14] tracking-tight text-white mb-6 min-h-[112px] sm:min-h-[128px] lg:min-h-[140px]">
              <span className="sr-only">
                {BRAND.name} — Cultivating the Future of African Agriculture.
              </span>
              <TypewriterText
                phrases={HERO_PHRASES}
                typingSpeed={44}
                deletingSpeed={24}
                pauseDuration={2500}
                cursorClassName="bg-primary-fixed"
              />
            </h1>

            <p className="text-base sm:text-lg text-white/90 max-w-2xl mb-9 leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link
                to="/about"
                className="bg-white text-primary px-7 py-4 rounded-lg font-bold text-sm sm:text-base hover:bg-primary-fixed transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <span>About Optimal Delux</span>
                <span className="material-symbols-outlined text-[20px]">
                  trending_flat
                </span>
              </Link>
              <Link
                to="/services"
                className="border border-white/80 bg-white/10 backdrop-blur-sm text-white px-7 py-4 rounded-lg font-bold text-sm sm:text-base hover:bg-white/20 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Explore Services</span>
                <span className="material-symbols-outlined text-[20px]">
                  grid_view
                </span>
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-6 py-4 rounded-lg font-bold text-sm sm:text-base hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chat
                </span>
                <span>WhatsApp Our Team</span>
              </a>
            </div>
          </div>

          {/* Right Highlight Glass Panel */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="glass-card rounded-2xl p-7 text-on-surface shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/logo.webp"
                    alt="Optimal Delux Emblem"
                    width={36}
                    height={36}
                    className="w-9 h-9 object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      Verdant Precision
                    </p>
                    <p className="text-sm font-bold text-on-surface">
                      Abuja &amp; Kano Operations
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-bold">
                  Active
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/60">
                  <p className="text-2xl font-extrabold text-primary">+124%</p>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">
                    Avg. Partner Yield Growth
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/60">
                  <p className="text-2xl font-extrabold text-primary">45%</p>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">
                    Solar Irrigation Water Savings
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant pt-1">
                <span>Direct Line: {BRAND.phoneDisplay}</span>
                <Link
                  to="/contact"
                  className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                >
                  Connect
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Controls & Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.badge}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-8 bg-primary-fixed'
                  : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`View hero slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Impact Stats Bar */}
      <section className="bg-primary py-12 text-on-primary">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '10+', label: 'Years of Agricultural Excellence' },
              { value: '50K+', label: 'Farmers & Outgrowers Supported' },
              { value: '120K+', label: 'Hectares Cultivated & Managed' },
              { value: '15+', label: 'Nigerian State Partnerships' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center md:border-r border-on-primary/20 last:border-0 px-2"
              >
                <div className="text-primary-fixed font-extrabold text-3xl sm:text-4xl mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white/85">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Optimal Core (Bento Grid) */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-14"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3"
            >
              Our Integrated Ecosystem
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-headline-lg text-headline-lg mb-4 text-primary"
            >
              The Optimal Delux Core
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              End-to-end agricultural engineering, agronomy, and market access
              purpose-built for Nigeria’s diverse ecological zones.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* Card 1: Farm Infrastructure & Optimal Yield */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-8 bg-white border border-outline-variant rounded-xl p-8 flex flex-col justify-between min-h-[280px] card-hover lux-shadow relative overflow-hidden"
            >
              <div className="relative z-10 max-w-lg">
                <div className="w-12 h-12 bg-primary-container/15 rounded-lg flex items-center justify-center text-primary mb-5">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    agriculture
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Farm Infrastructure &amp; Optimal Yield
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  We deploy solar-powered irrigation networks, cold-chain
                  storage, and mechanized harvesting protocols that eliminate
                  post-harvest losses and scale year-round production.
                </p>
              </div>
              <Link
                className="relative z-10 text-primary font-label-md inline-flex items-center gap-2 group w-fit"
                to="/services"
              >
                <span>Explore Infrastructure Solutions</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
              <img
                src="/images/drone_shot.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="hidden sm:block absolute right-0 bottom-0 w-2/5 h-full object-cover opacity-15 pointer-events-none [mask-image:linear-gradient(to_left,black,transparent)]"
              />
            </motion.div>

            {/* Card 2: Eco-Tech & Digital Seed */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between min-h-[280px] card-hover relative overflow-hidden"
            >
              <img
                src="/images/digital_seed.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
              />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center text-primary-fixed mb-5">
                  <span className="material-symbols-outlined">biotech</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-3">
                  Agri-Tech &amp; Soil Lab
                </h3>
                <p className="text-white/85 leading-relaxed mb-6">
                  Integrating IoT moisture sensors, drone spectral imaging, and
                  precision soil profiling for resilient crop performance.
                </p>
              </div>
              <Link
                className="relative z-10 text-primary-fixed font-label-md inline-flex items-center gap-2 group w-fit"
                to="/services"
              >
                <span>Precision Agriculture</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </motion.div>

            {/* Card 3: Outgrower & Market Access */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-4 bg-white border border-outline-variant rounded-xl p-8 flex flex-col justify-between min-h-[280px] card-hover lux-shadow"
            >
              <div>
                <div className="w-12 h-12 bg-secondary-container/40 rounded-lg flex items-center justify-center text-secondary mb-5">
                  <span className="material-symbols-outlined">
                    diversity_3
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Outgrower &amp; Market Access
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">
                  Connecting smallholder cooperatives across northern and
                  central Nigeria directly to certified processors, agribusiness
                  off-takers, and agri-finance.
                </p>
              </div>
              <Link
                className="text-secondary font-label-md inline-flex items-center gap-2 group w-fit"
                to="/case-studies"
              >
                <span>See Field Impact</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </motion.div>

            {/* Card 4: Nature's Harmony */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-8 relative rounded-xl overflow-hidden min-h-[280px] group card-hover"
            >
              <img
                src="/images/farmers_community.webp"
                alt="Optimal Delux field team working alongside Nigerian farming communities"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0d2810]/95 via-[#18391b]/85 to-[#18391b]/60" />
              <div className="relative z-20 p-8 h-full flex flex-col justify-between text-white">
                <div className="max-w-lg">
                  <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center text-primary-fixed mb-5">
                    <span className="material-symbols-outlined">eco</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-3">
                    Nature’s Harmony &amp; Verdant Stewardship
                  </h3>
                  <p className="text-white/85 leading-relaxed mb-6">
                    Our Verdant Initiative restores soil organic matter, cuts
                    diesel irrigation emissions with solar arrays, and protects
                    rural biodiversity for future generations.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-primary-fixed font-extrabold text-lg">
                      200K+
                    </span>
                    <span className="text-sm text-white/80">
                      Trees &amp; Shelterbelts Planted
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary-fixed font-extrabold text-lg">
                      45%
                    </span>
                    <span className="text-sm text-white/80">
                      Water Savings via Drip Tech
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Platform & Lab Deep-Dive */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeInUp}
              className="w-full lg:w-1/2"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/60">
                <img
                  alt="Optimal Delux Limited agricultural research and soil testing laboratory"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover"
                  src="/images/modern_lab.webp"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto glass-card px-5 py-3 rounded-xl shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Abuja R&amp;D Hub
                  </p>
                  <p className="text-sm font-bold text-on-surface">
                    ISO 9001:2015 Aligned Agronomy Protocols
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer}
              className="w-full lg:w-1/2"
            >
              <motion.span
                variants={fadeInUp}
                className="text-primary font-label-md uppercase tracking-widest mb-3 block"
              >
                Scientific Precision
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="font-headline-lg text-headline-lg text-on-surface mb-8"
              >
                Innovation Driven by Field Data &amp; Laboratory Rigor
              </motion.h2>
              <div className="space-y-6">
                {[
                  {
                    icon: 'radar',
                    title: 'Molecular Soil & Nutrient Profiling',
                    desc: 'Targeted NPK, micronutrient, and pH mapping tailored to specific farm blocks before a single seed is planted.',
                  },
                  {
                    icon: 'wb_sunny',
                    title: 'Automated Solar Drip & Climate Control',
                    desc: 'Clean-energy pumping and smart moisture scheduling keep high-value crops thriving year-round, even in arid belts.',
                  },
                  {
                    icon: 'analytics',
                    title: 'Drone Surveillance & Yield Forecasting',
                    desc: 'Multispectral crop-health monitoring and harvest analytics give farm operators early pest alerts and predictable off-take planning.',
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    className="flex gap-4 p-4 rounded-xl bg-surface-container-low/70 border border-outline-variant/50"
                  >
                    <div className="w-11 h-11 shrink-0 bg-primary rounded-full flex items-center justify-center text-primary-fixed">
                      <span className="material-symbols-outlined text-[20px]">
                        {item.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-primary mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooted in Nigerian Communities — Interactive Partner Spotlight */}
      <section className="relative bg-white border-y border-outline-variant/60 overflow-hidden">
        <div className="max-w-max-width mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[520px] bg-surface-container">
            <img
              key={testimonial.image}
              alt={testimonial.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top"
              src={testimonial.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden" />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-primary font-label-md uppercase tracking-widest mb-4 block">
              Rooted in Excellence
            </span>

            <div className="relative mb-8">
              <span className="material-symbols-outlined text-5xl text-primary/15 mb-2 block">
                format_quote
              </span>
              <blockquote className="font-semibold text-xl sm:text-2xl italic leading-relaxed text-on-surface">
                “{testimonial.quote}”
              </blockquote>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-outline-variant/60">
              <div>
                <p className="font-bold text-lg text-primary">
                  {testimonial.name}
                </p>
                <p className="text-sm text-on-surface-variant">
                  {testimonial.role}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    aria-label={`Read testimonial from ${t.name}`}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      idx === activeTestimonial
                        ? 'bg-primary text-white'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Field Dispatches & Insights */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block mb-2">
                Field Dispatches
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Optimal Delux in Action
              </h2>
              <p className="text-on-surface-variant mt-1">
                Highlights from our field collaborations, research
                partnerships, and community programs across Nigeria.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-2 text-primary font-label-md group w-fit"
              to="/media"
            >
              <span>View Full Gallery</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                tag: 'Field Visit',
                date: 'Climate Resilience Program',
                title: 'Damau Dairy & Pastoral Resilience Collaboration',
                desc: 'Engaging pastoralist stakeholders and commercial dairy hubs in Kaduna on climate-resilient fodder and sustainable livestock integration.',
                image: '/images/drive_images/thumbs/2_20251101_090643_0001.webp',
                to: '/case-studies' as const,
              },
              {
                tag: 'Research',
                date: 'University Partnership',
                title: 'Joint Agronomy Dialogue with Ahmadu Bello University',
                desc: 'Strengthening applied research linkages between university scientists and Optimal Delux field agronomists for climate-adapted crop systems.',
                image: '/images/drive_images/thumbs/3_20251107_183513_0002.webp',
                to: '/about' as const,
              },
              {
                tag: 'Community',
                date: 'Outgrower Mechanization',
                title: 'Equipping Rural Cooperatives with Precision Planters',
                desc: 'Hands-on training and mechanized seeding demonstrations empowering northern Nigerian smallholders to double planting efficiency.',
                image: '/images/farmers_community.webp',
                to: '/services' as const,
              },
            ].map((post) => (
              <article
                key={post.title}
                className="bg-white rounded-xl overflow-hidden border border-outline-variant flex flex-col group card-hover lux-shadow"
              >
                <div className="h-52 overflow-hidden relative bg-surface-container">
                  <span className="absolute top-3.5 left-3.5 z-10 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider mb-2">
                    {post.date}
                  </span>
                  <h3 className="font-bold text-lg text-on-surface mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-1 leading-relaxed">
                    {post.desc}
                  </p>
                  <Link
                    className="text-primary font-label-md inline-flex items-center gap-1 group/link w-fit"
                    to={post.to}
                  >
                    <span>Explore Details</span>
                    <span className="material-symbols-outlined text-[18px] group-hover/link:translate-x-1 transition-transform">
                      chevron_right
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-24 bg-primary text-on-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container rounded-full blur-[120px] opacity-30 -mr-48 -mt-48 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-container rounded-full blur-[120px] opacity-30 -ml-48 -mb-48 pointer-events-none" />
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter text-center relative z-10">
          <h2 className="font-bold text-3xl sm:text-5xl mb-5">
            Elevate Your Agricultural Operations
          </h2>
          <p className="text-base sm:text-lg mb-10 text-white/85 max-w-2xl mx-auto">
            Partner with {BRAND.name} for advisory, soil science, solar
            irrigation, and dependable supply-chain execution across Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-white text-primary px-9 py-4 rounded-lg font-bold hover:bg-primary-fixed transition-colors"
            >
              Partner With Us
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-9 py-4 rounded-lg font-bold hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2"
            >
              <span>WhatsApp {BRAND.phoneDisplay}</span>
            </a>
            <Link
              to="/sustainability"
              className="border-2 border-white/80 text-white px-9 py-4 rounded-lg font-bold hover:bg-white/10 transition-colors"
            >
              Our Sustainability Charter
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
