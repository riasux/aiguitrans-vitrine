import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Stats = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const stats = [
    { number: '15+', label: 'Années d\'expérience', suffix: '' },
    { number: '500+', label: 'Clients professionnels', suffix: '' },
    { number: '99', label: 'Livraisons réussies', suffix: '%' },
    { number: '24/7', label: 'Disponibilité', suffix: '' },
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
    <section className="bg-gray-900 text-white section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-12 items-center"
        >
          {/* Info Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">
              L'expertise qui fait la différence
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Des chiffres qui témoignent de notre engagement quotidien envers la qualité, 
              la fiabilité et la satisfaction client dans tous nos services de transport.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            variants={containerVariants}
            className="lg:col-span-2 grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : { scale: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.3 + index * 0.1,
                    type: "spring",
                    stiffness: 200
                  }}
                  className="text-4xl lg:text-5xl font-bold font-serif text-white mb-2"
                >
                  {stat.number}
                  <span className="text-2xl lg:text-3xl text-accent-400">
                    {stat.suffix}
                  </span>
                </motion.div>
                <div className="text-gray-300 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
