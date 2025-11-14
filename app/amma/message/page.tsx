'use client'

import { motion } from 'framer-motion'
import { Mail, Heart, Radio } from 'lucide-react'
import Link from 'next/link'

export default function AmmaMessage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
            <Link href="/amma/message" className="text-red-900 hover:text-red-800 font-medium underline">Amma Message</Link>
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
            Messages from Amma
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Divine guidance for spiritual seekers
          </motion.p>
        </div>
      </section>

      {/* Featured Message */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-red-900 to-red-800 text-white p-12 rounded-lg shadow-xl"
          >
            <Heart className="text-yellow-300 mb-6" size={40} />
            <h2 className="text-3xl font-bold mb-6 leading-relaxed">
              "Beloved Children, in this world of constant change, seek the eternal truth within your own hearts. Divine consciousness resides in every being. Through love, compassion, and selfless service, you shall discover your true purpose."
            </h2>
            <p className="text-yellow-200 text-lg font-semibold">- Sri Adhiparasakthi Amma</p>
          </motion.div>
        </div>
      </section>

      {/* Recent Messages */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Recent Spiritual Messages
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { date: 'November 14, 2025', title: 'Path to Inner Peace', icon: Mail },
              { date: 'November 10, 2025', title: 'Overcoming Life\'s Challenges', icon: Radio },
              { date: 'November 5, 2025', title: 'The Power of Devotion', icon: Heart },
              { date: 'October 28, 2025', title: 'Unity in Diversity', icon: Mail },
            ].map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <message.icon className="text-red-900 flex-shrink-0 mt-1" size={24} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-2">{message.date}</p>
                    <h3 className="text-xl font-bold text-red-900">{message.title}</h3>
                    <p className="text-gray-600 mt-3 text-sm">Click to read the full message from Amma...</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="py-16 px-6 bg-red-900 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Receive Daily Messages</h2>
            <p className="mb-8 text-yellow-100">Subscribe to receive Amma's divine messages directly in your inbox</p>
            <div className="flex gap-3">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-lg text-red-900 focus:outline-none" />
              <button className="bg-yellow-400 text-red-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
