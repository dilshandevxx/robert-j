'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Image from 'next/image'

const testimonials = [
  {
    quote: "The public is more familiar with bad design than good design.",
    author: "Caitlin Ward",
    role: "Fitus Designer",
    avatar: "https://i.pravatar.cc/150?u=caitlin",
  },
  {
    quote: "It is, in effect, conditioned to prefer bad design, because that is what it lives with.",
    author: "John Doe",
    role: "Fitus Designer",
    avatar: "https://i.pravatar.cc/150?u=john",
  },
  {
    quote: "A designer knows he has achieved perfection not when there is nothing left to add.",
    author: "Matthew Dary",
    role: "Fitus Designer",
    avatar: "https://i.pravatar.cc/150?u=matthew",
  },
  {
    quote: "The public is more familiar with bad design than good design.",
    author: "Paige Brennan",
    role: "Fitus Designer",
    avatar: "https://i.pravatar.cc/150?u=paige",
  },
]

export const Testimonials = () => {
  return (
    <section className="px-6 md:px-12 py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500"
          >
            What they think
          </motion.p>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors space-y-6"
            >
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 italic leading-relaxed text-sm md:text-base">
                &quot;{t.quote}&quot;
              </p>

              <div className="flex items-center space-x-4 pt-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image src={t.avatar} alt={t.author} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider">{t.author}</h4>
                  <p className="text-[10px] text-gray-500 uppercase">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
