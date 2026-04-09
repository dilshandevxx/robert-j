'use client'

import React from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const Header = () => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-8 md:px-12"
    >
      <Link href="/" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-white rotate-45 flex items-center justify-center">
          <div className="-rotate-45 font-black text-black text-xs">F</div>
        </div>
        <span className="font-bold tracking-tighter text-2xl uppercase italic">Fitus</span>
      </Link>

      <div className="flex items-center space-x-8">
        <button className="relative group p-2">
          <ShoppingCart className="w-5 h-5 text-white group-hover:text-gray-400 transition-colors" />
          <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            0
          </span>
        </button>
        <button className="p-2 border border-white/20 hover:border-white transition-colors">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
    </motion.header>
  )
}
