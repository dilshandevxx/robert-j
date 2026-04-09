'use client'

import React from 'react'
import { motion } from 'framer-motion'

const clients = [
  'Rise', 'Clues', 'MOVE', 'Snowflake', 'PinPoint', 'Leafe'
]

export const Clients = () => {
  return (
    <section className="px-6 md:px-12 py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500 mb-16"
        >
          We are blessed to work with leading brands.
        </motion.p>
        
        <div className="w-full grid grid-cols-2 md:grid-cols-6 gap-12 items-center justify-items-center opacity-60">
          {clients.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-2xl font-black uppercase tracking-tighter italic hover:opacity-100 transition-opacity cursor-default"
            >
              {client}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
