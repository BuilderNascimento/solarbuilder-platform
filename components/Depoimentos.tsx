'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar, FaUserCircle } from 'react-icons/fa'

const Depoimentos = () => {
  const depoimentos = [
    {
      nome: 'Carlos M.',
      cargo: 'Empresário',
      depoimento: 'Estou muito satisfeito com o serviço prestado! A equipe foi extremamente profissional, a instalação foi rápida e já estou vendo uma grande economia na minha conta de luz. Recomendo a todos!',
      destaque: 'Economiza 65% na conta',
      estrelas: 5,
    },
    {
      nome: 'Mariana Rodrigues',
      cargo: 'Arquiteta',
      depoimento: 'Desde o primeiro contato, fui muito bem atendida. O sistema funciona perfeitamente, e agora posso gerar minha própria energia. Excelente investimento!',
      destaque: '100% Energia Limpa',
      estrelas: 5,
    },
    {
      nome: 'João Pedro',
      cargo: 'Produtor Rural',
      depoimento: 'O suporte foi incrível, tiraram todas as minhas dúvidas e entregaram exatamente o que prometeram. Não tenho mais que me preocupar com energia, a economia é garantida!',
      destaque: 'Retorno em 5 anos',
      estrelas: 5,
    },
  ]

  return (
    <section id="depoimentos" className="section-padding bg-gradient-to-b from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
      {/* Grid Tech Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.2) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(14, 165, 233, 0.2) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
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
            <FaStar className="text-lg" />
            AVALIAÇÕES
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Depoimentos dos <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Clientes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Veja o que nossos clientes falam sobre a <span className="text-yellow-400 font-semibold">experiência</span> com energia solar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {depoimentos.map((depoimento, index) => (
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
                className="relative bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl p-8 h-full border border-gray-700/50 shadow-2xl overflow-hidden"
              >
                {/* Glassmorphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-primary-500/10 rounded-3xl"></div>
                
                {/* Neon Border Effect on Hover */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(250,204,21,0)] group-hover:shadow-[inset_0_0_60px_rgba(250,204,21,0.2)] transition-all duration-500"></div>

                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-6xl text-yellow-400/20">
                  <FaQuoteLeft />
                </div>

                <div className="relative z-10">
                  {/* Stars */}
                  <div className="flex mb-6 gap-1">
                    {[...Array(depoimento.estrelas)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <FaStar className="text-yellow-400 text-xl drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Depoimento */}
                  <p className="text-gray-300 leading-relaxed mb-6 italic text-lg">
                    "{depoimento.depoimento}"
                  </p>

                  {/* Destaque */}
                  <div className="inline-block bg-green-500/10 backdrop-blur-sm text-green-400 px-4 py-2 rounded-lg font-bold text-sm mb-6 border border-green-500/30">
                    ✓ {depoimento.destaque}
                  </div>

                  {/* Info do Cliente (sem foto) */}
                  <div className="flex items-center border-t border-gray-700/50 pt-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-yellow-400 rounded-full flex items-center justify-center mr-4 shadow-lg shadow-primary-500/50">
                      <FaUserCircle className="text-4xl text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-lg">
                        {depoimento.nome}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {depoimento.cargo}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-xl text-gray-300 mb-6">
            Faça parte da nossa lista de <span className="text-yellow-400 font-semibold">clientes satisfeitos</span>!
          </p>
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-2xl shadow-yellow-400/50 hover:shadow-yellow-400/80 text-lg"
          >
            <span>🚀 Começar Agora</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Depoimentos

