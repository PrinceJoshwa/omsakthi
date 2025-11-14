'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Phone, MapPin, Heart, Sparkles } from 'lucide-react'
import Link from 'next/link'

// ============ HEADER ============
function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const menuItems = [
    { label: 'Home', href: '/' },
    {
      label: 'Amma',
      href: '#',
      submenu: [
        { label: 'About Amma', href: '/amma/about' },
        { label: 'Miracles', href: '/amma/miracles' },
        { label: "Amma's Divine Wisdom", href: '/amma/wisdom' },
        { label: 'Amma Message', href: '/amma/message' },
      ],
    },
    {
      label: 'Siddhar Peedam',
      href: '#',
      submenu: [
        { label: 'Introduction', href: '/siddhar-peedam/introduction' },
        { label: 'Historical Significance', href: '/siddhar-peedam/history' },
        { label: "Siddhar Peedam's Schema", href: '/siddhar-peedam/schema' },
        { label: 'Uniqueness Of The Place', href: '/siddhar-peedam/uniqueness' },
        { label: 'Four Ideals', href: '/siddhar-peedam/four-ideals' },
      ],
    },
    {
      label: 'Festivals',
      href: '#',
      submenu: [
        { label: 'Festive Occasions', href: '/festivals/occasions' },
        { label: 'Poojas', href: '/festivals/poojas' },
        { label: 'Mantras', href: '/festivals/mantras' },
        { label: 'Programmes', href: '/festivals/programmes' },
        { label: 'Aadi Pooram', href: '/festivals/aadi-pooram' },
      ],
    },
    {
      label: 'Activities',
      href: '#',
      submenu: [
        { label: 'Worshipping Centres', href: '/activities/centres' },
        { label: 'Sakthi Peedams', href: '/activities/peedams' },
        { label: 'Youth Wings', href: '/activities/youth-wings' },
        { label: 'Spiritual Magazines', href: '/activities/magazines' },
        { label: 'Spiritual Conferences', href: '/activities/conferences' },
        { label: "Amma's Spiritual Tours", href: '/activities/tours' },
        { label: 'Social Activity', href: '/activities/social' },
      ],
    },
    {
      label: 'Publications',
      href: '#',
      submenu: [
        { label: 'Articles', href: '/publications/articles' },
        { label: 'Books', href: '/publications/books' },
        { label: 'Magazine', href: '/publications/magazine' },
      ],
    },
    { label: 'Visit Us', href: '/contact' },
  ]

  return (
    <header className="bg-yellow-400 shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-red-900">ॐ Adhiparasakthi</Link>
        
        <div className="flex items-center gap-1">
          {menuItems.map((item, idx) => (
            <div key={idx} className="relative group">
              <Link
                href={item.href}
                onMouseEnter={() => item.submenu && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
                className={`px-4 py-2 font-medium flex items-center gap-1 transition-all ${
                  item.label === 'Poojas & Donations'
                    ? 'bg-red-900 text-white hover:bg-red-800'
                    : 'text-gray-800 hover:text-red-900'
                }`}
              >
                {item.label}
                {item.submenu && <ChevronDown size={16} />}
              </Link>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {item.submenu && openDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 bg-white shadow-lg rounded-md overflow-hidden"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.submenu.map((subitem, sidx) => (
                      <Link
                        key={sidx}
                        href={subitem.href}
                        className="block px-4 py-3 text-red-900 hover:bg-yellow-400 transition-colors whitespace-nowrap"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <button className="bg-red-900 text-white px-6 py-2 rounded-md font-medium hover:bg-red-800 transition-colors">
          Poojas & Donations
        </button>
      </nav>
    </header>
  )
}

// ============ HERO SECTION ============
function Hero() {
  return (
    <section className="bg-gradient-to-b from-yellow-50 to-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-4 gap-4 h-96">
          {/* Top Right - YouTube Poster (15%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="col-span-1 row-span-1"
          >
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-full rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <img
                src="/hindu-spiritual-youtube-thumbnail.jpg"
                alt="YouTube Spiritual Content"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-red-900 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-8 border-l-transparent border-r-0 border-t-5 border-t-transparent border-b-5 border-b-transparent ml-1"
                    style={{
                      borderLeft: '12px solid transparent',
                      borderTop: '8px solid white',
                      borderBottom: '8px solid white',
                    }}
                  />
                </div>
              </div>
            </a>
          </motion.div>

          {/* Main Poster (70%) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="col-span-2 row-span-2"
          >
            <img
              src="/hindu-temple-om-sakthi-amma-spiritual-mandala.jpg"
              alt="Om Sakthi Amma Temple"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </motion.div>

          {/* Bottom Right - Poster (15%) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-1 row-span-1"
          >
            <img
              src="/sacred-hindu-rituals-ceremony.jpg"
              alt="Sacred Rituals"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============ ABOUT SECTION ============
function About() {
  return (
    <section className="py-52 px-6 bg-gradient-to-b from-white to-yellow-50 mb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold text-red-900 mb-4">About Amma</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Sri Adhiparasakthi Amma is a revered spiritual guru whose teachings blend ancient Hindu wisdom with
            contemporary spiritual practice. Her divine presence has touched millions of lives across the world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Divine Wisdom', desc: 'Ancient spiritual knowledge' },
            { title: 'Miracles', desc: 'Countless blessings witnessed' },
            { title: 'Compassion', desc: 'Serving humanity selflessly' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-red-900 hover:shadow-xl transition-shadow"
            >
              <Sparkles className="text-yellow-500 mb-4" size={32} />
              <h3 className="text-xl font-bold text-red-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ FESTIVALS SECTION ============
function Festivals() {
  const festivals = [
    { name: 'Aadi Pooram', date: 'Tamil Month of Aadi' },
    { name: 'Pournami Velaku', date: 'Full Moon Celebrations' },
    { name: 'Ammavasai Velvi', date: 'New Moon Rituals' },
    { name: 'Navratri', date: 'Nine Nights of Celebration' },
  ]

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Sacred Festivals
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {festivals.map((fest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-gradient-to-r from-red-50 to-yellow-50 p-6 rounded-lg border-l-4 border-red-900 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-bold text-red-900 mb-2">{fest.name}</h3>
              <p className="text-gray-600">{fest.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ ACTIVITIES SECTION ============
function Activities() {
  const activities = [
    'Worshipping Centres',
    'Sakthi Peedams',
    'Youth Wings',
    'Spiritual Magazines',
    'Spiritual Conferences',
    'Social Welfare',
  ]

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Our Activities
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {activities.map((activity, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg hover:bg-yellow-50 transition-all cursor-pointer"
            >
              <Heart className="text-red-900 mx-auto mb-4" size={32} />
              <h3 className="text-lg font-bold text-red-900">{activity}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ PUBLICATIONS SECTION ============
function PublicationsSection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Publications & Resources
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {['Articles', 'Books', 'Magazine'].map((pub, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-gradient-to-br from-red-900 to-red-700 text-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-4">{pub}</h3>
              <p className="mb-6">Explore our collection of spiritual wisdom and teachings</p>
              <button className="bg-yellow-400 text-red-900 px-6 py-2 rounded-md font-semibold hover:bg-yellow-300 transition-colors">
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============ TEMPLE INFO SECTION ============
function TempleInfo() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Siddhar Peedam
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-red-900 mb-4">The Sacred Temple</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              The Adhiparasakthi Siddhar Peedam stands as a beacon of spiritual enlightenment, nestled in the serene
              surroundings of Melmaruvathur. This sacred abode houses divine energy and serves as a center for spiritual
              transformation and healing.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>✦ Historical Significance</li>
              <li>✦ Architectural Excellence</li>
              <li>✦ Spiritual Energy Center</li>
              <li>✦ Divine Healing Waters</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/hindu-temple-architecture-spiritual.jpg"
              alt="Temple Architecture"
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ============ POOJA TIMINGS SECTION ============
function PoojaTimings() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Pooja Timings
        </motion.h2>

        <div className="bg-gradient-to-r from-red-900 to-red-800 text-white p-12 rounded-lg shadow-lg">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Morning Pooja</h3>
              <p className="text-yellow-300">5:00 AM - 7:00 AM</p>
            </div>
            <div className="border-l border-r border-yellow-300">
              <h3 className="text-xl font-bold mb-2">Midday Pooja</h3>
              <p className="text-yellow-300">12:00 PM - 1:00 PM</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Evening Pooja</h3>
              <p className="text-yellow-300">6:00 PM - 8:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============ DONATION SECTION ============
function DonationSection() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-red-900 mb-8"
        >
          Support Our Mission
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {['Daily Abhisegam', 'Golden Chariot', 'Women Welfare', 'Annadhanam'].map((item, idx) => (
            <motion.button
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-red-900 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-800 transition-colors"
            >
              {item}
            </motion.button>
          ))}
        </div>

        <p className="text-gray-600 text-lg">80G Tax Exemption Available</p>
      </div>
    </section>
  )
}

// ============ CONTACT SECTION ============
function ContactSection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center text-red-900 mb-12"
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex gap-4">
              <MapPin className="text-red-900 flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold text-red-900 mb-2">Address</h3>
                <p className="text-gray-600">
                  Adhiparasakthi Siddhar Peedam<br />
                  No.1 GST Road<br />
                  Melmaruvathur-603 319<br />
                  TamilNadu
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-red-900 flex-shrink-0" size={28} />
              <div>
                <h3 className="font-bold text-red-900 mb-2">Contact Numbers</h3>
                <p className="text-gray-600">
                  WomenTrust: +91 44 27529199<br />
                  MASM: +91 44 27529199<br />
                  Mandram Office: +91 44 27529096<br />
                  ACMEC: +91 44 27529313<br />
                  PRO: +91 44 27529276
                </p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 p-8 rounded-lg"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-red-900"
            />
            <button className="w-full bg-red-900 text-white py-3 rounded-lg font-semibold hover:bg-red-800 transition-colors">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="bg-red-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-8 mb-12">
        {/* Column 1 - Siddhar Peedam */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-bold mb-4 text-yellow-300">Siddhar Peedam</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Introduction</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">History</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Schema</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Uniqueness</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Four Ideals</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Activities</a></li>
          </ul>
        </motion.div>

        {/* Column 2 - Poojas & Donations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-lg font-bold mb-4 text-yellow-300">Poojas & Donations</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Daily Abhisegam</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Pournami Velaku</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Ammavasai Velvi</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Golden Chariot</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Women Welfare</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Annadhanam</a></li>
          </ul>
        </motion.div>

        {/* Column 3 - Amma */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-bold mb-4 text-yellow-300">Amma</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#" className="hover:text-yellow-300 transition-colors">About Amma</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Message</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Miracles</a></li>
          </ul>
        </motion.div>

        {/* Column 4 - Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-lg font-bold mb-4 text-yellow-300">Info</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition-colors">Privacy Policy</a></li>
          </ul>
        </motion.div>

        {/* Column 5 - Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-lg font-bold mb-4 text-yellow-300">Contact</h3>
          <p className="text-gray-200 text-sm mb-4">
            Adhiparasakthi Siddhar Peedam<br />
            No.1 GST Road<br />
            Melmaruvathur-603 319<br />
            TamilNadu
          </p>
          <p className="text-gray-200 text-sm">
            <strong>Phone:</strong> +91 44 27529199
          </p>
        </motion.div>
      </div>

      <div className="border-t border-red-800 pt-8 text-center text-gray-300 text-sm">
        <p>&copy; 2025 Adhiparasakthi Siddhar Peedam. All rights reserved.</p>
      </div>
    </footer>
  )
}

// ============ MAIN PAGE ============
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Festivals />
      <Activities />
      <TempleInfo />
      <PublicationsSection />
      <PoojaTimings />
      <DonationSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
