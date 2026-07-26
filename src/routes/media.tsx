import { createFileRoute } from '@tanstack/react-router'
import React from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/media')({
  component: MediaPage,
})

const images = [
  "1_20251101_090643_0000.png",
  "1_20251107_183513_0000.png",
  "1_20251107_212222_0000.png",
  "2_20251101_090643_0001.png",
  "2_20251107_182248_0001.png",
  "2_20251107_183513_0001.png",
  "2_20251107_212223_0001.png",
  "3_20251101_090643_0002.png",
  "3_20251107_182248_0002.png",
  "3_20251107_183513_0002.png",
  "3_20251107_190637_0002.png",
  "3_20251107_212223_0002.png",
  "4_20251101_090643_0003.png",
  "4_20251107_182248_0003.png",
  "4_20251107_183513_0003.png",
  "4_20251107_190637_0003.png",
  "4_20251107_212223_0003.png",
  "5_20251107_182248_0004.png",
  "5_20251107_183513_0004.png",
  "5_20251107_190637_0004.png",
  "5_20251107_212223_0004.png",
  "6_20251101_090644_0005.png",
  "6_20251107_182248_0005.png",
  "6_20251107_183513_0005.png",
  "6_20251107_190637_0005.png",
  "6_20251107_212223_0005.png",
  "7_20251107_182249_0006.png",
  "7_20251107_183514_0006.png",
  "7_20251107_190637_0006.png",
  "7_20251107_212223_0006.png",
  "8_20251101_090644_0007.png",
  "8_20251107_183514_0007.png",
  "8_20251107_190638_0007.png",
  "8_20251107_212223_0007.png",
  "_storage_emulated_0_Pictures_Canva_12_20251107_190638_0011.png",
  "_storage_emulated_0_Pictures_Canva_13_20251107_190639_0012.png",
  "_storage_emulated_0_Pictures_Canva_14_20251107_190639_0013.png",
  "_storage_emulated_0_Pictures_Canva_7_20251101_090644_0006.png"
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
}

function MediaPage() {
  return (
    <main className="bg-surface min-h-screen pt-12 md:pt-24 pb-section-padding-desktop">
      <div className="max-w-max-width mx-auto px-gutter">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-4"
          >
            Media Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto"
          >
            Explore our visual journey through sustainable luxury agriculture. From precision farming techniques to our dedicated team.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {images.map((img, index) => (
            <motion.div 
              key={index} 
              variants={scaleUp} 
              className="relative aspect-square overflow-hidden rounded-xl bg-surface-container group cursor-pointer border border-outline-variant hover:border-primary transition-colors duration-300 shadow-sm hover:shadow-lg"
            >
              <img 
                src={`/images/drive_images/${img}`} 
                alt={`Media Item ${index + 1}`} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </main>
  )
}
