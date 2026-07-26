import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import * as React from 'react'
import { DefaultCatchBoundary } from '~/components/DefaultCatchBoundary'
import { NotFound } from '~/components/NotFound'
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
        title: 'Optimal Delux Limited | Empowering African Agriculture',
        description: 'Modernizing farming through technology and expertise.',
      }),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap',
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
      { rel: 'manifest', href: '/site.webmanifest', color: '#fffff' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
    scripts: [
      {
        src: '/customScript.js',
        type: 'text/javascript',
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

function TopNavBar() {
  return (
    <nav className="bg-surface sticky top-0 z-50 border-b border-surface-variant">
      <div className="max-w-max-width mx-auto px-gutter py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img
            alt="Optimal Delux Limited Logo"
            className="h-10 w-10 object-contain"
            src="/images/logo.png"
          />
          <span className="font-headline-md text-headline-md font-bold text-primary">
            Optimal Delux Limited
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link
            to="/services"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            Services
          </Link>
          <Link
            to="/about"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            About Us
          </Link>
          <Link
            to="/case-studies"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            Case Studies
          </Link>
          <Link
            to="/sustainability"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            Sustainability
          </Link>
          <Link
            to="/media"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            Media
          </Link>
          <Link
            to="/contact"
            activeProps={{ className: 'border-b-2 border-primary text-primary pb-1' }}
            inactiveProps={{ className: 'text-on-surface-variant hover:text-primary transition-colors' }}
            className="font-label-md text-label-md"
          >
            Contact
          </Link>
        </div>
        <Link to="/contact" className="bg-primary text-on-primary px-6 py-2 rounded font-label-md text-label-md hover:bg-opacity-90 transition-all">
          Get a Quote
        </Link>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-inverse-surface py-section-padding-desktop">
      <div className="max-w-max-width mx-auto px-gutter grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <img
              alt="Logo"
              className="h-12 w-auto invert brightness-0"
              src="/images/logo.png"
            />
            <span className="font-headline-md text-headline-md font-bold text-surface-container-lowest dark:text-primary">
              Optimal Delux Limited
            </span>
          </div>
          <p className="font-body-md text-body-md text-surface-variant dark:text-on-surface-variant max-w-xs md:text-left">
            Delivering modern agricultural excellence and sustainable community growth since 2010.
          </p>
        </div>
        <nav className="col-span-3 flex flex-wrap justify-end gap-6 h-fit">
          <Link
            className="font-body-md text-body-md text-surface-variant dark:text-on-surface-variant hover:text-primary-fixed-dim dark:hover:text-primary transition-colors"
            to="/"
          >
            Privacy Policy
          </Link>
          <Link
            className="font-body-md text-body-md text-surface-variant dark:text-on-surface-variant hover:text-primary-fixed-dim dark:hover:text-primary transition-colors"
            to="/"
          >
            Terms of Service
          </Link>
          <Link
            className="font-body-md text-body-md text-surface-variant dark:text-on-surface-variant hover:text-primary-fixed-dim dark:hover:text-primary transition-colors"
            to="/"
          >
            Cookie Policy
          </Link>
          <Link
            className="font-body-md text-body-md text-surface-variant dark:text-on-surface-variant hover:text-primary-fixed-dim dark:hover:text-primary transition-colors"
            to="/"
          >
            Sitemap
          </Link>
        </nav>
      </div>
      <div className="text-center text-surface-variant dark:text-on-surface-variant font-body-md text-body-md">
        © 2024 Optimal Delux Limited. All rights reserved.
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-on-background font-body-md overflow-x-hidden">
        <TopNavBar />
        {children}
        <Footer />
        <TanStackRouterDevtools position="bottom-right" />
        <Scripts />
      </body>
    </html>
  )
}
