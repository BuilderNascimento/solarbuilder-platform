'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaBolt, FaRoad, FaWeight, FaDollarSign, FaLeaf } from 'react-icons/fa'

const MobilidadeEletrica = () => {
  const produtos = [
    {
      nome: 'Patinete Elétrico WX-01',
      preco: 1299,
      autonomia: '25km',
      velocidade: '25km/h',
      peso: '12kg',
      imagem: '/projetos/patinete-wx01.png',
    },
    {
      nome: 'Bike Elétrica WX-03',
      preco: 2499,
      autonomia: '50km',
      velocidade: '35km/h',
      caracteristica: 'Bateria removível',
      imagem: '/projetos/bike-wx03.png',
    },
    {
      nome: 'Scooter WX-05',
      preco: 3299,
      autonomia: '60km',
      velocidade: '45km/h',
      caracteristica: 'Duplo assento',
      imagem: '/projetos/scooter-wx05.png',
    },
    {
      nome: 'Scooter WX-10',
      preco: 4999,
      autonomia: '80km',
      velocidade: '60km/h',
      caracteristica: 'Sistema GPS',
      imagem: '/projetos/scooter-wx10.png',
    },
  ]

  const handleWhatsApp = (produto: any) => {
    const message = `🛴 Olá! Tenho interesse no ${produto.nome} - R$ ${produto.preco.toLocaleString('pt-BR')}`
    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <section id="mobilidade" className="section-padding bg-gradient-to-b from-gray-900 via-green-900/20 to-gray-900 relative overflow-hidden">
      {/* Grid Tech Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.2) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(34, 197, 94, 0.2) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-green-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-green-500/50">
            <FaLeaf className="text-lg" />
            MOBILIDADE ELÉTRICA
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Mobilidade <span className="bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent">Elétrica</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Complete sua transição para energia limpa com nossos <span className="text-green-400 font-semibold">veículos elétricos</span> de última geração.
          </p>
        </motion.div>

        {/* Grid de Produtos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {produtos.map((produto, index) => (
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
                className="relative bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl"
              >
                {/* Glassmorphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-primary-500/10 rounded-3xl"></div>
                
                {/* Neon Border Effect on Hover */}
                <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(34,197,94,0)] group-hover:shadow-[inset_0_0_60px_rgba(34,197,94,0.2)] transition-all duration-500"></div>

                {/* Imagem */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                  <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                  
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full font-bold text-xs shadow-lg shadow-green-500/50">
                    NOVO
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold text-white mb-4 min-h-[3rem]">
                    {produto.nome}
                  </h3>

                  {/* Especificações */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between p-2 bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all">
                      <span className="flex items-center text-gray-300 text-sm">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-primary-500/50">
                          <FaRoad className="text-white text-xs" />
                        </div>
                        Autonomia
                      </span>
                      <span className="font-bold text-green-400">{produto.autonomia}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all">
                      <span className="flex items-center text-gray-300 text-sm">
                        <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-yellow-400/50">
                          <FaBolt className="text-gray-900 text-xs" />
                        </div>
                        Velocidade
                      </span>
                      <span className="font-bold text-yellow-400">{produto.velocidade}</span>
                    </div>
                    {produto.peso && (
                      <div className="flex items-center justify-between p-2 bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all">
                        <span className="flex items-center text-gray-300 text-sm">
                          <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center mr-2 shadow-lg">
                            <FaWeight className="text-white text-xs" />
                          </div>
                          Peso
                        </span>
                        <span className="font-bold text-gray-300">{produto.peso}</span>
                      </div>
                    )}
                    {produto.caracteristica && (
                      <div className="text-sm text-center bg-green-500/10 text-green-400 py-2 rounded-lg font-semibold border border-green-500/30">
                        ✨ {produto.caracteristica}
                      </div>
                    )}
                  </div>

                  {/* Preço */}
                  <div className="mb-4 text-center">
                    <div className="text-xs text-gray-400 mb-1">A PARTIR DE</div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent">
                      R$ {produto.preco.toLocaleString('pt-BR')}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">ou 12x sem juros</div>
                  </div>

                  {/* Botão */}
                  <motion.button
                    onClick={() => handleWhatsApp(produto)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/50 hover:shadow-green-500/80"
                  >
                    🛒 Quero este produto
                  </motion.button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-green-500 to-green-600 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MobilidadeEletrica

