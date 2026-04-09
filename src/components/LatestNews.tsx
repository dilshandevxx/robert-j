'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const news = [
  {
    category: 'Marketing',
    title: 'Curating a workplace that inspires all of us',
    date: 'February 3, 2021',
    image: '/images/news-1.png',
  },
  {
    category: 'Design',
    title: 'Designers who changed the web with Webflow',
    date: 'February 25, 2021',
    image: '/images/news-2.png',
  },
]

export const LatestNews = () => {
  return (
    <section className="px-6 md:px-12 py-32 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic"
          >
            Latest News
          </motion.h2>
          <button className="btn-outline">
            All Post
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {news.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video relative overflow-hidden bg-zinc-900 mb-8">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 border border-white/20 text-[10px] uppercase font-bold tracking-widest text-gray-400 group-hover:border-white transition-colors">
                  {item.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight group-hover:text-white/80 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                  {item.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
