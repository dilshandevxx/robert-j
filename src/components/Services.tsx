'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const services = [
  {
    title: 'Product Design',
    items: ['User Experience', 'Mobile App', 'Web App', 'Animation', 'QA', 'Support'],
  },
  {
    title: 'Marketing Design',
    items: ['Single-Page Design', 'Responsive Design', 'Retina Ready', 'Coming Soon Page', 'CMS Connection', 'Support'],
  },
]

export const Services = () => {
  return (
    <section className="px-6 md:px-12 py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
        {/* Left column: Header */}
        <div className="md:col-span-4">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-500"
          >
            What We Do
          </motion.h2>
        </div>

        {/* Right columns: Lists */}
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, idx) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="space-y-8"
            >
              <h3 className="text-lg font-bold uppercase tracking-wider border-b border-white/10 pb-4">
                {service.title}
              </h3>
              <ul className="space-y-4">
                {service.items.map((item) => (
                  <li key={item} className="text-gray-400 font-medium hover:text-white transition-colors cursor-default">
                    {item}
                  </li>
                ))}
              </ul>
              {idx === 0 && (
                <button className="btn-primary mt-8">
                  Say Hello
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
