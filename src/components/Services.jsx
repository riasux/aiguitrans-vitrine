import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Truck, Zap, Key, Globe } from 'lucide-react'

const Services = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const services = [
    {
      icon: Truck,
      title: 'Transport de Fret',
      description: 'Transport routier de marchandises tous tonnages avec une couverture régionale et nationale. Véhicules adaptés et conducteurs expérimentés.',
      cta: 'En savoir plus'
    },
    {
      icon: Zap,
      title: 'Messagerie Express',
      description: 'Service de livraison urgente avec suivi en temps réel. Solutions adaptées aux délais critiques et envois prioritaires.',
      cta: 'Découvrir'
    },
    {
      icon: Key,
      title: 'Location avec Conducteur',
      description: 'Mise à disposition de véhicules avec conducteur professionnel pour répondre à vos besoins ponctuels ou récurrents.',
      cta: 'Réserver'
    },
    {
      icon: Globe,
      title: 'Commissionnaire Transport',
      description: 'Organisation complète de vos transports avec optimisation des circuits et coordination des différents intervenants logistiques.',
      cta: 'Consulter'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  return (
    <section id="services" className="bg-white section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div 
            variants={itemVariants}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 mb-6">
              Nos services de transport professionnel
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Des solutions complètes et fiables pour tous vos besoins logistiques, 
              du transport de proximité à l'organisation de chaînes complexes.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group card p-8 hover:border-primary-200 relative overflow-hidden"
              >
                {/* Accent Bar */}
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-900 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                
                {/* Icon */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-gray-50 group-hover:bg-primary-50 border-2 border-gray-200 group-hover:border-primary-200 rounded-lg flex items-center justify-center transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary-900" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-serif text-gray-900 mb-2">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* CTA */}
                <motion.button
                  className="text-primary-900 font-semibold flex items-center gap-2 group-hover:text-primary-700 transition-colors duration-200"
                  whileHover={{ x: 4 }}
                >
                  {service.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
