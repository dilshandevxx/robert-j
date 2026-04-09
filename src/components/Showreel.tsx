'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Play } from 'lucide-react'

export const Showreel = () => {
  return (
    <section className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden group cursor-pointer">
      <Image
        src="/images/showreel-bg.png"
        alt="Showreel Background"
        fill
        className="object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

      {/* Play Button */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="relative w-40 h-40 flex items-center justify-center bg-white rounded-full transition-transform duration-500 group-hover:scale-110">
          <svg viewBox="0 0 100 100" className="absolute w-full h-full animate-spin-slow">
            <path
              id="showreelPath"
              d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              fill="none"
            />
            <text className="text-[9px] font-black uppercase tracking-[0.2em] fill-black">
              <textPath xlinkHref="#showreelPath">
                Play Showreel • Play Showreel • Play Showreel • 
              </textPath>
            </text>
          </svg>
          <Play className="w-8 h-8 text-black fill-current" />
        </div>
      </motion.div>
    </section>
  )
}
