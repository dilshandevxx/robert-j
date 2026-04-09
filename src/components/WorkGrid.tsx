'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const projects = [
  {
    id: 1,
    title: 'Art Direction, Design',
    image: '/images/work-1.png',
  },
  {
    id: 2,
    title: 'Logo, User Interface',
    image: '/images/work-2.png',
  },
  {
    id: 3,
    title: 'Logo, User Interface',
    image: '/images/work-3.png',
  },
]

const RotatingButton = () => (
  <motion.div 
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0, opacity: 0 }}
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
  >
    <div className="relative w-32 h-32 flex items-center justify-center bg-white rounded-full">
      <svg viewBox="0 0 100 100" className="absolute w-full h-full animate-spin-slow">
        <path
          id="circlePath"
          d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          fill="none"
        />
        <text className="text-[10px] font-bold uppercase tracking-widest fill-black">
          <textPath xlinkHref="#circlePath">
            View Project • View Project • View Project • 
          </textPath>
        </text>
      </svg>
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
  </motion.div>
)

export const WorkGrid = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="px-6 md:px-12 py-32 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic mb-24 text-center"
        >
          Our Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative cursor-pointer"
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-zinc-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                />
                
                <AnimatePresence>
                  {hoveredId === project.id && <RotatingButton />}
                </AnimatePresence>
              </div>
              
              <div className="mt-6">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                  {project.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="btn-outline">
            All Work
          </button>
        </div>
      </div>
    </section>
  )
}
