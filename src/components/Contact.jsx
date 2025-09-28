import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', data)
    alert('Votre demande a été envoyée avec succès!')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      value: '01 23 45 67 89',
      description: 'Service client 24h/7j'
    },
    {
      icon: Mail,
      title: 'Email professionnel',
      value: 'contact@aiguitrans.fr',
      description: 'Réponse sous 24h'
    },
    {
      icon: MapPin,
      title: 'Siège social',
      value: 'Zone industrielle, France',
      description: 'Visite sur rendez-vous'
    }
  ]

  const services = [
    'Transport fret proximité',
    'Messagerie express',
    'Location avec conducteur',
    'Commissionnaire transport',
    'Organisation logistique'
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
    <section id="contact" className="bg-gray-50 section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12"
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gray-900 mb-6">
                Contactez AIGUITRANS
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Discutons de vos besoins en transport et logistique. Notre équipe vous accompagne 
                dans l'élaboration de solutions sur-mesure.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  variants={itemVariants}
                  className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-primary-200 transition-colors duration-200"
                >
                  <div className="w-12 h-12 bg-primary-900 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{info.title}</h3>
                    <p className="text-primary-900 font-medium">{info.value}</p>
                    <p className="text-sm text-gray-500">{info.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <div className="bg-white p-8 rounded-lg shadow-soft border border-gray-200">
              <h3 className="text-2xl font-bold font-serif text-gray-900 mb-6">
                Demande de devis
              </h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Entreprise / Nom *
                  </label>
                  <input
                    {...register('company', { required: 'Ce champ est requis' })}
                    type="text"
                    placeholder="Votre société"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:border-primary-900 focus:outline-none transition-colors duration-200"
                  />
                  {errors.company && (
                    <p className="text-red-500 text-sm mt-1">{errors.company.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service demandé *
                  </label>
                  <select
                    {...register('service', { required: 'Veuillez sélectionner un service' })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:border-primary-900 focus:outline-none transition-colors duration-200"
                  >
                    <option value="">Sélectionner un service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    {...register('phone', { 
                      required: 'Ce champ est requis',
                      pattern: {
                        value: /^[0-9\s\+\-\(\)]+$/,
                        message: 'Format de téléphone invalide'
                      }
                    })}
                    type="tel"
                    placeholder="01 23 45 67 89"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:border-primary-900 focus:outline-none transition-colors duration-200"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    {...register('email', {
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Format d\'email invalide'
                      }
                    })}
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:border-primary-900 focus:outline-none transition-colors duration-200"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Détails de votre demande
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Décrivez vos besoins en transport..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:border-primary-900 focus:outline-none transition-colors duration-200 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Envoyer la demande
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
