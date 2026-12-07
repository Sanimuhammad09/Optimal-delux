import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { BRAND } from '~/data/brand'

export const Route = createFileRoute('/sustainability')({
  component: SustainabilityPage,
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

function AnimatedCounter({
  from,
  to,
  duration = 1.6,
}: {
  from: number
  to: number
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString(),
  )

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration, ease: 'easeOut' })
      return controls.stop
    }
  }, [inView, count, to, duration])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

function SustainabilityPage() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="bg-surface text-on-surface font-body-md"
    >
      {/* Hero Section */}
      <section className="relative min-h-[62vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/drone_shot.webp"
            alt="Vast green irrigated farmland managed by Optimal Delux Limited"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#002807]/80 via-[#003b0b]/70 to-[#002807]/85" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-gutter py-16">
          <span className="inline-block font-label-md text-xs text-primary-fixed uppercase tracking-[0.2em] mb-4">
            The {BRAND.shortName} Verdant Initiative
          </span>
          <h1 className="font-bold text-3xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Cultivating a Future That Lasts.
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            At {BRAND.name}, agricultural growth and ecological stewardship move
            together. We build climate-resilient farms, regenerate soils, and
            empower rural livelihoods across Nigeria.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-primary text-on-primary py-12 sm:py-16 -mt-8 relative z-20 mx-4 sm:mx-gutter rounded-2xl shadow-2xl overflow-hidden max-w-[1200px] lg:mx-auto">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-on-primary/20 px-6 sm:px-10">
          <div className="text-center pt-4 md:pt-0">
            <p className="font-extrabold text-4xl sm:text-5xl text-primary-fixed mb-2">
              <AnimatedCounter from={0} to={200} />
              K+
            </p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85">
              Trees &amp; Shelterbelts Planted
            </p>
          </div>
          <div className="text-center pt-6 md:pt-0">
            <p className="font-extrabold text-4xl sm:text-5xl text-primary-fixed mb-2">
              <AnimatedCounter from={0} to={45} />%
            </p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85">
              Reduction in Irrigation Water Usage
            </p>
          </div>
          <div className="text-center pt-6 md:pt-0">
            <p className="font-extrabold text-4xl sm:text-5xl text-primary-fixed mb-2">
              <AnimatedCounter from={0} to={10} />K
            </p>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/85">
              Solar Irrigation Modules Deployed
            </p>
          </div>
        </div>
      </section>

      {/* ESG Framework */}
      <section className="py-16 md:py-24">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Our ESG Commitments
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto">
              Environmental, Social, and Governance principles embedded across
              every {BRAND.shortName} estate and outgrower program.
            </p>
          </motion.div>

          <div className="space-y-20 md:space-y-24">
            {/* Environmental */}
            <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img
                    alt="Optimal Delux greenhouse precision agronomy and water stewardship"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/female_agronomist.webp"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-5">
                  <span className="material-symbols-outlined text-3xl text-primary p-3 bg-primary/10 rounded-xl">
                    eco
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary">
                    Environmental Stewardship
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-on-surface-variant mb-6 leading-relaxed">
                  Through precision soil profiling and solar-powered drip
                  irrigation, we match water and nutrients to exact crop
                  requirements—cutting chemical runoff and fossil-fuel pumping
                  across our partner estates.
                </p>
                <ul className="space-y-3 text-sm sm:text-base">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Solar-Powered Drip &amp; Micro-Irrigation Networks
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Regenerative Crop Rotation &amp; Organic Soil Conditioning
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Zero-Waste Post-Harvest &amp; Biomass Composting
                  </li>
                </ul>
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-10 lg:gap-16">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img
                    alt="Optimal Delux field team training rural farming communities"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/farmers_community.webp"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-5">
                  <span className="material-symbols-outlined text-3xl text-primary p-3 bg-primary/10 rounded-xl">
                    diversity_3
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary">
                    Social &amp; Community Impact
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-on-surface-variant mb-6 leading-relaxed">
                  Rural farming families are the backbone of Nigeria’s food
                  security. Our outgrower framework guarantees fair-price
                  off-take, hands-on agronomic extension, and women-led
                  cooperative financing.
                </p>
                <ul className="space-y-3 text-sm sm:text-base">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Transparent Fair-Trade Off-Take Agreements
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Women in Agriculture Mechanization &amp; Training
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Pastoral &amp; Crop Farmer Climate-Resilience Programs
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="bg-surface-container py-16 md:py-20 border-t border-outline-variant">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter text-center">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-10">
            Aligned with UN Sustainable Development Goals
          </h2>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
            {[
              { num: '2', title: 'Zero Hunger', color: 'bg-[#DDA63A]' },
              { num: '8', title: 'Economic Growth', color: 'bg-[#A21942]' },
              {
                num: '12',
                title: 'Responsible Production',
                color: 'bg-[#BF8B2E]',
              },
              { num: '13', title: 'Climate Action', color: 'bg-[#3F7E44]' },
            ].map((goal) => (
              <motion.div
                key={goal.num}
                whileHover={{ scale: 1.04, y: -4 }}
                className={`${goal.color} text-white w-36 h-36 sm:w-40 sm:h-40 rounded-2xl p-4 flex flex-col justify-between items-start text-left shadow-lg`}
              >
                <span className="font-bold text-2xl border-b-2 border-white/30 pb-2 w-full">
                  {goal.num}
                </span>
                <span className="font-bold text-sm uppercase">{goal.title}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-lg font-bold hover:bg-primary-container transition-colors"
            >
              <span>Partner on Sustainable Agribusiness</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
