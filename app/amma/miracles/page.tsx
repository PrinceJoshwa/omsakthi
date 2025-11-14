'use client'

import { motion } from 'framer-motion'
import { Star, Zap, Shield, Eye } from 'lucide-react'
import Link from 'next/link'

export default function AmmaMiracles() {
  const miracles = [
    { icon: Shield, title: 'Healing Miracles', desc: 'Countless divine healings and medical recoveries', count: '10000+' },
    { icon: Eye, title: 'Spiritual Visions', desc: 'Divine appearances and spiritual blessings', count: '5000+' },
    { icon: Zap, title: 'Life Transformations', desc: 'Lives transformed through divine intervention', count: '50000+' },
    { icon: Star, title: 'Answered Prayers', desc: 'Devotees blessed with answered divine prayers', count: '100000+' },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
            <Link href="/amma/miracles" className="text-red-900 hover:text-red-800 font-medium underline">Miracles</Link>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Divine Miracles & Blessings
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Testimonies of divine grace and miraculous interventions
          </motion.p>
        </div>
      </section>

      {/* Miracles Stats */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {miracles.map((miracle, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-red-900 to-red-800 text-white p-8 rounded-lg shadow-lg text-center"
              >
                <miracle.icon className="mx-auto mb-4" size={40} />
                <p className="text-3xl font-bold mb-2">{miracle.count}</p>
                <h3 className="text-lg font-semibold mb-2">{miracle.title}</h3>
                <p className="text-sm text-yellow-100">{miracle.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Miracle Stories */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Testimonies of Divine Grace
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Healing from Incurable Illness', author: 'Rajesh K.', story: 'After 10 years of suffering, I received Amma\'s darshan and within weeks, my condition improved miraculously. Today I am completely healed.' },
              { title: 'Child Birth Blessing', author: 'Priya & Anand', story: 'After years of waiting, Amma blessed us with a healthy child. The doctors called it impossible, but divine grace made it possible.' },
              { title: 'Career Transformation', author: 'Akshaya', story: 'Lost in life\'s struggles, Amma\'s guidance led me to success. Today I am running a successful business and helping others.' },
              { title: 'Spiritual Awakening', author: 'Suresh', story: 'Amma\'s divine presence awakened my spiritual consciousness. I found inner peace and purpose in life through her teachings.' },
            ].map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900"
              >
                <h3 className="text-xl font-bold text-red-900 mb-4">{story.title}</h3>
                <p className="text-gray-600 mb-6 italic">"{story.story}"</p>
                <p className="font-semibold text-yellow-700">- {story.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
