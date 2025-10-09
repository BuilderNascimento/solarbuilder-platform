'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaClock, FaBullseye, FaDollarSign, FaWhatsapp, FaEnvelope, FaRocket } from 'react-icons/fa'

const FormularioOrcamento = () => {
  const handleWhatsApp = () => {
    const message = '🌞 Olá! Gostaria de solicitar um orçamento personalizado de energia solar.'
    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const handleGoogleForms = () => {
    window.open('https://forms.google.com', '_blank')
  }

  const handleEmail = () => {
    window.location.href = 'mailto:novaera.solar.projetos@gmail.com?subject=Solicitação de Orçamento'
  }

  const beneficios = [
    {
      icon: FaClock,
      title: 'Resposta Rápida',
      description: 'Retorno em até 2 horas úteis',
    },
    {
      icon: FaBullseye,
      title: 'Proposta Personalizada',
      description: 'Solução ideal para seu perfil',
    },
    {
      icon: FaDollarSign,
      title: 'Sem Compromisso',
      description: 'Orçamento 100% gratuito',
    },
  ]

  return (
    <section id="orcamento" className="section-padding bg-gradient-to-b from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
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
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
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
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-yellow-400/50">
            <FaRocket className="text-lg" />
            SOLICITE SEU ORÇAMENTO
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transforme Sua <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Energia</span> Hoje!
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubra quanto você pode <span className="text-yellow-400 font-semibold">economizar</span> com energia solar. Receba uma proposta personalizada em minutos!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gray-700/50 shadow-2xl overflow-hidden">
            {/* Glassmorphism Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-yellow-400/10 rounded-3xl"></div>
            
            {/* Neon Border Effect */}
            <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_80px_rgba(250,204,21,0.1)]"></div>

            <div className="relative z-10">
              <div className="text-center mb-8 md:mb-10">
                <div className="inline-block bg-yellow-400/10 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl border border-yellow-400/30 mb-4 md:mb-6">
                  <h3 className="text-xl md:text-3xl font-bold text-white flex items-center justify-center gap-2 md:gap-3">
                    📋 <span>Orçamento Personalizado</span>
                  </h3>
                </div>
                <p className="text-gray-300 text-base md:text-lg">
                  Preencha nosso formulário <span className="text-yellow-400 font-semibold">rápido e seguro</span> para receber uma proposta detalhada!
                </p>
              </div>

              {/* Etapas do Processo */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                {[
                  { icon: '👤', title: 'Dados Pessoais', desc: 'Nome, email e telefone', color: 'from-primary-500 to-primary-600' },
                  { icon: '⚡', title: 'Consumo de Energia', desc: 'Conta de luz e consumo', color: 'from-yellow-400 to-yellow-500' },
                  { icon: '🏠', title: 'Projeto Solar', desc: 'Tipo de instalação e localização', color: 'from-green-500 to-green-600' },
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="relative group"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                    <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700/50 hover:border-primary-500/50 transition-all duration-300">
                      <div className="text-5xl mb-4">{step.icon}</div>
                      <div className="text-white font-bold text-lg mb-2">{step.title}</div>
                      <div className="text-sm text-gray-400">{step.desc}</div>
                      <div className="absolute top-2 right-2 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                        <span className="text-xs font-bold text-yellow-400">{index + 1}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Botões de Ação */}
              <div className="space-y-4 mb-10">
                <motion.button
                  onClick={handleGoogleForms}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-2xl shadow-yellow-400/50 hover:shadow-yellow-400/80 flex items-center justify-center text-lg group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="relative flex items-center gap-3">
                    <span className="text-2xl">📝</span>
                    <span>Preencher Formulário no Google Forms</span>
                  </span>
                </motion.button>

                <div className="grid md:grid-cols-2 gap-4">
                  <motion.button
                    onClick={handleWhatsApp}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-2xl shadow-green-500/50 hover:shadow-green-500/80 flex items-center justify-center group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="relative flex items-center gap-2">
                      <FaWhatsapp className="text-2xl" />
                      <span>Falar no WhatsApp</span>
                    </span>
                  </motion.button>

                  <motion.button
                    onClick={handleEmail}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative bg-gray-800/50 hover:bg-gray-700/50 backdrop-blur-sm text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-2xl flex items-center justify-center border-2 border-gray-600/50 hover:border-primary-500/50 group overflow-hidden"
                  >
                    <span className="relative flex items-center gap-2">
                      <FaEnvelope className="text-xl" />
                      <span>Enviar E-mail</span>
                    </span>
                  </motion.button>
                </div>
              </div>

              {/* Garantias */}
              <div className="border-t border-gray-700/50 pt-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 bg-green-500/10 backdrop-blur-sm px-6 py-3 rounded-2xl border border-green-500/30 mb-4">
                    <span className="text-2xl">🔒</span>
                    <h4 className="text-xl font-bold text-white">100% Seguro e Gratuito</h4>
                  </div>
                  <p className="text-sm text-gray-400">
                    Seus dados estão <span className="text-green-400 font-semibold">totalmente protegidos</span>. Não compartilhamos informações pessoais.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {beneficios.map((beneficio, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="text-center"
                    >
                      <div className="relative inline-block mb-4">
                        <div className="absolute inset-0 bg-yellow-400 rounded-full blur-lg opacity-50"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-400/50">
                          {React.createElement(beneficio.icon, { className: 'text-3xl text-gray-900' })}
                        </div>
                      </div>
                      <div className="text-white font-bold text-lg mb-2">{beneficio.title}</div>
                      <div className="text-sm text-gray-400">{beneficio.description}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FormularioOrcamento

