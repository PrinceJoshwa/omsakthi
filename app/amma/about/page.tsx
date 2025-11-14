'use client'

import { motion } from 'framer-motion'
import { Heart, Sparkles, Users, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function AmmaAbout() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-yellow-400 px-6 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-red-900 hover:text-red-800 font-medium">Home</Link>
            <Link href="/amma/about" className="text-red-900 hover:text-red-800 font-medium underline">About Amma</Link>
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
            About Sri Adhiparasakthi Amma
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            A beacon of divine grace and spiritual wisdom guiding millions towards enlightenment
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/hindu-temple-om-sakthi-amma-spiritual-mandala.jpg"
              alt="Sri Adhiparasakthi Amma"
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
              <h2 className="text-3xl font-bold text-red-900 mb-4">Divine Grace & Spiritual Wisdom</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Sri Adhiparasakthi Amma is a revered spiritual master whose divine presence has touched the lives of millions across the globe. Her teachings blend the ancient wisdom of the Vedas with contemporary spiritual practice, making spiritual enlightenment accessible to all.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Heart, title: 'Compassion', desc: 'Boundless love for all beings' },
                { icon: Sparkles, title: 'Divine Energy', desc: 'Radiates spiritual transformation' },
                { icon: Users, title: 'Global Impact', desc: 'Millions blessed worldwide' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex gap-4 p-4 bg-yellow-50 rounded-lg border-l-4 border-red-900"
                >
                  <item.icon className="text-red-900 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-red-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Life & Work */}
      <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-red-900 text-center mb-12"
          >
            Life & Spiritual Work
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Early Life', desc: 'Born with divine consciousness and spiritual inclination from childhood', items: ['Spiritual awakening', 'Divine connection', 'Early miracles'] },
              { title: 'Spiritual Mission', desc: 'Dedicated to spreading divine knowledge and spiritual enlightenment', items: ['Teachings', 'Healing', 'Guidance'] },
              { title: 'Global Impact', desc: 'Established spiritual centers and helped millions worldwide', items: ['Global following', 'Spiritual centers', 'Transformations'] },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-red-900"
              >
                <h3 className="text-2xl font-bold text-red-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-6">{item.desc}</p>
                <ul className="space-y-2">
                  {item.items.map((sub, sidx) => (
                    <li key={sidx} className="text-gray-600 flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-900 rounded-full"></span>
                      {sub}
                    </li>
                  ))}
                </ul>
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
            <h2 className="text-3xl font-bold mb-6">Seek Amma's Blessings</h2>
            <p className="mb-8 max-w-2xl mx-auto">Experience divine grace and spiritual transformation through Amma's teachings</p>
            <button className="bg-yellow-400 text-red-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
