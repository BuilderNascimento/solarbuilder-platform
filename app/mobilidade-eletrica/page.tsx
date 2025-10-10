'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaBolt, FaWhatsapp, FaCheck, FaLeaf, FaMoneyBillWave, FaRoad, FaStar, FaClock } from 'react-icons/fa'

export default function LPMobilidade() {
  const [produtoSelecionado, setProdutoSelecionado] = useState('')

  const produtos = [
    {
      nome: 'Moto Elétrica WX-03',
      preco: 6399,
      parcela: 533,
      autonomia: '50km',
      velocidade: '35km/h',
      destaque: 'Mais Vendido',
      cor: 'green',
      imagem: '/projetos/wx03.png',
    },
    {
      nome: 'Moto Elétrica WX-05',
      preco: 12990,
      parcela: 1083,
      autonomia: '60km',
      velocidade: '45km/h',
      destaque: 'Melhor Custo-Benefício',
      cor: 'blue',
      imagem: '/projetos/wx05.png',
    },
    {
      nome: 'Moto Elétrica WX-11',
      preco: 12490,
      parcela: 1041,
      autonomia: '80km',
      velocidade: '60km/h',
      destaque: 'Top de Linha',
      cor: 'purple',
      imagem: '/projetos/wx11.png',
    },
  ]

  const handleWhatsApp = (produto: any) => {
    const message = `🏍️ *INTERESSE EM MOBILIDADE ELÉTRICA*\n\n` +
      `Produto: ${produto.nome}\n` +
      `Preço: R$ ${produto.preco.toLocaleString('pt-BR')}\n` +
      `Parcela: 12x R$ ${produto.parcela.toLocaleString('pt-BR')}\n\n` +
      `Gostaria de mais informações!`

    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const beneficios = [
    { icon: FaMoneyBillWave, titulo: 'Economia de até 90%', desc: 'em combustível' },
    { icon: FaLeaf, titulo: '100% Sustentável', desc: 'Zero emissões' },
    { icon: FaClock, titulo: 'Manutenção mínima', desc: 'Baixo custo operacional' },
    { icon: FaRoad, titulo: 'Grande autonomia', desc: 'Até 80km por carga' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Barra de Urgência */}
      <div className="bg-green-500 text-white py-3 px-4 text-center font-bold text-xs sm:text-sm md:text-base shadow-lg">
        ⚡ 12x SEM JUROS + CONDIÇÃO ESPECIAL À VISTA! 🎁
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 animate-float text-8xl">🛴</div>
          <div className="absolute bottom-10 right-10 animate-float text-8xl" style={{ animationDelay: '1s' }}>⚡</div>
        </div>

        <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm mb-6">
              🌱 Mobilidade Sustentável
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Veículos Elétricos
              <span className="block text-green-400">Sem Juros</span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Economize até <strong className="text-green-400">90% em combustível</strong> com nossos veículos elétricos de última geração!
            </p>

            <ul className="inline-block text-left space-y-3 mb-8">
              {['Parcele em até 12x sem juros', 'Condição especial à vista', 'Garantia de 1 ano', 'Entrega rápida'].map((item, i) => (
                <li key={i} className="flex items-center text-lg">
                  <FaCheck className="text-green-400 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-center space-x-4 mb-8">
              <FaStar className="text-yellow-400 text-2xl" />
              <FaStar className="text-yellow-400 text-2xl" />
              <FaStar className="text-yellow-400 text-2xl" />
              <FaStar className="text-yellow-400 text-2xl" />
              <FaStar className="text-yellow-400 text-2xl" />
              <span className="text-sm">(4.8/5 - 200+ clientes)</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Produtos */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Escolha Seu Veículo Elétrico
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {produtos.map((produto, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              >
                {/* Badge */}
                <div className={`bg-${produto.cor}-400 text-gray-900 py-2 px-4 text-center font-bold text-sm`}>
                  ⭐ {produto.destaque}
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <div className="flex justify-center mb-4">
                    <Image 
                      src={produto.imagem} 
                      alt={produto.nome} 
                      width={120} 
                      height={120}
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center min-h-[3rem]">
                    {produto.nome}
                  </h3>

                  {/* Especificações */}
                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Autonomia:</span>
                      <span className="font-bold text-gray-900">{produto.autonomia}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Velocidade:</span>
                      <span className="font-bold text-gray-900">{produto.velocidade}</span>
                    </div>
                  </div>

                  {/* Preço */}
                  <div className="mb-6 text-center">
                    <div className="text-sm text-gray-600 mb-1">12x de</div>
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      R$ {produto.parcela.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className="text-sm text-gray-600">
                      ou R$ {produto.preco.toLocaleString('pt-BR')} à vista
                    </div>
                  </div>

                  {/* Botão */}
                  <button
                    onClick={() => handleWhatsApp(produto)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <FaWhatsapp className="inline mr-2" />
                    Comprar Agora
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Por Que Escolher Mobilidade Elétrica?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {beneficios.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-3xl text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.titulo}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparativo */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Combustível vs. Elétrico
          </h2>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Combustível */}
              <div className="p-8 bg-red-50">
                <div className="text-4xl text-center mb-4">⛽</div>
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">Combustível</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-700">
                    <span className="text-red-500 mr-2">✗</span>
                    Custo de R$ 300+/mês
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-red-500 mr-2">✗</span>
                    Manutenção cara
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-red-500 mr-2">✗</span>
                    Poluente
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-red-500 mr-2">✗</span>
                    Ruidoso
                  </li>
                </ul>
              </div>

              {/* Elétrico */}
              <div className="p-8 bg-green-50">
                <div className="text-4xl text-center mb-4">⚡</div>
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">Elétrico</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    Custo de R$ 30/mês
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    Manutenção mínima
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    Zero emissões
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    Silencioso
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-green-500 text-white p-6 text-center">
              <p className="text-2xl font-bold">
                💰 Economize até R$ 3.240 por ano!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Aproveite as Condições Especiais!
          </h2>
          <p className="text-xl md:text-2xl mb-8">
            Parcele em até 12x sem juros ou condição especial à vista
          </p>
          <a
            href="https://wa.me/5514998205972?text=Quero%20comprar%20um%20veículo%20elétrico"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white hover:bg-gray-100 text-green-600 font-bold py-4 px-12 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
          >
            <FaWhatsapp className="inline mr-2 text-2xl" />
            COMPRAR AGORA
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2025 Nova Era Mobilidade Elétrica</p>
          <p className="text-sm text-gray-400">
            (14) 9 9820-5972 | novaera.solar.projetos@gmail.com
          </p>
        </div>
      </footer>

      {/* WhatsApp Flutuante */}
      <a
        href="https://wa.me/5514998205972?text=Quero%20comprar%20um%20veículo%20elétrico"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse"
      >
        <FaWhatsapp className="text-4xl" />
      </a>
    </div>
  )
}

