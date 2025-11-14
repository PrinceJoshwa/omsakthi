'use client'

import { motion } from 'framer-motion'
import { BookOpen, Star } from 'lucide-react'
import Link from 'next/link'

export default function Books() {
  const books = [
    { title: 'Divine Wisdom', author: 'Spiritual Scholars', rating: 4.8 },
    { title: 'Path to Enlightenment', author: 'Amma Followers', rating: 4.9 },
    { title: 'Spiritual Awakening', author: 'Yoga Masters', rating: 4.7 },
    { title: 'Vedic Insights', author: 'Ancient Texts', rating: 4.8 },
    { title: 'Inner Peace', author: 'Meditation Experts', rating: 4.9 },
    { title: 'Divine Grace', author: 'Devotees', rating: 4.7 },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-indigo-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Spiritual Books
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {books.map((book, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-red-900 hover:shadow-xl transition-shadow"
              >
                <BookOpen className="text-red-900 mb-4" size={32} />
                <h3 className="text-lg font-bold text-red-900 mb-2">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{book.author}</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">{book.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
