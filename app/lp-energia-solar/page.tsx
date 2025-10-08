'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSolarPanel, FaWhatsapp, FaCheck, FaBolt, FaMoneyBillWave, FaShieldAlt, FaClock, FaChartLine, FaStar } from 'react-icons/fa'

export default function LPEnergiaSolar() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    contaLuz: '',
    cidade: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const message = `🌞 *NOVO LEAD - ENERGIA SOLAR*\n\n` +
      `👤 Nome: ${formData.nome}\n` +
      `📱 Telefone: ${formData.telefone}\n` +
      `📧 Email: ${formData.email}\n` +
      `💡 Conta de Luz: R$ ${formData.contaLuz}\n` +
      `📍 Cidade: ${formData.cidade}\n\n` +
      `Origem: Landing Page Energia Solar`

    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const beneficios = [
    { icon: FaMoneyBillWave, titulo: 'Economia de até 70%', desc: 'na conta de luz' },
    { icon: FaShieldAlt, titulo: '25 anos de garantia', desc: 'nos painéis solares' },
    { icon: FaClock, titulo: 'Retorno em 5-6 anos', desc: 'do investimento' },
    { icon: FaChartLine, titulo: 'Valorização do imóvel', desc: 'até 30% a mais' },
  ]

  const depoimentos = [
    {
      nome: 'Carlos M.',
      texto: 'Reduzi minha conta em 65%! Melhor investimento que já fiz.',
      economia: 'R$ 450/mês',
    },
    {
      nome: 'Mariana R.',
      texto: 'Instalação rápida e profissional. Recomendo!',
      economia: 'R$ 320/mês',
    },
    {
      nome: 'João P.',
      texto: 'Suporte excelente. Já estou economizando muito!',
      economia: 'R$ 580/mês',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Barra de Urgência */}
      <div className="bg-yellow-400 text-gray-900 py-3 px-4 text-center font-bold text-xs sm:text-sm md:text-base shadow-lg">
        ⚡ OFERTA LIMITADA: Instalação GRATUITA! 🎁
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 animate-float">
            <FaSolarPanel className="text-yellow-400 text-6xl" />
          </div>
          <div className="absolute bottom-10 right-10 animate-float" style={{ animationDelay: '1s' }}>
            <FaBolt className="text-yellow-400 text-6xl" />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Conteúdo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-yellow-400 text-primary-900 px-4 py-2 rounded-full font-bold text-sm mb-6">
                ⚡ Mais de 100 projetos realizados
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Reduza até <span className="text-yellow-400">70%</span> da Sua Conta de Luz
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Energia solar com <strong>INSTALAÇÃO GRATUITA</strong> e economia garantida desde o primeiro mês!
              </p>

              <ul className="space-y-4 mb-8">
                {['Economia de até 70% na conta', 'Instalação profissional inclusa', '25 anos de garantia', 'Financiamento facilitado'].map((item, i) => (
                  <li key={i} className="flex items-center text-lg">
                    <FaCheck className="text-yellow-400 mr-3 flex-shrink-0 text-xl" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex items-center space-x-4">
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <span className="text-sm">(4.9/5 - 100+ avaliações)</span>
              </div>
            </motion.div>

            {/* Formulário */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">🎁</div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    Ganhe uma Simulação Gratuita
                  </h2>
                  <p className="text-gray-600">
                    Descubra quanto você vai economizar em 30 segundos
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    placeholder="Seu nome completo *"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  />

                  <input
                    type="tel"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="WhatsApp (00) 00000-0000 *"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Seu melhor e-mail *"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  />

                  <input
                    type="number"
                    name="contaLuz"
                    value={formData.contaLuz}
                    onChange={handleInputChange}
                    placeholder="Valor da conta de luz (R$) *"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  />

                  <input
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    placeholder="Sua cidade *"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  />

                  <button
                    type="submit"
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
                  >
                    🚀 QUERO ECONOMIZAR AGORA!
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    🔒 Seus dados estão seguros. Não fazemos spam.
                  </p>
                </form>

                <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                  <p className="text-sm text-gray-600 mb-3">Ou fale conosco agora:</p>
                  <a
                    href="https://wa.me/5514998205972?text=Quero%20saber%20mais%20sobre%20energia%20solar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <FaWhatsapp className="mr-2 text-xl" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Por Que Escolher Energia Solar?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beneficios.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-3xl text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.titulo}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            O Que Nossos Clientes Dizem
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {depoimentos.map((depoimento, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-lg">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{depoimento.texto}"</p>
                <div className="font-bold text-gray-900">{depoimento.nome}</div>
                <div className="text-green-600 font-bold">Economiza {depoimento.economia}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Não Perca Esta Oportunidade!
          </h2>
          <p className="text-xl md:text-2xl mb-8">
            Instalação GRATUITA válida apenas até o fim do mês
          </p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-12 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
          >
            🎁 GARANTIR MINHA VAGA AGORA
          </a>
        </div>
      </section>

      {/* Footer Simples */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2024 Nova Era Energia Solar</p>
          <p className="text-sm text-gray-400">
            (14) 9 9820-5972 | novaera.solar.projetos@gmail.com
          </p>
        </div>
      </footer>

      {/* WhatsApp Flutuante */}
      <a
        href="https://wa.me/5514998205972?text=Quero%20saber%20mais%20sobre%20energia%20solar"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse"
      >
        <FaWhatsapp className="text-4xl" />
      </a>
    </div>
  )
}

