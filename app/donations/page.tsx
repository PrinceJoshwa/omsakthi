'use client'

import { motion } from 'framer-motion'
import { Heart, Gift, Users, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Donations() {
  const causes = [
    { icon: Heart, title: 'Daily Abhisegam', desc: 'Support daily temple rituals', amount: '₹500' },
    { icon: Gift, title: 'Golden Chariot', desc: 'Sacred procession chariot', amount: '₹50,000' },
    { icon: Users, title: 'Women Welfare', desc: 'Women empowerment programs', amount: '₹10,000' },
    { icon: Zap, title: 'Annadhanam', desc: 'Free meal for devotees', amount: '₹1,000' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
          </nav>
        </div>
      </div>

      <section className="bg-gradient-to-b from-red-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Support Our Mission
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg"
          >
            Your donations help us serve humanity and spread divine grace
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {causes.map((cause, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900 hover:shadow-xl transition-shadow"
              >
                <cause.icon className="text-red-900 mb-4" size={36} />
                <h3 className="text-xl font-bold text-red-900 mb-2">{cause.title}</h3>
                <p className="text-gray-600 mb-4">{cause.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-red-900">{cause.amount}</span>
                  <button className="bg-red-900 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition-colors">
                    Donate
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-yellow-50 p-8 rounded-lg shadow-lg text-center border-t-4 border-red-900"
          >
            <p className="text-lg text-gray-700 mb-4">
              All donations are eligible for 80G Tax Exemption
            </p>
            <p className="text-sm text-gray-600">
              Your contribution makes a difference in the lives of thousands
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
