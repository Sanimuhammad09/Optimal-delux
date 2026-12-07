import { createFileRoute, Link } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '~/data/brand'

export const Route = createFileRoute('/case-studies')({
  component: CaseStudies,
})

function CaseStudies() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="bg-background"
    >
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary border border-primary px-4 py-1.5 rounded-full mb-5">
              {BRAND.shortName} Impact Report
            </span>
            <h1 className="font-bold text-3xl sm:text-5xl mb-6 text-on-background leading-tight">
              Cultivating Success: Real Stories of{' '}
              <span className="text-primary">Nigerian Agricultural Growth</span>
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Explore how {BRAND.name}’s field engineering, dairy value-chain
              partnerships, and climate-smart agronomy transform productivity
              for farmers and agribusinesses across Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Bento Grid */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Feature Case Study */}
            <div className="md:col-span-8 bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col md:flex-row lux-shadow card-hover">
              <div className="md:w-1/2 relative min-h-[280px] bg-surface-container">
                <img
                  src="/images/drone_shot.webp"
                  alt="Aerial view of Optimal Delux solar-irrigated grain corridor in Northern Nigeria"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                      PROJECT 001
                    </span>
                    <span className="w-8 h-[1px] bg-outline-variant" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      KADUNA &amp; KANO CORRIDOR
                    </span>
                  </div>
                  <h2 className="font-bold text-2xl mb-4 text-primary leading-snug">
                    Scaling Smallholder Maize &amp; Rice Yields Across Northern
                    Nigeria
                  </h2>
                  <p className="text-on-surface-variant text-sm sm:text-base mb-8 leading-relaxed">
                    Deploying precision soil mapping, mechanized planters, and
                    solar-powered irrigation for 500+ outgrowers—eliminating
                    dry-season crop failure and boosting off-take quality.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-surface-variant pt-6">
                  <div>
                    <p className="font-extrabold text-3xl text-primary mb-1">
                      +124%
                    </p>
                    <p className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                      Yield Increase
                    </p>
                  </div>
                  <div>
                    <p className="font-extrabold text-3xl text-primary mb-1">
                      500+
                    </p>
                    <p className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                      Outgrowers Scaled
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Case Study 1: Damau Dairy & Livestock */}
            <div className="md:col-span-4 bg-white border border-outline-variant rounded-xl overflow-hidden lux-shadow card-hover flex flex-col justify-between">
              <div className="h-44 overflow-hidden bg-surface-container">
                <img
                  src="/images/drive_images/thumbs/3_20251101_090643_0002.webp"
                  alt="Modern dairy barn visit during Damau livestock climate resilience program"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-3">
                    Damau Dairy &amp; Fodder Resilience
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Collaborating with pastoralist communities and modern dairy
                    hubs in Kaduna to strengthen climate-resilient fodder and
                    cold-chain market linkages.
                  </p>
                </div>
                <div className="bg-surface-container p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase text-on-surface-variant">
                      Community Income Lift
                    </span>
                    <span className="font-bold text-primary">+85%</span>
                  </div>
                  <div className="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[85%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Side Case Study 2: Solar Irrigation */}
            <div className="md:col-span-4 bg-white border border-outline-variant rounded-xl p-8 lux-shadow card-hover flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-secondary-container/40 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-secondary">
                    water_drop
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Solar-Powered Drip Irrigation
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                  Replacing high-cost diesel pumps with clean solar irrigation
                  arrays across dry-season vegetable clusters in Kano and
                  Nasarawa.
                </p>
              </div>
              <div className="bg-surface-container p-5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-on-surface-variant">
                    Energy Cost Reduction
                  </span>
                  <span className="font-bold text-primary">60%</span>
                </div>
                <div className="w-full bg-outline-variant h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[60%]" />
                </div>
              </div>
            </div>

            {/* Executive Spotlight */}
            <div className="md:col-span-8 bg-tertiary text-on-tertiary border border-outline rounded-xl overflow-hidden relative group">
              <div className="relative z-10 p-8 sm:p-12 flex flex-col md:flex-row items-center gap-8">
                <div className="w-40 sm:w-48 shrink-0">
                  <div className="aspect-square rounded-full border-8 border-white/15 overflow-hidden shadow-xl">
                    <img
                      alt="Hajiya Amina Bello, Chairperson of Kano Women Agro-Cooperative"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src="/images/testimonial_1.webp"
                    />
                  </div>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary-fixed-dim mb-3 block">
                    Partner Spotlight
                  </span>
                  <blockquote className="font-semibold text-xl sm:text-2xl italic mb-6 leading-relaxed">
                    “Optimal Delux didn’t just deliver inputs; they stood beside
                    our cooperative with soil testing, training, and guaranteed
                    market off-take.”
                  </blockquote>
                  <div>
                    <p className="font-bold text-white">Hajiya Amina Bello</p>
                    <p className="text-sm text-tertiary-fixed-dim">
                      Chairperson, Kano Women Agro-Cooperative
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 md:py-20 bg-inverse-surface text-white">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { value: '50K+', label: 'Farmers Impacted' },
            { value: '85%', label: 'Avg. Income Lift' },
            { value: '450+', label: 'Cooperatives Supported' },
            { value: '200K+', label: 'Trees Planted' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-extrabold text-3xl sm:text-5xl text-primary-fixed-dim mb-2">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-surface-variant">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="bg-primary rounded-2xl p-8 sm:p-14 text-center text-on-primary relative overflow-hidden shadow-xl">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-bold text-2xl sm:text-4xl mb-4">
                Ready to Build Your Next Agricultural Success Story?
              </h2>
              <p className="text-base sm:text-lg mb-8 text-white/90">
                Partner with {BRAND.name} for tailored farm engineering,
                agronomic supervision, and measurable impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-primary px-8 py-4 rounded-full font-bold text-sm hover:bg-primary-fixed transition-colors"
                >
                  Start a Partnership
                </Link>
                <Link
                  to="/sustainability"
                  className="border border-white text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-colors"
                >
                  Explore Our Sustainability Impact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
