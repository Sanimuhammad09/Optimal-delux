import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    image: '/images/drive_images/_storage_emulated_0_Pictures_Canva_7_20251101_090644_0006.png',
    title: 'Cultivating the Future of Luxury Agriculture',
    subtitle: 'Optimal Delux delivers premium farm-to-table excellence through sustainable practices, advanced technology, and uncompromising quality.'
  },
  {
    image: '/images/drive_images/8_20251101_090644_0007.png',
    title: 'Uncompromising Quality & Precision',
    subtitle: 'Every step of our process is monitored and perfected to guarantee the highest standard of agricultural output globally.'
  },
  {
    image: '/images/drive_images/3_20251107_183513_0002.png',
    title: 'Pioneering Sustainable Ecosystems',
    subtitle: "We believe that luxury shouldn't cost the earth. Our methods are 100% organic, carbon-neutral, and biodiversity-friendly."
  },
  {
    image: '/images/drive_images/4_20251107_183513_0003.png',
    title: 'Global Reach, Farm-to-Table Excellence',
    subtitle: 'Seamless luxury supply chain logistics delivering farm-fresh produce to premium restaurants and markets worldwide.'
  }
];

export const Route = createFileRoute('/')({
  component: Homepage,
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

function Homepage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="bg-background"
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-primary/40 z-10"></div>
            <img
              src={slides[currentSlide].image}
              alt="Optimal Delux Hero"
              className="w-full h-full object-cover object-center relative z-0"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-max-width mx-auto px-gutter py-section-padding-desktop w-full">
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} variants={staggerContainer} initial="hidden" animate="visible" exit="hidden" className="max-w-3xl text-on-primary">
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md mb-6">ESTABLISHED 2010</motion.span>
              <motion.h1 variants={fadeInUp} className="font-display-lg text-display-lg md:text-display-lg mb-6 leading-tight">{slides[currentSlide].title}</motion.h1>
              <motion.p variants={fadeInUp} className="font-body-lg text-body-lg mb-10 opacity-90">{slides[currentSlide].subtitle}</motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Link to="/about" className="bg-white text-primary px-8 py-4 rounded-lg font-label-md hover:bg-primary-fixed transition-colors flex items-center justify-center gap-2">
                  Discover Our Heritage
                  <span className="material-symbols-outlined">trending_flat</span>
                </Link>
                <Link to="/services" className="border border-white text-white px-8 py-4 rounded-lg font-label-md hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                  Explore Premium Produce
                  <span className="material-symbols-outlined">grid_view</span>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/70'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Impact Stats Bar */}
      <section className="bg-primary py-12 text-on-primary relative overflow-hidden">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div variants={fadeInUp} className="text-center md:border-r border-on-primary/20 last:border-0">
              <div className="text-primary-fixed font-display-lg text-[40px] mb-1">15+</div>
              <div className="font-label-md opacity-80">Years of Excellence</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center md:border-r border-on-primary/20 last:border-0">
              <div className="text-primary-fixed font-display-lg text-[40px] mb-1">50K+</div>
              <div className="font-label-md opacity-80">Hectares Cultivated</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center md:border-r border-on-primary/20 last:border-0">
              <div className="text-primary-fixed font-display-lg text-[40px] mb-1">12+</div>
              <div className="font-label-md opacity-80">Premium Crop Varieties</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center last:border-0">
              <div className="text-primary-fixed font-display-lg text-[40px] mb-1">100%</div>
              <div className="font-label-md opacity-80">Sustainable Practices</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Ecosystem (Bento Grid) */}
      <section className="py-section-padding-desktop bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="font-headline-lg text-headline-lg mb-4 text-primary">The Optimal Core</motion.h2>
            <motion.p variants={fadeInUp} className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Innovative luxury agriculture driven by cutting-edge digital platforms and uncompromising standards of excellence.</motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
            {/* Optimal Yield */}
            <motion.div variants={fadeInUp} className="md:col-span-8 bg-white border border-outline-variant rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary">
              <div>
                <div className="w-12 h-12 bg-primary-container/20 rounded-lg flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">Optimal Yield</h3>
                <p className="text-on-surface-variant max-w-md">Advanced crop management and premium harvesting techniques ensuring the highest quality produce for discerning global markets.</p>
              </div>
              <Link className="text-primary font-label-md flex items-center gap-2 group" to="/services">
                Explore Ecosystem
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </motion.div>
            {/* Eco-Tech */}
            <motion.div variants={fadeInUp} className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary">
              <div>
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-primary-fixed mb-6">
                  <span className="material-symbols-outlined">biotech</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">Eco-Tech</h3>
                <p className="text-white/80">State-of-the-art agricultural technology integrating AI and IoT for precision luxury farming.</p>
              </div>
              <Link className="text-primary-fixed font-label-md flex items-center gap-2 group" to="/services">
                Precision Agriculture
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </motion.div>
            {/* Global Supply */}
            <motion.div variants={fadeInUp} className="md:col-span-4 bg-white border border-outline-variant rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary">
              <div>
                <div className="w-12 h-12 bg-secondary-container/20 rounded-lg flex items-center justify-center text-secondary mb-6">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">Global Supply</h3>
                <p className="text-on-surface-variant">Seamless luxury supply chain logistics delivering farm-fresh produce to premium restaurants and markets worldwide.</p>
              </div>
              <Link className="text-secondary font-label-md flex items-center gap-2 group" to="/services">
                Global Supply
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </motion.div>
            {/* Nature's Harmony */}
            <motion.div variants={fadeInUp} className="md:col-span-8 relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary group">
              <div className="absolute inset-0 bg-tertiary/90 z-10"></div>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('/images/drive_images/1_20251101_090643_0000.png')" }}></div>
              <div className="relative z-20 p-8 h-full flex flex-col justify-between text-white">
                <div>
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-primary-fixed mb-6">
                    <span className="material-symbols-outlined">eco</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">Nature's Harmony</h3>
                  <p className="text-white/80 max-w-md">An unwavering commitment to soil health, biodiversity, and sustainable ecosystem management for future generations. We believe luxury shouldn't cost the earth.</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-primary-fixed font-bold">100%</span>
                    <span className="text-sm opacity-60">Organic Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary-fixed font-bold">Zero</span>
                    <span className="text-sm opacity-60">Carbon Footprint</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Platform Deep-Dive */}
      <section className="py-section-padding-desktop">
        <div className="max-w-max-width mx-auto px-gutter">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp} className="w-full lg:w-1/2">
              <img alt="Precision Farming Technology" className="w-full rounded-2xl shadow-2xl" src="/images/drive_images/2_20251101_090643_0001.png"/>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer} className="w-full lg:w-1/2">
              <motion.span variants={fadeInUp} className="text-primary font-label-md mb-4 block">PREMIUM CULTIVATION</motion.span>
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-headline-lg mb-8">Precision Agriculture Powered by Technology</motion.h2>
              <div className="space-y-8">
                <motion.div variants={fadeInUp} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container">
                    <span className="material-symbols-outlined text-sm">radar</span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm font-bold mb-1">Precision Monitoring</h4>
                    <p className="text-on-surface-variant">Monitor soil health and crop vitality in real-time through our comprehensive dashboard. Ensure every harvest meets luxury standards.</p>
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container">
                    <span className="material-symbols-outlined text-sm">wb_sunny</span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm font-bold mb-1">Automated Climate Control</h4>
                    <p className="text-on-surface-variant">Deploy smart irrigation and climate systems to ensure perfect growing conditions, responding to environmental shifts instantly.</p>
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container">
                    <span className="material-symbols-outlined text-sm">analytics</span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm font-bold mb-1">Yield Analytics</h4>
                    <p className="text-on-surface-variant">Make informed decisions with comprehensive analytics and reporting tools designed for high-scale luxury agribusiness operations.</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooted in Community */}
      <section className="relative bg-surface overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full">
            <img alt="Chef inspecting premium produce" className="absolute inset-0 w-full h-full object-cover" src="/images/drive_images/3_20251101_090643_0002.png"/>
          </div>
          <div className="w-full lg:w-1/2 p-gutter md:p-16 lg:p-24 flex flex-col justify-center bg-white border-l border-outline-variant">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer}>
              <motion.span variants={fadeInUp} className="text-primary font-label-md mb-6 block">ROOTED IN EXCELLENCE</motion.span>
              <motion.div variants={fadeInUp} className="mb-10 relative">
                <span className="material-symbols-outlined text-6xl text-primary/10 absolute -top-8 -left-8">format_quote</span>
                <p className="font-headline-md text-headline-md italic leading-relaxed text-on-surface z-10 relative">
                  "Partnering with Optimal Delux has transformed our supply chain. The quality of their premium crops is unmatched, and their commitment to sustainability sets a new global standard."
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-primary">ER</div>
                <div>
                  <p className="font-bold">Elena Rossi</p>
                  <p className="text-sm text-on-surface-variant">Michelin-Starred Executive Chef</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-section-padding-desktop bg-surface-container-low">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="flex justify-between items-end mb-12">
            <div>
              <motion.h2 variants={fadeInUp} className="font-headline-lg text-headline-lg mb-2 text-primary">Insights & Innovations</motion.h2>
              <motion.p variants={fadeInUp} className="text-on-surface-variant">Stay informed about our latest developments in sustainable luxury agriculture.</motion.p>
            </div>
            <motion.div variants={fadeInUp}>
              <Link className="hidden md:flex items-center gap-2 text-primary font-label-md group hover:translate-x-1 transition-all" to="/media">
                View All News <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* News Item 1 */}
            <motion.div variants={fadeInUp} className="bg-white rounded-xl overflow-hidden border border-outline-variant flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Awards</div>
                <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('/images/drive_images/4_20251101_090643_0003.png')" }}></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-on-surface-variant text-sm mb-3">August 15, 2026</span>
                <h3 className="font-headline-sm font-bold mb-4 line-clamp-2">Optimal Delux Wins Global Sustainability Award</h3>
                <p className="text-on-surface-variant text-sm mb-6 flex-1">Learn about our latest initiatives to redefine eco-friendly luxury farming and our commitment to zero-carbon supply chains.</p>
                <Link className="text-primary font-label-md flex items-center gap-1 group/link" to="/media">
                  Read More <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">chevron_right</span>
                </Link>
              </div>
            </motion.div>
            {/* News Item 2 */}
            <motion.div variants={fadeInUp} className="bg-white rounded-xl overflow-hidden border border-outline-variant flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Technology</div>
                <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('/images/drive_images/5_20251107_182248_0004.png')" }}></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-on-surface-variant text-sm mb-3">July 10, 2026</span>
                <h3 className="font-headline-sm font-bold mb-4 line-clamp-2">Introducing AI-Driven Vertical Farming Capabilities</h3>
                <p className="text-on-surface-variant text-sm mb-6 flex-1">Our new smart-farming initiative is helping us grow premium crops year-round with zero pesticides and 90% less water.</p>
                <Link className="text-primary font-label-md flex items-center gap-1 group/link" to="/media">
                  Read More <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">chevron_right</span>
                </Link>
              </div>
            </motion.div>
            {/* News Item 3 */}
            <motion.div variants={fadeInUp} className="bg-white rounded-xl overflow-hidden border border-outline-variant flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Expansion</div>
                <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('/images/drive_images/6_20251101_090644_0005.png')" }}></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-on-surface-variant text-sm mb-3">June 5, 2026</span>
                <h3 className="font-headline-sm font-bold mb-4 line-clamp-2">Expanding Our Premium Organic Portfolio Worldwide</h3>
                <p className="text-on-surface-variant text-sm mb-6 flex-1">Read how we are bringing farm-to-table excellence to Michelin-starred restaurants globally with our new logistics network.</p>
                <Link className="text-primary font-label-md flex items-center gap-1 group/link" to="/media">
                  Read More <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">chevron_right</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-section-padding-desktop bg-primary text-on-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container rounded-full blur-[120px] opacity-20 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-container rounded-full blur-[120px] opacity-20 -ml-48 -mb-48"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-max-width mx-auto px-gutter text-center relative z-10">
          <motion.h2 variants={fadeInUp} className="font-display-lg text-display-lg-mobile md:text-display-lg mb-6">Elevate Your Agricultural Standards</motion.h2>
          <motion.p variants={fadeInUp} className="font-body-lg text-body-lg mb-12 opacity-80 max-w-2xl mx-auto">Partner with Optimal Delux and experience the pinnacle of sustainable, luxury agriculture.</motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-white text-primary px-10 py-4 rounded-lg font-bold hover:bg-primary-fixed transition-colors">
              Partner With Us
            </Link>
            <Link to="/sustainability" className="border-2 border-white text-white px-10 py-4 rounded-lg font-bold hover:bg-white/10 transition-colors">
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </motion.main>
  )
}
