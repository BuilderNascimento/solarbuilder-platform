'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaLightbulb, FaLeaf, FaTrophy, FaHandshake, FaUsers, FaBolt } from 'react-icons/fa'

const SobreNos = () => {
  const valores = [
    {
      icon: FaLightbulb,
      titulo: 'Inovação',
      descricao: 'Sempre em busca das melhores tecnologias do mercado',
      cor: 'from-yellow-400 to-yellow-500',
    },
    {
      icon: FaLeaf,
      titulo: 'Sustentabilidade',
      descricao: 'Compromisso com o meio ambiente e futuras gerações',
      cor: 'from-green-500 to-green-600',
    },
    {
      icon: FaTrophy,
      titulo: 'Excelência',
      descricao: 'Qualidade superior em produtos e atendimento',
      cor: 'from-primary-500 to-primary-600',
    },
    {
      icon: FaHandshake,
      titulo: 'Confiança',
      descricao: 'Transparência e honestidade em todas as relações',
      cor: 'from-orange-500 to-orange-600',
    },
  ]

  return (
    <section id="sobre" className="section-padding bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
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
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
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
            QUEM SOMOS
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Sobre a <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">Nova Era</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pioneiros em <span className="text-primary-600 font-semibold">soluções sustentáveis</span> e inovação energética no Brasil.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Nossa História
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
              <p>
                A **Nova Era** nasceu da visão de transformar o cenário energético brasileiro através de tecnologias sustentáveis e acessíveis. Fundada pelos empreendedores **Alexandre** e **Nilton**, nossa empresa se dedica a oferecer soluções completas em energia solar fotovoltaica e mobilidade elétrica.
              </p>
              <p>
                Acreditamos que a sustentabilidade não é apenas uma tendência, mas uma necessidade urgente para o futuro do nosso planeta. Por isso, trabalhamos incansavelmente para democratizar o acesso à energia limpa e renovável.
              </p>
              <p>
                **Nossa missão** vai além de simplesmente fornecer equipamentos - queremos ser parceiros na sua jornada rumo à independência energética e um estilo de vida mais sustentável.
              </p>
            </div>
          </motion.div>

          {/* Imagem/Card dos Fundadores */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-600 rounded-3xl p-8 text-white shadow-2xl overflow-hidden border border-primary-400/50">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}></div>
              </div>

              {/* Animated Glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                    <div className="relative w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-400/50">
                      <FaUsers className="text-6xl text-primary-900" />
                    </div>
                  </div>
                </div>
                <h4 className="text-3xl font-bold text-center mb-4">
                  <span className="bg-gradient-to-r from-white to-primary-100 bg-clip-text text-transparent">Fundadores</span>
                </h4>
                <p className="text-center text-lg text-primary-100 mb-8">
                  <span className="text-white font-bold">Alexandre</span> e <span className="text-white font-bold">Nilton</span> - Visionários comprometidos com a transformação energética do Brasil.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                    <div className="text-4xl font-bold text-yellow-400 mb-2 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">10+</div>
                    <div className="text-sm text-primary-100">Anos de Experiência</div>
                  </div>
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                    <div className="text-4xl font-bold text-yellow-400 mb-2 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">100+</div>
                    <div className="text-sm text-primary-100">Projetos Realizados</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Nossos Valores
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((valor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative bg-white rounded-3xl shadow-lg p-8 text-center h-full border border-gray-100 hover:shadow-2xl overflow-hidden"
                >
                  {/* Subtle Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-yellow-50/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative z-10">
                    <div className="relative mb-6 inline-block">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className={`absolute inset-0 bg-gradient-to-r ${valor.cor} rounded-full blur-lg opacity-30`}
                      />
                      <div className={`relative w-20 h-20 bg-gradient-to-r ${valor.cor} rounded-full flex items-center justify-center mx-auto shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                        {React.createElement(valor.icon, { className: 'text-4xl text-white' })}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {valor.titulo}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {valor.descricao}
                    </p>
                  </div>

                  {/* Hover Accent Bar */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${valor.cor} scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certificações */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 overflow-hidden"
        >
          {/* Subtle Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/20 to-yellow-50/20 rounded-3xl"></div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
              Certificações e <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">Garantias</span>
            </h3>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Qualidade e <span className="text-primary-600 font-semibold">segurança comprovadas</span>
            </p>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { emoji: '✓', title: 'INMETRO', subtitle: 'Certificado', color: 'from-green-500 to-green-600' },
                { emoji: '⚡', title: 'ANEEL', subtitle: 'Homologado', color: 'from-primary-500 to-primary-600' },
                { emoji: '🛡️', title: '25 Anos', subtitle: 'Garantia', color: 'from-yellow-400 to-yellow-500' },
                { emoji: '🏆', title: '+100', subtitle: 'Projetos', color: 'from-orange-500 to-orange-600' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-center group"
                >
                  <div className="relative mb-4 inline-block">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-full blur-lg opacity-30`}></div>
                    <div className={`relative w-20 h-20 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-4xl">{item.emoji}</span>
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 text-xl mb-1">{item.title}</div>
                  <div className="text-sm text-gray-600">{item.subtitle}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SobreNos

