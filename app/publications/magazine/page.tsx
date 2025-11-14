'use client'

import { motion } from 'framer-motion'
import { BookMarked, Calendar, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Magazine() {
  const issues = [
    { title: 'Issue 47 - Spiritual Awakening', date: 'November 2025' },
    { title: 'Issue 46 - Divine Grace', date: 'October 2025' },
    { title: 'Issue 45 - Path to Peace', date: 'September 2025' },
    { title: 'Issue 44 - Meditation Insights', date: 'August 2025' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-pink-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Spiritual Magazine
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {issues.map((issue, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-red-900 to-red-800 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                <BookMarked className="mb-4" size={32} />
                <h3 className="text-xl font-bold mb-2">{issue.title}</h3>
                <div className="flex items-center gap-2 text-yellow-200">
                  <Calendar size={18} />
                  <span>{issue.date}</span>
                </div>
                <button className="mt-6 bg-yellow-400 text-red-900 px-4 py-2 rounded font-semibold hover:bg-yellow-300 transition-colors">
                  Read Issue
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
