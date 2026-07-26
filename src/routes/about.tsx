import { createFileRoute } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/about')({
  component: AboutPage,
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

function AboutPage() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="bg-surface text-on-surface font-body-md"
    >
      <style>{`
        .timeline-line {
            background: linear-gradient(to bottom, transparent, var(--color-primary, #00450d), transparent);
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(10px);
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-section-padding-desktop pb-section-padding-desktop px-gutter bg-surface">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-max-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp}>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
              Pioneering Efficiency with Quiet Confidence.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl">
              Optimal Delux Limited stands at the intersection of traditional
              reliability and modern innovation. We build frameworks for growth
              that respect both legacy and future potential.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined">shield_with_heart</span>
                <span>Trust-First Approach</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined">trending_up</span>
                <span>Scalable Growth</span>
              </div>
            </div>
          </motion.div>
          <motion.div variants={fadeInUp} className="relative">
            <div className="aspect-square bg-surface-container-high rounded-2xl overflow-hidden shadow-2xl">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/drive_images/7_20251107_182249_0006.png')",
                }}
              ></div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl border border-outline-variant shadow-lg max-w-xs"
            >
              <p className="font-label-md text-primary mb-2">OUR REACH</p>
              <p className="font-headline-md text-primary font-extrabold">
                240+ Global Projects Delivered
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Mission & Values (Bento Grid) */}
      <section className="bg-surface-container-low py-section-padding-desktop px-gutter">
        <motion.div
          className="max-w-max-width mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Values That Drive Us
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
              Our foundation is built on three core pillars that ensure every
              operation is executed with absolute precision.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Card 1 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 bg-white p-10 rounded-2xl border border-outline-variant flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="material-symbols-outlined text-primary text-4xl mb-4">
                  verified_user
                </span>
                <h3 className="font-headline-md text-headline-md text-primary mb-4">
                  Operational Excellence
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We believe in doing things right the first time. Our systems are
                  designed to eliminate friction and maximize output without
                  compromising on the quality that defines our deluxe identity.
                </p>
              </div>
              <div className="mt-8 flex gap-2">
                <span className="px-4 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-label-md font-label-md">
                  Reliability
                </span>
                <span className="px-4 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-label-md font-label-md">
                  Precision
                </span>
              </div>
            </motion.div>
            {/* Bento Card 2 */}
            <motion.div variants={fadeInUp} className="bg-primary text-on-primary p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-4xl mb-4">eco</span>
              <h3 className="font-headline-md text-headline-md mb-4">
                Sustainability
              </h3>
              <p className="font-body-md opacity-90">
                Growth is meaningless if it isn't sustainable. Our 'Verdant'
                philosophy ensures that our progress contributes positively to the
                ecosystems we operate in.
              </p>
            </motion.div>
            {/* Bento Card 3 */}
            <motion.div variants={fadeInUp} className="bg-white p-10 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">
                handshake
              </span>
              <h3 className="font-headline-md text-headline-md text-primary mb-4">
                Unyielding Integrity
              </h3>
              <p className="font-body-md text-on-surface-variant">
                Transparency is our standard. We maintain the highest ethical
                benchmarks in all our global stakeholder engagements.
              </p>
            </motion.div>
            {/* Bento Card 4 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 bg-surface-container-highest p-10 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-4">
                    Continuous Innovation
                  </h3>
                  <p className="font-body-md text-on-surface-variant">
                    The world changes, and so do we. We invest heavily in R&D to
                    ensure our clients always benefit from the absolute edge of
                    technological advancement.
                  </p>
                </div>
                <div
                  className="h-40 rounded-xl overflow-hidden bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('/images/drive_images/8_20251101_090644_0007.png')",
                  }}
                ></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Vertical Journey Timeline */}
      <section className="py-section-padding-desktop px-gutter relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              The Evolution of Excellence
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              A decade of strategic growth and unwavering commitment.
            </p>
          </motion.div>
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 timeline-line opacity-30"></div>
            {/* Timeline Items */}
            <div className="space-y-24">
              {[
                { year: '2014', title: 'Foundation', desc: 'Optimal Delux was established with a singular vision: to redefine operational excellence in the industrial sector.', align: 'left' },
                { year: '2018', title: 'Global Expansion', desc: 'We scaled our operations across three continents, integrating advanced logistical frameworks into our core service suite.', align: 'right' },
                { year: '2021', title: 'Sustainability Pivot', desc: 'Launched our Verdant Initiative, committing to carbon-neutral operations and sustainable resource management.', align: 'left' },
                { year: 'Today', title: 'The Digital Frontier', desc: 'Implementing AI-driven efficiency models and expanding our specialized consulting division for high-growth sectors.', align: 'right' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center justify-between ${item.align === 'left' ? '' : 'flex-row-reverse'}`}
                >
                  <div className={`w-5/12 ${item.align === 'left' ? 'text-right pr-12' : 'text-left pl-12'}`}>
                    <span className="text-primary font-bold text-headline-md">
                      {item.year}
                    </span>
                    <h4 className="font-headline-md text-headline-md mt-2">
                      {item.title}
                    </h4>
                    <p className="font-body-md text-on-surface-variant mt-2">
                      {item.desc}
                    </p>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-surface z-10"
                  ></motion.div>
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Minds Behind the Mission */}
      <section className="bg-tertiary-container text-on-tertiary-container py-section-padding-desktop px-gutter">
        <motion.div
          className="max-w-max-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp}>
            <span className="font-label-md text-label-md uppercase tracking-widest opacity-80 mb-4 block">
              Our Team
            </span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-6">
              Minds Behind the Mission
            </h2>
            <p className="font-body-lg text-body-lg mb-8 opacity-90">
              Our strength lies in our diversity of thought and unity of purpose.
              Led by veterans of industry and innovators of tomorrow, we are a
              collective dedicated to the pursuit of the 'Optimal'.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-on-tertiary-container/10 rounded-lg">
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <div>
                  <p className="font-headline-md text-headline-md">
                    Strategic Leadership
                  </p>
                  <p className="font-body-md opacity-75">
                    Guiding long-term growth with calculated precision.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-on-tertiary-container/10 rounded-lg">
                  <span className="material-symbols-outlined">engineering</span>
                </div>
                <div>
                  <p className="font-headline-md text-headline-md">
                    Operational Agility
                  </p>
                  <p className="font-body-md opacity-75">
                    Ensuring seamless execution in complex environments.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <img
              alt="The Optimal Delux Leadership Team"
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3] border border-white/10"
              src="/images/drive_images/_storage_emulated_0_Pictures_Canva_12_20251107_190638_0011.png"
            />
          </motion.div>
        </motion.div>
      </section>
    </motion.main>
  )
}
