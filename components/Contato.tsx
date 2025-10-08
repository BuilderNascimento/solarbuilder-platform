'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaHeadset } from 'react-icons/fa'

const Contato = () => {
  const contatos = [
    {
      icon: FaPhone,
      titulo: 'Telefone',
      info: ['(14) 9 9820-5972', '(43) 9 9617-5005'],
      link: 'tel:+5514998205972',
    },
    {
      icon: FaEnvelope,
      titulo: 'Email',
      info: ['novaera.solar.projetos@gmail.com'],
      link: 'mailto:novaera.solar.projetos@gmail.com',
    },
    {
      icon: FaMapMarkerAlt,
      titulo: 'Endereço',
      info: ['Rua Coronel Joaquim Piza, 581', 'Garça / SP - 17.400-084'],
      link: 'https://maps.google.com/?q=Rua+Coronel+Joaquim+Piza+581+Garça+SP',
    },
  ]

  return (
    <section id="contato" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern Sutil */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(14, 165, 233, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing Orbs Suaves */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-primary-500/50">
            <FaHeadset className="text-lg" />
            FALE CONOSCO
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Entre em <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">Contato</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fale com nossos <span className="text-primary-600 font-semibold">especialistas</span> e tire todas as suas dúvidas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contatos.map((contato, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.a
                href={contato.link}
                target={contato.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="block relative bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100 hover:shadow-2xl overflow-hidden group"
              >
                {/* Subtle Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-yellow-50/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="relative mb-6 inline-block">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full blur-lg opacity-30"
                    />
                    <div className="relative w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      {React.createElement(contato.icon, { className: 'text-4xl text-white' })}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {contato.titulo}
                  </h3>
                  {contato.info.map((item, i) => (
                    <p key={i} className="text-gray-600 mb-2 leading-relaxed">
                      {item}
                    </p>
                  ))}
                  <div className="mt-6 flex items-center justify-center text-primary-600 font-bold opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span>Clique para contatar</span>
                    <span className="ml-2 group-hover:ml-3 transition-all text-xl">→</span>
                  </div>
                </div>

                {/* Hover Accent Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </motion.a>
            </motion.div>
          ))}
        </div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-primary-600 via-primary-700 to-primary-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden border border-primary-400/50"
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

          <div className="relative z-10 text-center">
            <div className="text-7xl mb-6">🌞</div>
            <h3 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-primary-100 bg-clip-text text-transparent">Comece a Economizar Hoje!</span>
            </h3>
            <p className="text-xl mb-10 text-primary-100 max-w-2xl mx-auto leading-relaxed">
              Não perca mais tempo pagando caro na conta de luz. Faça seu <span className="text-white font-bold">orçamento gratuito</span> e descubra quanto você pode economizar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.a
                href="#home"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-yellow-400/50 text-lg"
              >
                <span className="text-2xl">💰</span>
                <span>Fazer Simulação Grátis</span>
              </motion.a>
              <motion.a
                href="https://wa.me/5514998205972?text=Olá! Gostaria de mais informações sobre energia solar."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-green-500/50 text-lg"
              >
                <FaWhatsapp className="text-2xl" />
                <span>Falar no WhatsApp</span>
              </motion.a>
            </div>

            {/* Garantia */}
            <div className="pt-8 border-t border-white/20">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl mb-2">✓</div>
                  <div className="font-bold text-white">Instalação Gratuita</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl mb-2">✓</div>
                  <div className="font-bold text-white">Sem Compromisso</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <div className="text-3xl mb-2">✓</div>
                  <div className="font-bold text-white">Resposta em 24h</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contato

