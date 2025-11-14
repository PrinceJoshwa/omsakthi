'use client'

import { motion } from 'framer-motion'
import { Calendar, Sparkles, Music, Gift } from 'lucide-react'
import Link from 'next/link'

export default function AadiPooram() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-yellow-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Aadi Pooram Festival
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Celebrating the divine feminine energy - the most auspicious festival of the year
          </motion.p>
        </div>
      </section>

      {/* Festival Details */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/sacred-hindu-rituals-ceremony.jpg"
              alt="Aadi Pooram"
              className="w-full h-96 object-cover rounded-lg shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h2 className="text-3xl font-bold text-red-900 mb-4">Significance</h2>
              <p className="text-gray-600 leading-relaxed">
                Aadi Pooram is dedicated to celebrating the divine feminine energy. It marks the manifestation of Adhiparasakthi and is observed with great fervor and devotion. The festival symbolizes the triumph of divine power and cosmic consciousness.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: 'Tamil Month', value: 'Aadi' },
                { icon: Sparkles, label: 'Date', value: 'Full Moon' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-red-50 p-4 rounded-lg"
                >
                  <item.icon className="text-red-900 mb-2" size={24} />
                  <p className="text-xs text-gray-600">{item.label}</p>
                  <p className="font-bold text-red-900">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Celebrations */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Festival Celebrations
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Music, title: 'Spiritual Procession', desc: 'Grand procession with devotional music and decorations' },
              { icon: Gift, title: 'Special Poojas', desc: 'Sacred rituals performed throughout the day' },
              { icon: Sparkles, title: 'Anointing Ceremony', desc: 'Divine abhisegam with flowers and sandalwood paste' },
              { icon: Calendar, title: 'Community Gathering', desc: 'Thousands of devotees gather for blessings' },
            ].map((celebration, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900"
              >
                <celebration.icon className="text-red-900 mb-4" size={32} />
                <h3 className="text-xl font-bold text-red-900 mb-3">{celebration.title}</h3>
                <p className="text-gray-600">{celebration.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
