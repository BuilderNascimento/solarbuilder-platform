'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSolarPanel, FaMoneyBillWave, FaBolt } from 'react-icons/fa'

const Projetos = () => {
  const [contadorAtivo, setContadorAtivo] = useState(false)
  const [stats, setStats] = useState({
    economia: 0,
    potencia: 0,
    modulos: 0,
    clientes: 0,
  })

  const targetStats = {
    economia: 53868,
    potencia: 44.73,
    modulos: 79,
    clientes: 4,
  }

  const projetos = [
    {
      nome: 'Wilson',
      local: 'Bauru',
      tipo: 'Residencial',
      economiaAnual: 12636,
      potencia: 10.26,
      modulos: '18 x 570W',
      imagem: '/projetos/wilson-projeto.png',
    },
    {
      nome: 'Manos Distribuidora',
      local: 'Andirá',
      tipo: 'Comercial',
      economiaAnual: 30000,
      potencia: 25.65,
      modulos: '45 x 570W',
      imagem: '/projetos/manos-projeto.jpg.png',
    },
    {
      nome: 'Agropecuária Santa Clara',
      local: 'Interior SP',
      tipo: 'Rural',
      economiaAnual: 5616,
      potencia: 4.56,
      modulos: '8 x 570W',
      imagem: '/projetos/agropecuaria-projeto.jpg.png',
    },
    {
      nome: 'Leonardo',
      local: 'Andirá PR',
      tipo: 'Residencial',
      economiaAnual: 5616,
      potencia: 4.56,
      modulos: '8 x 570W',
      imagem: '/projetos/leonardo .png',
    },
  ]

  // Animação dos contadores
  const animateCounter = () => {
    if (contadorAtivo) return
    setContadorAtivo(true)

    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setStats({
        economia: Math.floor(targetStats.economia * progress),
        potencia: parseFloat((targetStats.potencia * progress).toFixed(2)),
        modulos: Math.floor(targetStats.modulos * progress),
        clientes: Math.floor(targetStats.clientes * progress),
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setStats(targetStats)
      }
    }, stepDuration)
  }

  return (
    <section id="projetos" className="section-padding bg-gradient-to-b from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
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
        <div className="absolute top-1/4 right-20 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-20 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onViewportEnter={animateCounter}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-yellow-400/50">
            🏆 NOSSOS RESULTADOS
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Projetos <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Realizados</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Conheça alguns dos <span className="text-yellow-400 font-semibold">projetos reais</span> de energia solar que transformaram a vida dos nossos clientes.
          </p>
        </motion.div>

        {/* Grid de Projetos */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {projetos.map((projeto, index) => (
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
                className="relative bg-gradient-to-br from-gray-800/80 via-gray-900/80 to-gray-800/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl"
              >
                {/* Glassmorphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-yellow-400/10 rounded-3xl"></div>
                
                {/* Neon Border Effect on Hover */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(14,165,233,0)] group-hover:shadow-[inset_0_0_60px_rgba(14,165,233,0.2)] transition-all duration-500"></div>

                {/* Imagem */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={projeto.imagem}
                    alt={projeto.nome}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  
                  {/* Badge Tipo */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-yellow-400/50">
                    {projeto.tipo}
                  </div>

                  {/* Local */}
                  <div className="absolute bottom-4 left-4 bg-gray-900/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-gray-700">
                    📍 {projeto.local}
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="relative z-10 p-6">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    {projeto.nome}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between p-3 bg-green-500/10 backdrop-blur-sm rounded-lg border border-green-500/30 hover:border-green-500/50 transition-all">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-400 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-green-500/50">
                          <FaMoneyBillWave className="text-white" />
                        </div>
                        <span className="text-sm font-semibold text-gray-300">
                          Economia Anual
                        </span>
                      </div>
                      <span className="text-xl font-bold text-green-400">
                        R$ {projeto.economiaAnual.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-primary-500/10 backdrop-blur-sm rounded-lg border border-primary-500/30 hover:border-primary-500/50 transition-all">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-400 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-primary-500/50">
                          <FaBolt className="text-white" />
                        </div>
                        <span className="text-sm font-semibold text-gray-300">
                          Potência
                        </span>
                      </div>
                      <span className="text-xl font-bold text-primary-400">
                        {projeto.potencia} kWp
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-yellow-400/10 backdrop-blur-sm rounded-lg border border-yellow-400/30 hover:border-yellow-400/50 transition-all">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-yellow-400/50">
                          <FaSolarPanel className="text-gray-900" />
                        </div>
                        <span className="text-sm font-semibold text-gray-300">
                          Módulos
                        </span>
                      </div>
                      <span className="text-xl font-bold text-yellow-400">
                        {projeto.modulos}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed text-sm">
                    Projeto <span className="text-yellow-400 font-semibold">{projeto.tipo.toLowerCase()}</span> com excelente aproveitamento solar e economia significativa na conta de energia.
                  </p>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-primary-500 to-yellow-400 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Resultados Comprovados */}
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

          <h3 className="relative z-10 text-3xl md:text-4xl font-bold text-center mb-12">
            🌟 <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Resultados Comprovados</span>
          </h3>

          <div className="relative z-10 grid md:grid-cols-4 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative text-center"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-xs font-semibold text-gray-300 mb-2 font-mono">[ ECONOMIA ANUAL ]</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  R$ {stats.economia.toLocaleString('pt-BR')}
                </motion.div>
                <div className="text-xs text-gray-300">Total gerado em economia</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative text-center"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-xs font-semibold text-gray-300 mb-2 font-mono">[ POTÊNCIA TOTAL ]</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {stats.potencia.toFixed(2)}
                </motion.div>
                <div className="text-xs text-gray-300">kWp instalados</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative text-center"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-xs font-semibold text-gray-300 mb-2 font-mono">[ MÓDULOS ]</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  {stats.modulos}
                </motion.div>
                <div className="text-xs text-gray-300">Painéis solares</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative text-center"
            >
              <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-xs font-semibold text-gray-300 mb-2 font-mono">[ CLIENTES ]</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-2"
                >
                  +{stats.clientes}
                </motion.div>
                <div className="text-xs text-gray-300">Clientes satisfeitos</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projetos

