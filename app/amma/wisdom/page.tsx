'use client'

import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Brain } from 'lucide-react'
import Link from 'next/link'

export default function AmmaDivineWisdom() {
  const wisdomCategories = [
    { title: 'Spiritual Teachings', items: ['Path to Enlightenment', 'Understanding Karma', 'Divine Connection', 'Inner Peace'] },
    { title: 'Life Philosophy', items: ['Living with Purpose', 'Compassion & Kindness', 'Overcoming Challenges', 'True Happiness'] },
    { title: 'Vedic Knowledge', items: ['Ancient Wisdom', 'Mantra Chanting', 'Spiritual Practices', 'Meditation Techniques'] },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
            <Link href="/amma/wisdom" className="text-red-900 hover:text-red-800 font-medium underline">Divine Wisdom</Link>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Divine Wisdom of Amma
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Timeless spiritual knowledge for liberation and enlightenment
          </motion.p>
        </div>
      </section>

      {/* Wisdom Categories */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {wisdomCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-red-900"
              >
                <BookOpen className="text-red-900 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-red-900 mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, sidx) => (
                    <li key={sidx} className="flex items-center gap-3 text-gray-600">
                      <Lightbulb className="text-yellow-500 flex-shrink-0" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Teachings */}
      <section className="py-16 px-6 bg-gradient-to-b from-red-900 to-red-800 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-center mb-12"
          >
            Core Teachings
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Divine Love', desc: 'Love is the universal force that connects all beings. Through divine love, we find purpose and meaning.' },
              { title: 'Self Realization', desc: 'Understanding the true self beyond physical form leads to liberation and eternal peace.' },
              { title: 'Service to Humanity', desc: 'Serving others is serving the divine. Compassion and selfless service lead to spiritual growth.' },
              { title: 'Inner Transformation', desc: 'True change comes from within. Meditation and spiritual practice transform consciousness.' },
            ].map((teaching, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-lg border border-yellow-300/20"
              >
                <Brain className="text-yellow-300 mb-4" size={28} />
                <h3 className="text-xl font-bold mb-3">{teaching.title}</h3>
                <p className="text-yellow-50">{teaching.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
