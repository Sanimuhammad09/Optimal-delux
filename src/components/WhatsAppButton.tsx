import React from 'react'
import { BRAND, getWhatsAppUrl } from '~/data/brand'

/**
 * Floating WhatsApp quick-contact widget anchored on the right side of the viewport.
 */
export function WhatsAppButton() {
  const href = getWhatsAppUrl()

  return (
    <div className="fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-50 flex items-center gap-3 group">
      {/* Desktop slide-out info pill */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex items-center gap-2.5 bg-surface-container-lowest/95 backdrop-blur-md text-on-surface border border-outline-variant/80 px-4 py-2.5 rounded-full shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto transition-all duration-300"
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
        <span className="text-xs font-semibold tracking-wide text-primary">
          Chat with Optimal Delux
        </span>
        <span className="text-xs text-on-surface-variant font-medium">
          {BRAND.phoneDisplay}
        </span>
      </a>

      {/* Main circular WhatsApp icon button */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Optimal Delux Limited on WhatsApp (${BRAND.phoneDisplay})`}
        title={`WhatsApp Optimal Delux: ${BRAND.phoneDisplay}`}
        className="relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_10px_28px_rgba(18,140,126,0.4)] ring-4 ring-white/80 hover:scale-110 active:scale-95 transition-transform duration-200"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
          style={{ animationDuration: '2.8s' }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="relative w-7 h-7 fill-current"
        >
          <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.75 12.75 0 0 0 6.33 1.68h.01c7.05 0 12.79-5.74 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.56 10.56 0 0 1-1.63-5.65c0-5.84 4.75-10.59 10.6-10.59 2.83 0 5.49 1.1 7.49 3.1a10.52 10.52 0 0 1 3.1 7.49c0 5.84-4.76 10.53-10.64 10.53zm5.81-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.36.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </div>
  )
}
