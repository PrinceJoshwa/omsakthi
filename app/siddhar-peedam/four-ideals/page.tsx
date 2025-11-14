'use client'

import { motion } from 'framer-motion'
import { Heart, Brain, Lightbulb, Users } from 'lucide-react'
import Link from 'next/link'

export default function FourIdeals() {
  const ideals = [
    { icon: Heart, ideal: 'Compassion', desc: 'Love and kindness towards all beings' },
    { icon: Brain, ideal: 'Wisdom', desc: 'Pursuit of spiritual knowledge and truth' },
    { icon: Lightbulb, ideal: 'Enlightenment', desc: 'Self-realization and liberation' },
    { icon: Users, ideal: 'Service', desc: 'Selfless dedication to humanity' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-green-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Four Ideals of Siddhar Peedam
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {ideals.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-red-900 to-red-800 text-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <item.icon className="mx-auto mb-4" size={40} />
                <h3 className="text-2xl font-bold mb-3">{item.ideal}</h3>
                <p className="text-yellow-100">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
