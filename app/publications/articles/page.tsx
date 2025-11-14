'use client'

import { motion } from 'framer-motion'
import { BookOpen, Calendar, User } from 'lucide-react'
import Link from 'next/link'

export default function Articles() {
  const articles = [
    { title: 'The Path to Spiritual Enlightenment', author: 'Spiritual Scholars', date: 'Nov 2025', category: 'Spirituality' },
    { title: 'Understanding Divine Consciousness', author: 'Amma Followers', date: 'Oct 2025', category: 'Philosophy' },
    { title: 'Meditation and Inner Peace', author: 'Yoga Experts', date: 'Sep 2025', category: 'Practice' },
    { title: 'Vedic Wisdom for Modern Life', author: 'Ancient Scholars', date: 'Aug 2025', category: 'Wisdom' },
    { title: 'The Power of Devotion', author: 'Spiritual Masters', date: 'Jul 2025', category: 'Devotion' },
    { title: 'Living with Purpose', author: 'Life Coaches', date: 'Jun 2025', category: 'Lifestyle' },
  ]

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
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Spiritual Articles
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Explore profound insights on spirituality and life wisdom
          </motion.p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx % 2) * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="bg-yellow-100 text-red-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </span>
                  <BookOpen className="text-red-900" size={24} />
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-4">{article.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    {article.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {article.date}
                  </div>
                </div>
                <button className="mt-6 text-red-900 font-semibold hover:text-red-800 transition-colors">
                  Read Article →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
