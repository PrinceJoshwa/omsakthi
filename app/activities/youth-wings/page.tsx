'use client'

import { motion } from 'framer-motion'
import { Users, Zap, Award, Target } from 'lucide-react'
import Link from 'next/link'

export default function YouthWings() {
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
            Youth Wings
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Empowering the youth for spiritual and social development
          </motion.p>
        </div>
      </section>

      {/* Youth Programs */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Our Programs
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Target, title: 'Leadership Training', desc: 'Develop leadership skills and character' },
              { icon: Zap, title: 'Spiritual Guidance', desc: 'Connect with divine consciousness' },
              { icon: Users, title: 'Community Service', desc: 'Serve society with dedication' },
              { icon: Award, title: 'Youth Conferences', desc: 'Meet with spiritual mentors' },
            ].map((program, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-red-900 hover:shadow-xl transition-shadow"
              >
                <program.icon className="text-red-900 mb-4" size={32} />
                <h3 className="text-lg font-bold text-red-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 text-sm">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
