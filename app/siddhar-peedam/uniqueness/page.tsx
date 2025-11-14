'use client'

import { motion } from 'framer-motion'
import { Sparkles, Zap, Globe, Award } from 'lucide-react'
import Link from 'next/link'

export default function SiddharUniqueness() {
  const features = [
    { icon: Sparkles, title: 'Divine Energy', desc: 'Unparalleled spiritual power and grace' },
    { icon: Zap, title: 'Miracles', desc: 'Countless divine interventions witnessed' },
    { icon: Globe, title: 'Global Reach', desc: 'Serving millions across continents' },
    { icon: Award, title: 'Spiritual Excellence', desc: 'Recognized for spiritual achievements' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-purple-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Uniqueness of Siddhar Peedam
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900 hover:shadow-xl transition-shadow"
              >
                <feature.icon className="text-red-900 mb-4" size={36} />
                <h3 className="text-xl font-bold text-red-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
