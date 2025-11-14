'use client'

import { motion } from 'framer-motion'
import { BookOpen, Users, Building2, Heart } from 'lucide-react'
import Link from 'next/link'

export default function SiddharSchema() {
  const departments = [
    { icon: Building2, name: 'Main Temple', desc: 'Central worship area with divine sanctum' },
    { icon: Users, name: 'Community Services', desc: 'Social welfare and health programs' },
    { icon: BookOpen, name: 'Educational Wing', desc: 'Spiritual and secular education' },
    { icon: Heart, name: 'Healing Center', desc: 'Spiritual healing and wellness' },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        </div>
      </div>

      <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Temple Organization & Schema
          </motion.h1>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-red-900"
              >
                <dept.icon className="text-red-900 mb-4" size={40} />
                <h3 className="text-2xl font-bold text-red-900 mb-3">{dept.name}</h3>
                <p className="text-gray-600">{dept.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
