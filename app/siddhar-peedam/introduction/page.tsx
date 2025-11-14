'use client'

import { motion } from 'framer-motion'
import { Castle, Lightbulb, Users, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function SiddharPeedam() {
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
      <section className="bg-gradient-to-b from-purple-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Siddhar Peedam - Sacred Abode
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            A spiritual powerhouse dedicated to divine enlightenment and human transformation
          </motion.p>
        </div>
      </section>

      {/* About Siddhar */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/hindu-temple-architecture-spiritual.jpg"
              alt="Siddhar Peedam"
              className="w-full h-96 object-cover rounded-lg shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl font-bold text-red-900 mb-4">The Divine Temple</h2>
              <p className="text-gray-600 leading-relaxed">
                Established as a beacon of spiritual enlightenment, Adhiparasakthi Siddhar Peedam stands as one of the most significant spiritual centers in South India. Located in the sacred town of Melmaruvathur, this temple complex serves as a sanctuary for spiritual seekers and divine aspirants.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Castle, label: 'Founded' },
                { icon: Lightbulb, label: 'Mission' },
                { icon: Users, label: 'Devotees' },
                { icon: MapPin, label: 'Location' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-yellow-50 p-4 rounded-lg flex items-center gap-3"
                >
                  <item.icon className="text-red-900 flex-shrink-0" size={24} />
                  <span className="font-semibold text-red-900">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Sacred Features
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Divine Energy', desc: 'A center of immense spiritual power and divine grace' },
              { title: 'Healing Waters', desc: 'Sacred waters with miraculous healing properties' },
              { title: 'Spiritual Practices', desc: 'Comprehensive spiritual programs and training' },
              { title: 'Service', desc: 'Dedicated to serving humanity and spreading light' },
              { title: 'Community', desc: 'A welcoming community of spiritual seekers' },
              { title: 'Transformation', desc: 'Facilitating personal and spiritual transformation' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-red-900"
              >
                <h3 className="text-xl font-bold text-red-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-red-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">Visit the Sacred Temple</h2>
            <p className="mb-8 max-w-2xl mx-auto text-yellow-100">Experience the divine grace and spiritual energy at Siddhar Peedam</p>
            <Link href="/visit" className="bg-yellow-400 text-red-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors inline-block">
              Plan Your Visit
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
