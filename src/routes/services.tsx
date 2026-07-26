import { createFileRoute, Link } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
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

function ServicesPage() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
    >
      <style>{`
        .lab-overlay {
            background: linear-gradient(to right, rgba(0, 69, 13, 0.9), rgba(0, 69, 13, 0.4));
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="relative py-section-padding-desktop overflow-hidden bg-surface">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-max-width mx-auto px-gutter relative z-10"
        >
          <div className="max-w-2xl">
            <motion.span variants={fadeInUp} className="font-label-md text-label-md text-primary uppercase tracking-widest mb-4 block">
              Excellence in Agriculture
            </motion.span>
            <motion.h1 variants={fadeInUp} className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
              Empowering the Future of Global Food Systems
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              Optimal Delux Limited provides sophisticated end-to-end solutions
              for the agricultural value chain, blending traditional wisdom with
              cutting-edge technological innovation.
            </motion.p>
          </div>
        </motion.div>
        {/* Decorative background element */}
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 20, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 z-0 hidden md:block"
        ></motion.div>
      </section>
      
      {/* Services Bento Grid */}
      <section className="py-section-padding-desktop bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="font-headline-lg text-headline-lg text-on-surface mb-4">
              Our Core Competencies
            </motion.h2>
            <motion.div variants={fadeInUp} className="w-20 h-1 bg-primary mx-auto"></motion.div>
          </motion.div>
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-gutter"
          >
            {/* Agricultural Advisory (Bento Large) */}
            <motion.div variants={fadeInUp} className="md:col-span-7 bg-surface-container-lowest p-10 border border-outline-variant rounded-xl group hover:shadow-xl transition-all duration-500">
              <div className="flex flex-col h-full">
                <div className="mb-6">
                  <span
                    className="material-symbols-outlined text-primary text-5xl mb-4"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    agriculture
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                    Agricultural Advisory
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Strategic consulting for large-scale farming operations and
                    government bodies. We provide data-driven insights on soil
                    health, crop rotation optimization, and climate-resilient
                    practices.
                  </p>
                </div>
                <ul className="mt-auto space-y-3">
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Soil Analysis & Nutritional Profiling
                  </li>
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Yield Optimization Strategies
                  </li>
                  <li className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary">
                      check_circle
                    </span>
                    Sustainability Integration
                  </li>
                </ul>
              </div>
            </motion.div>
            
            {/* Market Access (Bento Vertical) */}
            <motion.div variants={fadeInUp} className="md:col-span-5 bg-primary text-on-primary p-10 rounded-xl flex flex-col justify-between overflow-hidden relative shadow-lg">
              <div className="relative z-10">
                <span
                  className="material-symbols-outlined text-on-primary text-5xl mb-6"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  public
                </span>
                <h3 className="font-headline-md text-headline-md mb-4">
                  Market Access
                </h3>
                <p className="font-body-md text-body-md opacity-90 leading-relaxed mb-8">
                  Bridging the gap between rural producers and global high-value
                  markets through robust logistics and certification frameworks.
                </p>
                <Link to="/contact" className="bg-on-primary text-primary font-label-md text-label-md px-6 py-2 rounded-full hover:bg-opacity-90 transition-all flex items-center gap-2 w-fit">
                  View Markets
                  <span className="material-symbols-outlined text-[18px]">
                    open_in_new
                  </span>
                </Link>
              </div>
              {/* Decorative mesh background */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            </motion.div>
            
            {/* Tech Solutions (Bento Wide) */}
            <motion.div variants={fadeInUp} className="md:col-span-12 relative overflow-hidden rounded-xl h-[500px] group shadow-lg">
              <img
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Ag-Tech Solutions"
                src="/images/drive_images/1_20251107_183513_0000.png"
              />
              <div className="absolute inset-0 lab-overlay flex flex-col justify-center p-12 text-on-primary">
                <div className="max-w-xl">
                  <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                    INNOVATION HUB
                  </span>
                  <h3 className="font-display-lg text-display-lg-mobile md:text-headline-lg mb-4">
                    Ag-Tech Solutions
                  </h3>
                  <p className="font-body-lg text-body-lg opacity-90 mb-8 leading-relaxed">
                    Our proprietary software and IoT hardware ecosystems allow for
                    real-time monitoring of vast agricultural landscapes, turning
                    raw data into actionable precision farming commands.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-fixed">
                        sensors
                      </span>
                      <div>
                        <p className="font-bold">IoT Integration</p>
                        <p className="text-sm opacity-80">
                          Real-time sensor networks
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-fixed">
                        monitoring
                      </span>
                      <div>
                        <p className="font-bold">Predictive AI</p>
                        <p className="text-sm opacity-80">
                          Early warning systems
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      
      {/* Detailed Service Breakdown */}
      <section className="py-section-padding-desktop">
        <div className="max-w-max-width mx-auto px-gutter">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="md:w-1/3 sticky top-32"
            >
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-headline-lg text-on-surface mb-6">
                Our Methodology
              </motion.h2>
              <motion.p variants={fadeInUp} className="font-body-md text-body-md text-on-surface-variant mb-8">
                We operate on a four-pillar framework designed to ensure maximum
                operational efficiency and long-term environmental stewardship.
              </motion.p>
              <motion.div variants={staggerContainer} className="space-y-4">
                <motion.div variants={fadeInUp} className="p-4 bg-surface-container rounded-lg border-l-4 border-primary shadow-sm">
                  <p className="font-bold text-primary">01. Discovery</p>
                  <p className="text-sm text-on-surface-variant">
                    Deep-dive assessment of current assets.
                  </p>
                </motion.div>
                <motion.div variants={fadeInUp} className="p-4 bg-surface border-l-4 border-outline hover:border-primary transition-colors rounded-lg shadow-sm">
                  <p className="font-bold text-on-surface">02. Engineering</p>
                  <p className="text-sm text-on-surface-variant">
                    Customized tech & advisory roadmap.
                  </p>
                </motion.div>
                <motion.div variants={fadeInUp} className="p-4 bg-surface border-l-4 border-outline hover:border-primary transition-colors rounded-lg shadow-sm">
                  <p className="font-bold text-on-surface">03. Implementation</p>
                  <p className="text-sm text-on-surface-variant">
                    Active site management & tech deployment.
                  </p>
                </motion.div>
                <motion.div variants={fadeInUp} className="p-4 bg-surface border-l-4 border-outline hover:border-primary transition-colors rounded-lg shadow-sm">
                  <p className="font-bold text-on-surface">04. Scale</p>
                  <p className="text-sm text-on-surface-variant">
                    Market integration and expansion.
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
              className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {[
                { icon: 'psychology', title: 'Strategic Advisory', desc: 'Expert guidance on crop selection, fertilization regimens, and irrigation management tailored to local geologies.' },
                { icon: 'inventory_2', title: 'Supply Chain', desc: 'Integrated cold-chain logistics and storage solutions that minimize post-harvest loss and maintain product integrity.' },
                { icon: 'verified', title: 'Quality Assurance', desc: 'Rigorous testing and certification services ensuring all output meets stringent international safety standards.' },
                { icon: 'payments', title: 'Agri-Finance', desc: 'Facilitating credit facilities and risk management tools specifically designed for agricultural enterprise growth.' }
              ].map((item, index) => (
                <motion.div key={index} variants={fadeInUp} className="p-8 bg-surface border border-outline-variant rounded-xl hover:border-primary hover:shadow-lg transition-all">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary">
                      {item.icon}
                    </span>
                  </div>
                  <h4 className="font-headline-md text-headline-md mb-3">
                    {item.title}
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-inverse-surface py-section-padding-desktop">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-max-width mx-auto px-gutter text-center"
        >
          <motion.h2 variants={fadeInUp} className="font-display-lg text-display-lg-mobile md:text-display-lg text-surface mb-6">
            Ready to Optimize Your Agricultural Output?
          </motion.h2>
          <motion.p variants={fadeInUp} className="font-body-lg text-body-lg text-surface-variant max-w-2xl mx-auto mb-10">
            Join the network of forward-thinking enterprises leveraging our
            technology and expertise to drive the next green revolution.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary text-on-primary font-label-md text-label-md px-10 py-4 rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl">
              Contact Our Experts
            </Link>
            <Link to="/media" className="border border-surface text-surface font-label-md text-label-md px-10 py-4 rounded-full hover:bg-surface hover:text-primary transition-all">
              Download Portfolio
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </motion.main>
  )
}
