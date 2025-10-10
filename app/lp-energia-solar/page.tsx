'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSolarPanel, FaWhatsapp, FaCheck, FaBolt, FaMoneyBillWave, FaShieldAlt, FaClock, FaChartLine, FaStar } from 'react-icons/fa'
import { saveLead } from '@/lib/firebaseService'

export default function LPEnergiaSolar() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    contaLuz: '',
    cidade: '',
    tipo: 'Residencial',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Salvar no Firebase primeiro
      const leadData = {
        contaLuz: formData.contaLuz,
        localizacao: formData.cidade,
        tipo: formData.tipo,
        nome: formData.nome,
        whatsapp: formData.telefone,
        email: formData.email,
        economyPerMonth: 0, // LP não tem cálculo
        economyPerYear: 0,
        investmentReturn: 0,
        co2Reduction: 0,
        treesEquivalent: 0,
        source: 'Landing Page Energia Solar'
      }
      
      await saveLead(leadData)
      
      // Depois enviar para WhatsApp
      const message = `🌞 *NOVO LEAD - ENERGIA SOLAR*\n\n` +
        `👤 Nome: ${formData.nome}\n` +
        `📱 Telefone: ${formData.telefone}\n` +
        `📧 Email: ${formData.email}\n` +
        `💡 Conta de Luz: R$ ${formData.contaLuz}\n` +
        `📍 Cidade: ${formData.cidade}\n` +
        `🏠 Tipo: ${formData.tipo}\n\n` +
        `Origem: Landing Page Energia Solar`

      const whatsappNumber = '5514998205972'
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
      window.open(url, '_blank')
      
      // Reset form
      setFormData({
        nome: '',
        telefone: '',
        email: '',
        contaLuz: '',
        cidade: '',
        tipo: 'Residencial',
      })
      
    } catch (error) {
      console.error('Erro ao salvar lead:', error)
    } finally {
      setIsSubmitting(false)
    }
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
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 text-center font-bold text-xs sm:text-sm md:text-base shadow-lg animate-pulse">
        🚨 ATENÇÃO: ÚLTIMOS 3 DIAS para instalação GRATUITA! Oferta expira em breve! ⏰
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
              <div className="inline-block bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm mb-6 animate-pulse">
                🚨 APENAS 3 DIAS RESTANTES! ⏰
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Descubra Como <span className="text-yellow-400">MILHARES</span> de Pessoas Já <span className="text-yellow-400">ECONOMIZAM 70%</span> na Conta de Luz
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                <strong>MÉTODO COMPROVADO:</strong> Energia solar que se paga sozinha em 5 anos e ainda <span className="text-yellow-400 font-bold">valoriza seu imóvel!</span>
              </p>

              <ul className="space-y-4 mb-8">
                {['Economia de até 70% na conta', 'Instalação profissional inclusa', '25 anos de garantia', 'Financiamento facilitado'].map((item, i) => (
                  <li key={i} className="flex items-center text-lg">
                    <FaCheck className="text-yellow-400 mr-3 flex-shrink-0 text-xl" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex items-center space-x-4 mb-6">
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <FaStar className="text-yellow-400 text-2xl" />
                <span className="text-sm">(4.9/5 - 500+ avaliações)</span>
              </div>

              <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4 mb-6">
                <p className="text-green-400 font-bold text-center">
                  ✅ <strong>+2.500 clientes satisfeitos</strong> | ✅ <strong>R$ 15 milhões economizados</strong> | ✅ <strong>99% de aprovação</strong>
                </p>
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
                  <div className="text-4xl mb-3">💰</div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    SIMULAÇÃO EXCLUSIVA: Descubra Quanto Você Pode ECONOMIZAR
                  </h2>
                  <p className="text-gray-600 font-semibold">
                    ⚡ Em 30 segundos você descobre quanto dinheiro está perdendo TODO MÊS!
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-3">
                    <p className="text-red-700 text-sm font-bold">
                      ⚠️ APENAS para os próximos 50 interessados - Vagas limitadas!
                    </p>
                  </div>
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

                  <select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-gray-900"
                  >
                    <option value="Residencial">🏠 Residencial</option>
                    <option value="Comercial">🏢 Comercial</option>
                    <option value="Rural">🚜 Rural</option>
                    <option value="Industrial">🏭 Industrial</option>
                  </select>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 mr-2"></div>
                        Processando...
                      </span>
                    ) : (
                      '🚀 QUERO ECONOMIZAR AGORA!'
                    )}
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
          <p className="mb-2">© 2025 Nova Era Energia Solar</p>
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

