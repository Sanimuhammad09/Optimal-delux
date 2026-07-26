import { createFileRoute } from '@tanstack/react-router'
import React, { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'

export const Route = createFileRoute('/sustainability')({
  component: SustainabilityPage,
})

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

// Animated Counter Component
function AnimatedCounter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString())

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: duration, ease: "easeOut" })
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
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Parallax-like Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/drive_images/11_20251107_182249_0010.png"
            alt="Vast green agricultural field representing sustainability"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-gutter">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={fadeInUp} className="font-label-md text-label-md text-primary-fixed uppercase tracking-[0.2em] mb-6 block">
              The Verdant Initiative
            </motion.span>
            <motion.h1 variants={fadeInUp} className="font-display-lg text-display-lg-mobile md:text-[72px] font-bold text-white mb-6 leading-tight">
              Cultivating a Future That Lasts.
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-body-lg font-body-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              At Optimal Delux, our definition of progress is intrinsically tied
              to the health of our planet. We don't just grow crops; we grow
              ecosystems.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-primary text-on-primary py-16 -mt-10 relative z-20 mx-gutter rounded-2xl shadow-2xl overflow-hidden max-w-[1200px] lg:mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
        
        <motion.div
          className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 divide-y md:divide-y-0 md:divide-x divide-on-primary/20 px-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div variants={fadeInUp} className="text-center pt-6 md:pt-0">
            <p className="font-display-lg text-[64px] font-bold mb-2">
              <AnimatedCounter from={0} to={200} />K+
            </p>
            <p className="font-label-md text-label-md uppercase tracking-wider opacity-80">
              Trees Planted
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="text-center pt-6 md:pt-0">
            <p className="font-display-lg text-[64px] font-bold mb-2">
              <AnimatedCounter from={0} to={45} />%
            </p>
            <p className="font-label-md text-label-md uppercase tracking-wider opacity-80">
              Reduction in Water Usage
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="text-center pt-6 md:pt-0">
            <p className="font-display-lg text-[64px] font-bold mb-2">
              <AnimatedCounter from={0} to={10} />K
            </p>
            <p className="font-label-md text-label-md uppercase tracking-wider opacity-80">
              Solar Panels Installed
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ESG Framework */}
      <section className="py-section-padding-desktop">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div
            className="text-center mb-20"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Our ESG Commitments
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Environmental, Social, and Governance principles are deeply embedded
              in our operational DNA.
            </p>
          </motion.div>

          <div className="space-y-32">
            {/* Environmental */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img
                    alt="Solar-powered irrigation system"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/drive_images/_storage_emulated_0_Pictures_Canva_13_20251107_190639_0012.png"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="material-symbols-outlined text-4xl text-primary p-3 bg-primary/10 rounded-xl">
                    eco
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary">
                    Environmental Stewardship
                  </h3>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                  We leverage advanced Ag-Tech to minimize our footprint. Through
                  precision agriculture, we ensure exact nutrient delivery, drastically
                  reducing chemical runoff. Our commitment to renewable energy is
                  evidenced by our massive solar-powered irrigation networks.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    Zero Waste to Landfill Policy by 2030
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    100% Sustainable Packaging Implementation
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    Regenerative Soil Management Practices
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Social */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-16">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                  <img
                    alt="Community engagement with farmers"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="/images/drive_images/_storage_emulated_0_Pictures_Canva_14_20251107_190639_0013.png"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="material-symbols-outlined text-4xl text-primary p-3 bg-primary/10 rounded-xl">
                    diversity_3
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary">
                    Social Impact
                  </h3>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                  Agriculture is the backbone of rural economies. We invest heavily in
                  the communities where we operate, ensuring that our success translates
                  directly into improved livelihoods, education, and healthcare for our
                  outgrower networks.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    Fair Trade Pricing Guarantees
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    Women in Agriculture Empowerment Fund
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    Rural Infrastructure Development Projects
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="bg-surface-container py-section-padding-desktop border-t border-outline-variant">
        <div className="max-w-max-width mx-auto px-gutter text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-12">
              Aligned with UN Sustainable Development Goals
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { num: '2', title: 'Zero Hunger', color: 'bg-[#DDA63A]' },
                { num: '8', title: 'Economic Growth', color: 'bg-[#A21942]' },
                { num: '12', title: 'Responsible Production', color: 'bg-[#BF8B2E]' },
                { num: '13', title: 'Climate Action', color: 'bg-[#3F7E44]' }
              ].map((goal, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`${goal.color} text-white w-40 h-40 rounded-2xl p-4 flex flex-col justify-between items-start text-left shadow-lg cursor-default`}
                >
                  <span className="font-bold text-2xl border-b-2 border-white/30 pb-2 w-full">
                    {goal.num}
                  </span>
                  <span className="font-bold text-sm uppercase">
                    {goal.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}
