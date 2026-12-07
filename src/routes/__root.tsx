import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import * as React from 'react'
import { DefaultCatchBoundary } from '~/components/DefaultCatchBoundary'
import { NotFound } from '~/components/NotFound'
import { WhatsAppButton } from '~/components/WhatsAppButton'
import { BRAND, NAV_LINKS, getWhatsAppUrl } from '~/data/brand'
import appCss from '~/styles/app.css?url'
import { seo } from '~/utils/seo'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      ...seo({
        title: `${BRAND.name} | ${BRAND.tagline}`,
        description: BRAND.description,
      }),
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
      },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

function TopNavBar() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header className="bg-surface/95 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/60 shadow-[0_4px_24px_-12px_rgba(0,69,13,0.08)]">
      <nav
        aria-label="Primary navigation"
        className="max-w-max-width mx-auto px-4 sm:px-gutter py-3.5 flex justify-between items-center gap-4"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
        >
          <img
            alt={`${BRAND.name} Logo`}
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
            src="/images/logo.webp"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-base sm:text-xl tracking-tight text-primary whitespace-nowrap">
              {BRAND.shortName}
              <span className="hidden sm:inline"> Limited</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-on-surface-variant font-semibold hidden sm:block">
              Agritech &amp; Agribusiness
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links — About Us ordered before Services */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              activeProps={{
                className:
                  'text-primary font-bold border-b-2 border-primary pb-1',
              }}
              inactiveProps={{
                className:
                  'text-on-surface-variant hover:text-primary pb-1 border-b-2 border-transparent',
              }}
              className="text-sm font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-container transition-all shadow-sm hover:shadow-md whitespace-nowrap"
          >
            <span>Get a Quote</span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-primary hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-variant/60 bg-surface-container-lowest/98 backdrop-blur-md shadow-xl"
        >
          <div className="max-w-max-width mx-auto px-4 sm:px-gutter py-5 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                onClick={() => setMobileOpen(false)}
                activeProps={{
                  className:
                    'bg-primary/10 text-primary font-bold border-l-4 border-primary',
                }}
                inactiveProps={{
                  className:
                    'text-on-surface-variant hover:bg-surface-container hover:text-primary border-l-4 border-transparent',
                }}
                className="px-4 py-3 rounded-r-lg text-base font-semibold transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-[18px] opacity-60">
                  chevron_right
                </span>
              </Link>
            ))}

            <div className="mt-4 pt-4 border-t border-outline-variant/60 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-3 rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors"
              >
                <span>Get a Quote</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                <span>WhatsApp: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-inverse-surface text-surface-variant pt-16 pb-10 border-t border-white/10">
      <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img
                alt={`${BRAND.name} Logo`}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 object-contain rounded-lg bg-white p-1"
                src="/images/logo.webp"
              />
              <div>
                <span className="block font-bold text-lg text-white leading-tight">
                  {BRAND.name}
                </span>
                <span className="text-xs text-primary-fixed-dim tracking-wider uppercase">
                  {BRAND.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-surface-variant/85 leading-relaxed mb-6 max-w-xs">
              Modernizing Nigerian and African agriculture through precision
              agronomy, climate-smart irrigation, soil laboratory science, and
              inclusive outgrower networks since {BRAND.foundedYear}.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${BRAND.email}`}
                aria-label={`Email ${BRAND.name}`}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  mail
                </span>
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label={`Call ${BRAND.name}`}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  call
                </span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Optimal Delux Limited"
                className="w-10 h-10 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chat
                </span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Explore Optimal Delux
            </h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-surface-variant/85 hover:text-primary-fixed transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Column */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Our Offices
            </h4>
            <div className="space-y-4 text-sm text-surface-variant/85">
              {BRAND.offices.map((office) => (
                <div key={office.name}>
                  <p className="font-semibold text-white">{office.name}</p>
                  <p className="leading-relaxed">{office.address}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact Column */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm text-surface-variant/85">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-primary-fixed transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                    mail
                  </span>
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="hover:text-primary-fixed transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                    call
                  </span>
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2.5 rounded-lg text-xs font-bold tracking-wide hover:opacity-95 transition-opacity"
                >
                  <span>WhatsApp Us Directly</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_outward
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-surface-variant/75">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/about" className="hover:text-primary-fixed transition-colors">
              About Us
            </Link>
            <Link to="/services" className="hover:text-primary-fixed transition-colors">
              Services
            </Link>
            <Link to="/sustainability" className="hover:text-primary-fixed transition-colors">
              ESG &amp; Sustainability
            </Link>
            <Link to="/contact" className="hover:text-primary-fixed transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-on-background font-body-md overflow-x-hidden antialiased">
        <TopNavBar />
        {children}
        <Footer />
        <WhatsAppButton />
        {import.meta.env.DEV ? (
          <TanStackRouterDevtools position="bottom-left" />
        ) : null}
        <Scripts />
      </body>
    </html>
  )
}
