'use client'

import { motion } from 'framer-motion'
import { MapPin, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function WorshippingCentres() {
  const centres = [
    { name: 'Main Temple', location: 'Melmaruvathur, TN', devotees: '10000+' },
    { name: 'Chennai Center', location: 'Nungambakkam, Chennai', devotees: '5000+' },
    { name: 'Bangalore Center', location: 'Koramangala, Bangalore', devotees: '3000+' },
    { name: 'USA Center', location: 'California, USA', devotees: '2000+' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-green-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Worshipping Centers
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {centres.map((centre, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-900"
              >
                <Sparkles className="text-red-900 mb-4" size={32} />
                <h3 className="text-2xl font-bold text-red-900 mb-4">{centre.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={20} />
                    {centre.location}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users size={20} />
                    {centre.devotees} devotees
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
