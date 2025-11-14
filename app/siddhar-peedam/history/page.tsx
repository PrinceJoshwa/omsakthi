'use client'

import { motion } from 'framer-motion'
import { Clock, Book, Users, Crown } from 'lucide-react'
import Link from 'next/link'

export default function SiddharHistory() {
  const timeline = [
    { year: '1986', event: 'Foundation of Siddhar Peedam', desc: 'Sacred temple established by divine grace' },
    { year: '1990', event: 'First Aadi Pooram', desc: 'Grand celebration drawing thousands of devotees' },
    { year: '2000', event: 'Global Expansion', desc: 'Spiritual centers established worldwide' },
    { year: '2020', event: 'Digital Transformation', desc: 'Online programs reaching millions globally' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
          </nav>
        </div>
      </div>

      <section className="bg-gradient-to-b from-amber-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Historical Journey
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex gap-8 items-center"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-red-900 text-white rounded-full flex items-center justify-center">
                  <Clock size={40} />
                </div>
                <div className="flex-1 bg-yellow-50 p-6 rounded-lg border-l-4 border-red-900">
                  <p className="text-2xl font-bold text-red-900">{item.year}</p>
                  <h3 className="text-xl font-bold text-red-900 mt-2">{item.event}</h3>
                  <p className="text-gray-600 mt-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
