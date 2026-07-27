import { createFileRoute, Link } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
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

function ContactPage() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
      className="bg-background"
    >
      <style>{`
        .form-input-focus:focus {
            border-color: #00450d;
            box-shadow: 0 0 0 2px rgba(0, 69, 13, 0.1);
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="relative bg-surface-container-low overflow-hidden">
        <div className="max-w-max-width mx-auto px-gutter py-section-padding-desktop flex flex-col md:flex-row items-center gap-16 relative z-10">
          <motion.div variants={staggerContainer} className="w-full md:w-1/2 space-y-6">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed text-on-primary-fixed rounded-full font-label-md text-sm">
              <span className="material-symbols-outlined text-[18px]">hub</span>
              Global Reach, Local Expertise
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface max-w-xl">
              Connect with Us
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              We're here to facilitate your next big step in sustainable growth and operational excellence. Reach out to our team of experts across Nigeria.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 bg-surface-container-highest rounded-lg">
                <span className="material-symbols-outlined text-primary">mail</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-outline">Direct Support</p>
                  <a className="font-label-md text-primary" href="mailto:optimaldelux@gmail.com">optimaldelux@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-surface-container-highest rounded-lg">
                <span className="material-symbols-outlined text-primary">call</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-outline">Phone Support</p>
                  <a className="font-label-md text-primary" href="tel:+2348036535223">+234 803 653 5223</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full md:w-1/2 relative h-[500px]"
          >
            <div className="absolute inset-0 bg-primary-container/5 rounded-3xl -rotate-2"></div>
            <img 
              className="w-full h-full object-cover rounded-3xl shadow-xl relative z-10 rotate-1 transition-transform hover:rotate-0 duration-500" 
              alt="Professional agricultural consultant" 
              src="/images/drive_images/1_20251107_183513_0000.png"
            />
          </motion.div>
        </div>
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-fixed/20 to-transparent pointer-events-none"></div>
      </section>

      {/* Bento Grid Contact & Locations */}
      <section className="max-w-max-width mx-auto px-gutter py-section-padding-desktop">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Contact Form Card */}
          <motion.div variants={fadeInUp} className="md:col-span-7 bg-surface-container-lowest border border-outline-variant p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-10">
              <h2 className="font-headline-lg text-headline-lg mb-2">Send us a Message</h2>
              <p className="text-on-surface-variant">Complete the form below and a representative will contact you within 24 hours.</p>
            </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label className="font-label-md text-on-surface-variant transition-colors group-focus-within:text-primary">Full Name</label>
                  <input className="w-full border border-outline-variant rounded-lg p-3 form-input-focus transition-all bg-background outline-none" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-2 group">
                  <label className="font-label-md text-on-surface-variant transition-colors group-focus-within:text-primary">Email Address</label>
                  <input className="w-full border border-outline-variant rounded-lg p-3 form-input-focus transition-all bg-background outline-none" placeholder="john@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="font-label-md text-on-surface-variant transition-colors group-focus-within:text-primary">Service Area</label>
                <select className="w-full border border-outline-variant rounded-lg p-3 form-input-focus transition-all bg-background outline-none appearance-none">
                  <option>Strategic Advisory</option>
                  <option>Supply Chain</option>
                  <option>Quality Assurance</option>
                  <option>Agri-Finance</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2 group">
                <label className="font-label-md text-on-surface-variant transition-colors group-focus-within:text-primary">Your Message</label>
                <textarea className="w-full border border-outline-variant rounded-lg p-3 form-input-focus transition-all bg-background outline-none resize-y" placeholder="How can we help you achieve your goals?" rows={5}></textarea>
              </div>
              <button className="w-full bg-primary text-on-primary py-4 rounded-lg font-headline-md hover:bg-primary-container transition-colors shadow-lg shadow-primary/10 active:scale-[0.98]" type="submit">
                Send Inquiry
              </button>
            </form>
          </motion.div>

          {/* Office Locations & Socials Column */}
          <motion.div variants={staggerContainer} className="md:col-span-5 space-y-8">
            
            {/* Abuja HQ */}
            <motion.div variants={fadeInUp} className="bg-surface-container-high border border-outline-variant p-8 rounded-2xl group hover:border-primary transition-colors cursor-pointer shadow-sm hover:shadow-md">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary transform group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <span className="font-label-md text-primary bg-primary-fixed px-3 py-1 rounded-full text-xs">Headquarters</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">Abuja HQ</h3>
              <p className="text-on-surface-variant mb-4">Plot 452 Constitution Avenue, Central Business District, Abuja.</p>
              <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                View on Map
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </motion.div>

            {/* Kano Branch */}
            <motion.div variants={fadeInUp} className="bg-surface-container-high border border-outline-variant p-8 rounded-2xl group hover:border-primary transition-colors cursor-pointer shadow-sm hover:shadow-md">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-tertiary rounded-xl flex items-center justify-center text-on-tertiary transform group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined">business</span>
                </div>
                <span className="font-label-md text-tertiary bg-tertiary-fixed px-3 py-1 rounded-full text-xs">Regional Office</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">Kano Branch</h3>
              <p className="text-on-surface-variant mb-4">G24, Abdullahi Bayero Road, Nassarawa, Kano.</p>
              <div className="flex items-center gap-2 text-tertiary font-bold group-hover:gap-4 transition-all">
                View on Map
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </motion.div>

            {/* Social Presence */}
            <motion.div variants={fadeInUp} className="p-8 border border-outline-variant rounded-2xl bg-white shadow-sm">
              <h3 className="font-label-md text-on-surface-variant uppercase tracking-widest text-sm mb-6">Follow our journey</h3>
              <div className="flex gap-4">
                <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all hover:-translate-y-1" href="#">
                  <span className="material-symbols-outlined">public</span>
                </a>
                <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all hover:-translate-y-1" href="#">
                  <span className="material-symbols-outlined">share</span>
                </a>
                <a className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all hover:-translate-y-1" href="#">
                  <span className="material-symbols-outlined">alternate_email</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Map Section */}
      <section className="bg-surface-container-low py-section-padding-desktop overflow-hidden">
        <div className="max-w-max-width mx-auto px-gutter">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <motion.div variants={fadeInUp}>
              <h2 className="font-display-lg text-display-lg">Global Footprint</h2>
              <p className="text-on-surface-variant font-body-lg">Strategically positioned to serve your business needs across West Africa.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="hidden md:block">
              <div className="flex gap-4 p-2 bg-surface-container rounded-lg border border-outline-variant">
                <button className="px-4 py-2 bg-surface-container-lowest rounded font-label-md shadow-sm">Street</button>
                <button className="px-4 py-2 text-on-surface-variant font-label-md">Satellite</button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-[400px] md:h-[600px] rounded-3xl border border-outline-variant relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute inset-0 bg-primary/20 z-10 pointer-events-none mix-blend-overlay transition-colors duration-700 group-hover:bg-primary/5"></div>
            
            {/* Using a custom drive image to represent a stylized map or aerial view */}
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
              style={{ backgroundImage: "url('/images/drive_images/_storage_emulated_0_Pictures_Canva_14_20251107_190639_0013.png')" }}
            ></div>
            
            <div className="absolute bottom-8 left-8 z-20 max-w-xs bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-primary/20 shadow-xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
                <span className="font-label-md text-primary">Office Hours Active</span>
              </div>
              <p className="text-sm text-on-surface-variant mb-1">Monday — Friday</p>
              <p className="font-bold text-on-surface">08:00 AM — 06:00 PM (GMT+1)</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-max-width mx-auto px-gutter py-section-padding-desktop">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-inverse-surface rounded-[40px] p-12 md:p-24 text-center relative overflow-hidden group hover:shadow-2xl transition-shadow duration-500"
        >
          <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary-fixed">
              Ready to begin your journey with us?
            </h2>
            <p className="text-on-primary-fixed/70 text-body-lg">
              Our experts are standing by to provide tailored solutions for your unique operational requirements.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-primary text-on-primary px-8 py-4 rounded-xl font-headline-md hover:bg-primary-container hover:scale-105 transition-all shadow-lg">
                Schedule a Call
              </button>
              <Link to="/case-studies" className="border border-on-primary-fixed text-on-primary-fixed px-8 py-4 rounded-xl font-headline-md hover:bg-on-primary-fixed hover:text-inverse-surface hover:scale-105 transition-all">
                Explore Case Studies
              </Link>
            </div>
          </div>
          {/* Abstract Shader Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity duration-700">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#91d78a_0%,_transparent_50%)] transform group-hover:scale-110 transition-transform duration-1000"></div>
          </div>
        </motion.div>
      </section>
    </motion.main>
  )
}
