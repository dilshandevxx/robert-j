'use client'

import React from 'react'
import { motion } from 'framer-motion'

const awardStats = [
  {
    logo: 'W.',
    name: 'Awwwards',
    count: 14,
    items: [
      { label: 'Site of the Day', value: '03' },
      { label: 'Developer Award', value: '01' },
      { label: 'Honorable Mention', value: '07' },
      { label: 'Mobile Excellence', value: '03' },
    ]
  },
  {
    logo: 'S.',
    name: 'CSS Design Awards',
    count: 34,
    items: [
      { label: 'UX Design Award', value: '10' },
      { label: 'UI Design Award', value: '04' },
      { label: 'Innovation Design Award', value: '07' },
      { label: 'Website of the Day', value: '13' },
    ]
  },
  {
    logo: 'fwa',
    name: 'the FWA',
    count: 07,
    items: [
      { label: 'FWA of the Day', value: '07' },
    ]
  }
]

export const Awards = () => {
  return (
    <section className="px-6 md:px-12 py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-24">
        {/* Left column */}
        <div className="md:w-1/3">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500"
          >
            You get results, we get awards
          </motion.p>
        </div>

        {/* Awards Grid */}
        <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {awardStats.map((award, idx) => (
            <motion.div 
              key={award.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className={idx === 2 ? 'text-2xl font-black lowercase' : 'text-3xl font-black italic'}>
                  {award.logo}
                </span>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-gray-400">{award.name}</p>
                  <p className="text-xl font-black italic">{award.count}</p>
                </div>
              </div>
              
              <ul className="space-y-4">
                {award.items.map((item) => (
                  <li key={item.label} className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-400">{item.label}</span>
                    <span className="text-white/60">{item.value}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
