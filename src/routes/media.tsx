import { createFileRoute } from '@tanstack/react-router'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND } from '~/data/brand'

export const Route = createFileRoute('/media')({
  component: MediaPage,
})

interface MediaItem {
  id: string
  thumb: string
  full: string
  caption: string
  category: 'Operations' | 'Field & Community'
}

const EDITORIAL_HIGHLIGHTS: MediaItem[] = [
  {
    id: 'ed-1',
    thumb: '/images/drone_shot.webp',
    full: '/images/drone_shot.webp',
    caption: 'Aerial view of Optimal Delux irrigated agricultural estate',
    category: 'Operations',
  },
  {
    id: 'ed-2',
    thumb: '/images/modern_lab.webp',
    full: '/images/modern_lab.webp',
    caption: 'Optimal Delux agronomists inside our soil & crop laboratory',
    category: 'Operations',
  },
  {
    id: 'ed-3',
    thumb: '/images/farmers_community.webp',
    full: '/images/farmers_community.webp',
    caption: 'Optimal Delux mechanized planter training with local farmers',
    category: 'Operations',
  },
  {
    id: 'ed-4',
    thumb: '/images/female_agronomist.webp',
    full: '/images/female_agronomist.webp',
    caption: 'Optimal Delux greenhouse precision monitoring & analytics',
    category: 'Operations',
  },
]

const DRIVE_FILENAMES = [
  '1_20251101_090643_0000.webp',
  '1_20251107_183513_0000.webp',
  '1_20251107_212222_0000.webp',
  '2_20251101_090643_0001.webp',
  '2_20251107_182248_0001.webp',
  '2_20251107_183513_0001.webp',
  '2_20251107_212223_0001.webp',
  '3_20251101_090643_0002.webp',
  '3_20251107_182248_0002.webp',
  '3_20251107_183513_0002.webp',
  '3_20251107_190637_0002.webp',
  '3_20251107_212223_0002.webp',
  '4_20251101_090643_0003.webp',
  '4_20251107_182248_0003.webp',
  '4_20251107_183513_0003.webp',
  '4_20251107_190637_0003.webp',
  '4_20251107_212223_0003.webp',
  '5_20251107_182248_0004.webp',
  '5_20251107_183513_0004.webp',
  '5_20251107_190637_0004.webp',
  '5_20251107_212223_0004.webp',
  '6_20251101_090644_0005.webp',
  '6_20251107_182248_0005.webp',
  '6_20251107_183513_0005.webp',
  '6_20251107_190637_0005.webp',
  '6_20251107_212223_0005.webp',
  '7_20251107_182249_0006.webp',
  '7_20251107_183514_0006.webp',
  '7_20251107_190637_0006.webp',
  '7_20251107_212223_0006.webp',
  '8_20251101_090644_0007.webp',
  '8_20251107_183514_0007.webp',
  '8_20251107_190638_0007.webp',
  '8_20251107_212223_0007.webp',
  '_storage_emulated_0_Pictures_Canva_12_20251107_190638_0011.webp',
  '_storage_emulated_0_Pictures_Canva_13_20251107_190639_0012.webp',
  '_storage_emulated_0_Pictures_Canva_14_20251107_190639_0013.webp',
  '_storage_emulated_0_Pictures_Canva_7_20251101_090644_0006.webp',
]

const ALL_MEDIA: MediaItem[] = [
  ...EDITORIAL_HIGHLIGHTS,
  ...DRIVE_FILENAMES.map((name, idx) => ({
    id: `field-${idx + 1}`,
    thumb: `/images/drive_images/thumbs/${name}`,
    full: `/images/drive_images/${name}`,
    caption: `Optimal Delux Field & Stakeholder Program — Moment ${idx + 1}`,
    category: 'Field & Community' as const,
  })),
]

function MediaPage() {
  const [filter, setFilter] = useState<'All' | 'Operations' | 'Field & Community'>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filteredItems =
    filter === 'All'
      ? ALL_MEDIA
      : ALL_MEDIA.filter((item) => item.category === filter)

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filteredItems.length])

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null

  return (
    <main className="bg-surface min-h-screen py-14 md:py-20">
      <div className="max-w-max-width mx-auto px-4 sm:px-gutter">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary bg-primary-fixed px-3.5 py-1.5 rounded-full mb-4">
            {BRAND.shortName} Visual Archive
          </span>
          <h1 className="font-bold text-3xl sm:text-5xl text-on-surface mb-4">
            Media Gallery
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto">
            Explore {BRAND.name} in the field—from Abuja laboratory research and
            precision irrigation to community outreach and stakeholder forums.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {(['All', 'Operations', 'Field & Community'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setFilter(tab)
                setSelectedIndex(null)
              }}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                filter === tab
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Fast Thumbnail Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative aspect-square overflow-hidden rounded-xl bg-surface-container group cursor-pointer border border-outline-variant hover:border-primary transition-all duration-300 shadow-sm hover:shadow-lg text-left"
            >
              <img
                src={item.thumb}
                alt={item.caption}
                loading={idx < 8 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-white text-xs font-semibold line-clamp-2">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-inverse-surface rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            >
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
                <img
                  src={selectedItem.full}
                  alt={selectedItem.caption}
                  className="max-h-[75vh] w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + filteredItems.length) %
                          filteredItems.length,
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % filteredItems.length,
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <span className="material-symbols-outlined">
                    chevron_right
                  </span>
                </button>
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-4 text-white text-sm">
                <p className="font-medium">{selectedItem.caption}</p>
                <span className="text-xs text-white/70 shrink-0">
                  {(selectedIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
