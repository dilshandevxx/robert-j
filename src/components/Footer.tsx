'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="px-6 md:px-12 py-32 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Let's Work CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl md:text-[12rem] font-black uppercase tracking-tighter italic leading-none"
          >
            Let&apos;s Work
          </motion.h2>
          
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="relative w-48 h-48 flex items-center justify-center cursor-pointer group"
          >
            <div className="absolute inset-0 border border-white/20 rounded-full group-hover:border-white transition-colors animate-spin-slow" />
            <svg viewBox="0 0 100 100" className="absolute w-full h-full animate-spin-slow">
              <path
                id="footerPath"
                d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                fill="none"
              />
              <text className="text-[9px] font-black uppercase tracking-[0.2em] fill-white">
                <textPath xlinkHref="#footerPath">
                  Get In Touch • Get In Touch • Get In Touch • 
                </textPath>
              </text>
            </svg>
            <ArrowRight className="w-8 h-8 text-white" />
          </motion.div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-24 border-t border-white/10">
          <div className="md:col-span-3 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Sitemap</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Work', 'Pricing', 'Style Guide', 'Image Licensing'].map((item) => (
                <li key={item} className="text-sm font-medium hover:text-white transition-colors cursor-pointer text-gray-400">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Contact</h4>
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed font-medium">
              <p>741 New South Head Rd,<br />Triple Bay SWFW 3148, New York</p>
              <p>P: 3740 213 301</p>
              <p>E: contact@fitus.com</p>
            </div>
          </div>

          <div className="md:col-span-6 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Subscribe to our newsletter</h4>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-white transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2">
                <ArrowRight className="w-5 h-5 text-gray-500 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
            © This is a <span className="text-white">Deni Bozo</span> template powered by Webflow
          </p>
        </div>
      </div>
    </footer>
  )
}
