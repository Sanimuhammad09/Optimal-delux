import { createFileRoute, Link } from '@tanstack/react-router'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND, getWhatsAppUrl } from '~/data/brand'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('Agricultural Advisory & Soil Lab')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [mapView, setMapView] = useState<'abuja' | 'kano'>('abuja')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const whatsAppPrefill = getWhatsAppUrl(
    `Hello ${BRAND.name}, my name is ${name || 'a prospective partner'}${email ? ` (${email})` : ''}. I am interested in ${service}. ${message || 'Please share more details.'}`,
  )

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="bg-background"
    >
      {/* Hero Section */}
      <section className="relative bg-surface-container-low overflow-hidden">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary-fixed text-on-primary-fixed rounded-full font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">hub</span>
              Global Standards, Local Expertise
            </div>
            <h1 className="font-bold text-3xl sm:text-5xl text-on-surface max-w-xl leading-tight">
              Connect with {BRAND.shortName}
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
              Ready to scale your farm infrastructure, commission soil testing,
              or partner on outgrower operations? Speak directly with our Abuja
              and Kano teams.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 p-4 bg-white border border-outline-variant rounded-xl hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-primary">
                  mail
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                    Direct Email
                  </p>
                  <p className="font-bold text-sm text-primary truncate">
                    {BRAND.email}
                  </p>
                </div>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 p-4 bg-white border border-outline-variant rounded-xl hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-primary">
                  call
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                    Phone / WhatsApp
                  </p>
                  <p className="font-bold text-sm text-primary">
                    {BRAND.phoneDisplay}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/60 aspect-[4/3]">
              <img
                className="w-full h-full object-cover"
                alt="Optimal Delux Limited agricultural consultant"
                fetchPriority="high"
                decoding="sync"
                src="/images/female_agronomist.webp"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Office Cards */}
      <section className="max-w-max-width mx-auto px-4 sm:px-gutter py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-white border border-outline-variant p-6 sm:p-10 rounded-2xl lux-shadow">
            <div className="mb-8">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
                Send us a Message
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base">
                Fill in your inquiry below and continue directly via WhatsApp or
                email with our team.
              </p>
            </div>

            {submitted ? (
              <div className="bg-primary-fixed/35 border border-primary/30 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">
                    check_circle
                  </span>
                  <h3 className="font-bold text-xl">
                    Inquiry Ready to Send, {name}!
                  </h3>
                </div>
                <p className="text-sm text-on-surface-variant">
                  Choose your preferred channel below to dispatch your message
                  immediately to {BRAND.name}:
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsAppPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold text-sm hover:opacity-95 transition-opacity inline-flex items-center gap-2"
                  >
                    <span>Send via WhatsApp ({BRAND.phoneDisplay})</span>
                  </a>
                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                      `Optimal Delux Inquiry: ${service}`,
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
                    )}`}
                    className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-primary-container transition-colors inline-flex items-center gap-2"
                  >
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-on-surface-variant underline px-3 py-2"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-semibold text-on-surface-variant"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-outline-variant rounded-lg p-3 focus:border-primary focus:ring-2 focus:ring-primary/15 bg-background outline-none"
                      placeholder="Your full name"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-semibold text-on-surface-variant"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-outline-variant rounded-lg p-3 focus:border-primary focus:ring-2 focus:ring-primary/15 bg-background outline-none"
                      placeholder="you@organization.com"
                      type="email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-service"
                    className="text-sm font-semibold text-on-surface-variant"
                  >
                    Service Area
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-3 focus:border-primary focus:ring-2 focus:ring-primary/15 bg-background outline-none"
                  >
                    <option>Agricultural Advisory &amp; Soil Lab</option>
                    <option>Solar Irrigation &amp; Farm Infrastructure</option>
                    <option>Outgrower Networks &amp; Supply Chain</option>
                    <option>Agri-Finance &amp; Partnership</option>
                    <option>Other Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-semibold text-on-surface-variant"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-3 focus:border-primary focus:ring-2 focus:ring-primary/15 bg-background outline-none resize-y"
                    placeholder="Tell us about your farm, location, or partnership goals..."
                    rows={5}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    className="flex-1 bg-primary text-on-primary py-4 px-6 rounded-lg font-bold hover:bg-primary-container transition-colors shadow-lg shadow-primary/10"
                    type="submit"
                  >
                    Prepare Inquiry
                  </button>
                  <a
                    href={whatsAppPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white py-4 px-6 rounded-lg font-bold hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2"
                  >
                    <span>Instant WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Office Locations */}
          <div className="lg:col-span-5 space-y-6">
            {BRAND.offices.map((office, idx) => (
              <div
                key={office.name}
                className="bg-surface-container-low border border-outline-variant p-7 rounded-2xl hover:border-primary transition-colors shadow-sm"
              >
                <div className="flex justify-between items-start mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-white ${
                      idx === 0 ? 'bg-primary' : 'bg-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined">
                      {idx === 0 ? 'location_on' : 'business'}
                    </span>
                  </div>
                  <span className="font-bold text-primary bg-primary-fixed px-3 py-1 rounded-full text-xs">
                    {office.label}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                  {office.name}
                </h3>
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed">
                  {office.address}
                </p>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                >
                  <span>View on Google Maps</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </a>
              </div>
            ))}

            {/* Business Hours */}
            <div className="p-7 border border-outline-variant rounded-2xl bg-white shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2.5 h-2.5 bg-[#25D366] rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Office Hours Active
                </span>
              </div>
              <p className="text-sm text-on-surface-variant mb-1">
                Monday — Friday
              </p>
              <p className="font-bold text-on-surface">
                08:00 AM — 06:00 PM (WAT / GMT+1)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footprint Preview */}
      <section className="bg-surface-container-low py-16 md:py-20">
        <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="font-bold text-3xl sm:text-4xl text-primary">
                Nigerian Operational Footprint
              </h2>
              <p className="text-on-surface-variant mt-1">
                Serving commercial farms and rural cooperatives across West
                Africa from Abuja and Kano.
              </p>
            </div>
            <div className="flex gap-2 p-1.5 bg-surface-container rounded-lg border border-outline-variant w-fit">
              <button
                type="button"
                onClick={() => setMapView('abuja')}
                className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
                  mapView === 'abuja'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                Abuja HQ
              </button>
              <button
                type="button"
                onClick={() => setMapView('kano')}
                className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
                  mapView === 'kano'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                Kano Hub
              </button>
            </div>
          </div>

          <div className="h-[340px] sm:h-[440px] rounded-2xl border border-outline-variant relative overflow-hidden shadow-xl">
            <img
              src={
                mapView === 'abuja'
                  ? '/images/drone_shot.webp'
                  : '/images/farmers_community.webp'
              }
              alt={
                mapView === 'abuja'
                  ? 'Optimal Delux Abuja HQ agricultural operations view'
                  : 'Optimal Delux Kano regional hub outgrower view'
              }
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto max-w-md bg-white/95 backdrop-blur-md p-5 rounded-xl border border-primary/20 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                {mapView === 'abuja'
                  ? BRAND.offices[0].label
                  : BRAND.offices[1].label}
              </p>
              <p className="font-bold text-lg text-on-surface mb-1">
                {mapView === 'abuja'
                  ? BRAND.offices[0].name
                  : BRAND.offices[1].name}
              </p>
              <p className="text-sm text-on-surface-variant mb-3">
                {mapView === 'abuja'
                  ? BRAND.offices[0].address
                  : BRAND.offices[1].address}
              </p>
              <Link
                to="/services"
                className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline"
              >
                <span>View Regional Services</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
