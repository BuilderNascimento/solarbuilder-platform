'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaSolarPanel, FaCalculator, FaTools, FaDollarSign, FaLightbulb, FaTrophy, FaBookOpen } from 'react-icons/fa'

const CentroEducacional = () => {
  const artigos = [
    {
      icon: FaSolarPanel,
      titulo: 'Como Funciona a Energia Solar?',
      descricao: 'Descubra o processo completo de conversão da luz solar em energia elétrica e como os painéis fotovoltaicos transformam sua casa em uma usina de energia limpa.',
      cor: 'from-primary-500 to-primary-600',
    },
    {
      icon: FaCalculator,
      titulo: 'Economia com Energia Solar',
      descricao: 'Entenda como calcular o retorno do investimento em energia solar e descubra por que é uma das melhores aplicações financeiras do mercado.',
      cor: 'from-green-500 to-green-600',
    },
    {
      icon: FaTools,
      titulo: 'Manutenção de Sistemas Solares',
      descricao: 'Aprenda as melhores práticas para manter seu sistema solar funcionando com máxima eficiência por décadas, garantindo o melhor retorno.',
      cor: 'from-yellow-400 to-yellow-500',
    },
    {
      icon: FaDollarSign,
      titulo: 'Incentivos e Financiamentos',
      descricao: 'Conheça todas as linhas de crédito, incentivos fiscais e programas governamentais disponíveis para facilitar seu investimento em energia solar.',
      cor: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      titulo: 'Tecnologias Emergentes',
      descricao: 'Fique por dentro das últimas inovações em energia solar, baterias e sistemas inteligentes que estão revolucionando o setor energético.',
      cor: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaTrophy,
      titulo: 'Casos de Sucesso',
      descricao: 'Histórias reais de clientes que transformaram suas vidas com energia solar, mostrando os benefícios práticos e financeiros alcançados.',
      cor: 'from-orange-500 to-orange-600',
    },
  ]

  return (
    <section id="educacional" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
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
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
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
            <FaBookOpen className="text-lg" />
            APRENDA CONOSCO
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Centro <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">Educacional</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprenda tudo sobre <span className="text-primary-600 font-semibold">energia sustentável</span> e como ela pode transformar seu futuro.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artigos.map((artigo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative bg-white rounded-3xl p-8 h-full border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Subtle Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-yellow-50/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="relative mb-6 inline-block">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`absolute inset-0 bg-gradient-to-r ${artigo.cor} rounded-xl blur-lg opacity-30`}
                    />
                    <div className={`relative w-20 h-20 bg-gradient-to-r ${artigo.cor} rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {React.createElement(artigo.icon, { className: 'text-4xl text-white' })}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {artigo.titulo}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {artigo.descricao}
                  </p>

                  {/* Link */}
                  <div className="flex items-center text-primary-600 font-bold group-hover:text-primary-700 transition-colors">
                    <span>Ler Artigo</span>
                    <span className="ml-2 group-hover:ml-4 transition-all duration-300 text-xl">→</span>
                  </div>
                </div>

                {/* Hover Accent Bar */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${artigo.cor} scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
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

          <div className="relative z-10 text-center">
            <div className="text-6xl mb-6">📚</div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-primary-100 bg-clip-text text-transparent">Quer Saber Mais?</span>
            </h3>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Receba <span className="text-white font-bold">conteúdos exclusivos</span> sobre energia sustentável diretamente no seu e-mail!
            </p>
            <motion.a
              href="mailto:novaera.solar.projetos@gmail.com?subject=Quero assinar a newsletter"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-yellow-400/50 text-lg"
            >
              <span className="text-2xl">📧</span>
              <span>Assinar Newsletter</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CentroEducacional

