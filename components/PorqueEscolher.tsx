'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaMoneyBillWave, FaCertificate, FaLeaf, FaCheck, FaBolt } from 'react-icons/fa'

const PorqueEscolher = () => {
  const [counters, setCounters] = useState({ anos: 0, economia: 0, retorno: 0, limpa: 0 })

  // Animação dos contadores
  useEffect(() => {
    const duration = 2000 // 2 segundos
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setCounters({
        anos: Math.floor(25 * progress),
        economia: Math.floor(70 * progress),
        retorno: Math.floor(6 * progress),
        limpa: Math.floor(100 * progress),
      })
      if (step === steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const benefits = [
    {
      icon: FaMoneyBillWave,
      title: 'Economia Garantida',
      description: 'Reduza sua conta de luz em até **70% e tenha retorno do investimento** em poucos anos.',
      items: [
        'Economia imediata na conta de luz',
        'Proteção contra aumentos de tarifa',
        'Retorno do investimento garantido',
      ],
      gradient: 'from-green-500 to-green-600',
    },
    {
      icon: FaCertificate,
      title: 'Garantia e Qualidade',
      description: 'Equipamentos de **alta qualidade com garantia estendida** e suporte técnico especializado.',
      items: [
        '25 anos de garantia dos painéis',
        'Certificação INMETRO',
        'Suporte técnico especializado',
      ],
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      icon: FaLeaf,
      title: 'Sustentabilidade',
      description: 'Contribua para um **futuro mais sustentável** e reduza sua pegada de carbono.',
      items: [
        'Energia 100% limpa e renovável',
        'Redução da pegada de carbono',
        'Contribuição para o meio ambiente',
      ],
      gradient: 'from-yellow-400 to-yellow-500',
    },
  ]

  return (
    <section id="beneficios" className="section-padding bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Grid Tech Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(250, 204, 21, 0.2) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(250, 204, 21, 0.2) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 1, 0],
              scale: [0, 2, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-yellow-400/50">
            <FaBolt className="text-lg" />
            POR QUE ESCOLHER
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Energia Solar <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Premium</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubra todos os <span className="text-yellow-400 font-semibold">benefícios exclusivos</span> de investir em energia solar de alta performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80 backdrop-blur-xl rounded-3xl p-8 h-full border border-gray-700/50 overflow-hidden shadow-2xl"
              >
                {/* Glassmorphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-yellow-400/10 rounded-3xl"></div>
                
                {/* Neon Border Effect on Hover */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(250,204,21,0)] group-hover:shadow-[inset_0_0_60px_rgba(250,204,21,0.2)] transition-all duration-500"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="relative mb-6 mx-auto w-24 h-24">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`absolute inset-0 bg-gradient-to-r ${benefit.gradient} rounded-2xl blur-xl opacity-50`}
                    />
                    <div className={`relative w-24 h-24 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white/20 group-hover:scale-110 transition-transform duration-300`}>
                      {React.createElement(benefit.icon, { className: 'text-5xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]' })}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 text-center leading-relaxed">
                    {benefit.description}
                  </p>

                  {/* Items */}
                  <ul className="space-y-3">
                    {benefit.items.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start bg-gray-900/50 backdrop-blur-sm p-3 rounded-lg border border-gray-700/50 hover:border-primary-500/50 transition-all duration-300"
                      >
                        <div className="w-5 h-5 bg-gradient-to-br from-green-500 to-green-400 rounded-full flex items-center justify-center flex-shrink-0 mr-3 shadow-lg shadow-green-500/50">
                          <FaCheck className="text-white text-xs" />
                        </div>
                        <span className="text-gray-200 text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r ${benefit.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats - Contadores Animados */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 relative bg-gradient-to-r from-primary-600 via-primary-700 to-primary-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden border border-primary-400/50"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }}></div>
          </div>

          {/* Animated Glow */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse"></div>

          <div className="relative z-10 grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {counters.anos}
                </motion.div>
                <div className="text-sm font-semibold text-gray-200">Anos de Garantia</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {counters.economia}%
                </motion.div>
                <div className="text-sm font-semibold text-gray-200">Economia na Conta</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {counters.retorno}
                </motion.div>
                <div className="text-sm font-semibold text-gray-200">Anos de Retorno</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {counters.limpa}%
                </motion.div>
                <div className="text-sm font-semibold text-gray-200">Energia Limpa</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PorqueEscolher

