'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export const Hero = () => {
  const containerVars = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  }

  const itemVars = {
    initial: { y: 100, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.33, 1, 0.68, 1],
      },
    },
  } as const

  const socialLinks = ['Facebook', 'Twitter', 'Instagram', 'LinkedIn']

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 overflow-hidden">
      {/* Social Links Sidebar */}
      <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col space-y-6 z-10 hidden md:flex">
        {socialLinks.map((link, i) => (
          <motion.a
            key={link}
            href="#"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 + i * 0.1 }}
            className="text-[10px] uppercase font-bold tracking-[0.2em] transform -rotate-90 origin-left hover:text-white/60 transition-colors whitespace-nowrap"
          >
            {link}
          </motion.a>
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12">
        <motion.div
          variants={containerVars}
          initial="initial"
          animate="animate"
          className="md:col-span-8 flex flex-col"
        >
          <div className="overflow-hidden">
            <motion.h1 variants={itemVars} className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-tighter uppercase italic">
              Create.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1 variants={itemVars} className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-tighter uppercase italic">
              Launch.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1 variants={itemVars} className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-tighter uppercase italic">
              Evaluate.
            </motion.h1>
          </div>
        </motion.div>

        <div className="md:col-span-4 flex flex-col justify-end pb-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="space-y-8"
          >
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xs">
              Think of the world&apos;s most iconic and successful brands. They are easily recognizable, findable, and impactful. That&apos;s not by accident - visibility and trust are the superpowers of exceptional design.
            </p>
            <button className="btn-primary flex items-center group">
              View one Webflow
              <ArrowUpRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
