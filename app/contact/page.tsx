'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Contact() {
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
      <section className="bg-gradient-to-b from-yellow-50 to-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-red-900 text-center mb-6"
          >
            Get In Touch
          </motion.h1>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: MapPin, title: 'Address', value: 'Melmaruvathur-603 319' },
            { icon: Phone, title: 'Phone', value: '+91 44 27529199' },
            { icon: Mail, title: 'Email', value: 'info@adhiparasakthi.org' },
            { icon: Clock, title: 'Hours', value: 'Open Daily' },
          ].map((info, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-yellow-50 p-8 rounded-lg shadow-lg text-center border-t-4 border-red-900"
            >
              <info.icon className="text-red-900 mx-auto mb-4" size={32} />
              <h3 className="font-bold text-red-900 mb-2">{info.title}</h3>
              <p className="text-gray-600">{info.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-2xl mx-auto">
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <div className="mb-6">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900" />
            </div>
            <div className="mb-6">
              <input type="email" placeholder="Your Email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900" />
            </div>
            <div className="mb-6">
              <textarea placeholder="Your Message" rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900" />
            </div>
            <button className="w-full bg-red-900 text-white py-3 rounded-lg font-bold hover:bg-red-800 transition-colors">
              Send Message
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  )
}
