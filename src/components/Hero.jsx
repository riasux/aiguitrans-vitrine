import React from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Clock, Shield, FileText, MapPin } from 'lucide-react'

const Hero = () => {
  const features = [
    { icon: Clock, text: 'Service 24h/7j' },
    { icon: Shield, text: 'Flotte certifiée' },
    { icon: FileText, text: 'Devis sous 24h' },
    { icon: MapPin, text: 'Couverture nationale' },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-white to-gray-50 pt-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary-50 text-primary-900 px-4 py-2 rounded-full text-sm font-semibold border border-primary-200"
            >
              <Check className="w-4 h-4" />
              Entreprise certifiée transport
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl lg:text-6xl font-bold text-gray-900 font-serif leading-tight"
            >
              Votre partenaire{' '}
              <span className="text-primary-900 relative">
                transport et logistique
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute bottom-0 left-0 h-1 bg-accent-700 -translate-y-1"
                />
              </span>{' '}
              de confiance
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-600 leading-relaxed max-w-2xl"
            >
              Solutions professionnelles de transport routier, messagerie express et 
              organisation logistique. 15 ans d'expertise au service de votre entreprise.
            </motion.p>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 bg-accent-700 rounded-sm flex items-center justify-center text-white text-xs font-bold">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Obtenir un devis
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('#services')}
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Nos services
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative h-96 lg:h-[500px] bg-gray-100 rounded-lg overflow-hidden shadow-soft-lg border border-gray-200">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-accent-50/50" />
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M20 30h60v8H20zm0 20h40v8H20zm0 20h50v8H20z' fill='%23E5E7EB'/%3E%3C/svg%3E")`,
                  backgroundSize: '40px 40px'
                }}
              />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-primary-900 rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-white text-2xl">🚛</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Transport Professionnel</h3>
                  <p className="text-gray-600 max-w-xs">Solutions logistiques sur-mesure</p>
                </motion.div>
              </div>

              {/* Brand Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-md shadow-soft font-semibold text-primary-900 text-sm"
              >
                AIGUITRANS
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-accent-700 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
            >
              ⚡
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary-600 rounded-full flex items-center justify-center text-white text-xl shadow-lg"
            >
              🔑
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
