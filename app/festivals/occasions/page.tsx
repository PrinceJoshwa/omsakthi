'use client'

import { motion } from 'framer-motion'
import { Calendar, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function FestiveOccasions() {
  const occasions = [
    { name: 'Aadi Pooram', month: 'July-August', celebration: 'Divine feminine energy celebration' },
    { name: 'Navratri', month: 'September-October', celebration: 'Nine nights of divine worship' },
    { name: 'Pongal', month: 'January', celebration: 'Harvest festival with special poojas' },
    { name: 'Diwali', month: 'October-November', celebration: 'Festival of lights and prosperity' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-yellow-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Festive Occasions
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {occasions.map((occasion, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-r from-red-50 to-yellow-50 p-8 rounded-lg shadow-lg border-l-4 border-red-900"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Calendar className="text-red-900" size={32} />
                  <h3 className="text-2xl font-bold text-red-900">{occasion.name}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Month:</strong> {occasion.month}
                </p>
                <p className="text-gray-600">{occasion.celebration}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
