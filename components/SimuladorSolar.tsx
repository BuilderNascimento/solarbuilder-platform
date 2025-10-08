'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCalculator, FaMapMarkerAlt, FaHome, FaUser, FaWhatsapp } from 'react-icons/fa'

interface FormData {
  contaLuz: string
  localizacao: string
  tipo: string
  nome: string
  whatsapp: string
}

const SimuladorSolar = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    contaLuz: '',
    localizacao: '',
    tipo: '',
    nome: '',
    whatsapp: '',
  })

  const [economia, setEconomia] = useState({
    mensal: 0,
    anual: 0,
    investimento: 0,
    retorno: 0,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const calcularEconomia = () => {
    const valor = parseFloat(formData.contaLuz) || 0
    const economiaMensal = valor * 0.7 // 70% de economia
    const economiaAnual = economiaMensal * 12
    const investimentoEstimado = economiaAnual * 5 // Payback de 5 anos
    
    setEconomia({
      mensal: economiaMensal,
      anual: economiaAnual,
      investimento: investimentoEstimado,
      retorno: 5,
    })
  }

  const nextStep = () => {
    if (step === 1 && formData.contaLuz && formData.localizacao && formData.tipo) {
      calcularEconomia()
      setStep(2)
    } else if (step === 2 && formData.nome && formData.whatsapp) {
      enviarWhatsApp()
    }
  }

  const prevStep = () => {
    setStep(step - 1)
  }

  const enviarWhatsApp = () => {
    const message = `🌞 *Simulação Nova Era*\n\n` +
      `📊 *Dados:*\n` +
      `💡 Conta de Luz: R$ ${formData.contaLuz}\n` +
      `📍 Localização: ${formData.localizacao}\n` +
      `🏠 Tipo: ${formData.tipo}\n` +
      `👤 Nome: ${formData.nome}\n` +
      `📱 WhatsApp: ${formData.whatsapp}\n\n` +
      `💰 *Economia Estimada:*\n` +
      `Mensal: R$ ${economia.mensal.toFixed(2)}\n` +
      `Anual: R$ ${economia.anual.toFixed(2)}\n\n` +
      `Gostaria de receber uma proposta personalizada!`

    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    
    // Reset
    setStep(3)
  }

  return (
    <section id="simulador" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-yellow-400 text-primary-900 px-4 py-2 rounded-full font-bold text-sm mb-4">
            💰 Simulador Gratuito
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simulador Solar
          </h2>
          <p className="text-xl text-gray-600">
            Descubra sua economia em 30 segundos
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Progress Bar */}
            <div className="bg-primary-600 h-2">
              <div
                className="bg-yellow-400 h-full transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>

            <div className="p-8 md:p-12">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Passo 1 de 3</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <FaCalculator className="inline mr-2" />
                        Conta de luz (R$) *
                      </label>
                      <input
                        type="number"
                        name="contaLuz"
                        value={formData.contaLuz}
                        onChange={handleInputChange}
                        placeholder="Ex: 350"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <FaMapMarkerAlt className="inline mr-2" />
                        Localização *
                      </label>
                      <input
                        type="text"
                        name="localizacao"
                        value={formData.localizacao}
                        onChange={handleInputChange}
                        placeholder="Ex: Garça - SP"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <FaHome className="inline mr-2" />
                        Tipo *
                      </label>
                      <select
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        required
                      >
                        <option value="">Selecione</option>
                        <option value="Residencial">Residencial</option>
                        <option value="Comercial">Comercial</option>
                        <option value="Rural">Rural</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={nextStep}
                    disabled={!formData.contaLuz || !formData.localizacao || !formData.tipo}
                    className="w-full mt-8 btn-yellow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continuar →
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Passo 2 de 3</h3>
                  
                  {/* Resultado da Simulação */}
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 mb-6 text-white">
                    <h4 className="text-2xl font-bold mb-6 text-center">🎉 Sua Economia Estimada</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                        <div className="text-sm opacity-90">Economia Mensal</div>
                        <div className="text-3xl font-bold text-yellow-400">
                          R$ {economia.mensal.toFixed(2)}
                        </div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                        <div className="text-sm opacity-90">Economia Anual</div>
                        <div className="text-3xl font-bold text-yellow-400">
                          R$ {economia.anual.toFixed(2)}
                        </div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                        <div className="text-sm opacity-90">Investimento Estimado</div>
                        <div className="text-2xl font-bold">
                          R$ {economia.investimento.toFixed(2)}
                        </div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                        <div className="text-sm opacity-90">Retorno do Investimento</div>
                        <div className="text-2xl font-bold">
                          {economia.retorno} anos
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <FaUser className="inline mr-2" />
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        <FaWhatsapp className="inline mr-2" />
                        WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        placeholder="(00) 00000-0000"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={prevStep}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
                    >
                      ← Voltar
                    </button>
                    <button
                      onClick={nextStep}
                      disabled={!formData.nome || !formData.whatsapp}
                      className="flex-1 btn-yellow disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      🚀 Quero Minha Economia Agora
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Simulação Enviada!
                  </h3>
                  <p className="text-xl text-gray-600 mb-8">
                    Em breve entraremos em contato via WhatsApp com uma proposta personalizada!
                  </p>
                  <button
                    onClick={() => {
                      setStep(1)
                      setFormData({
                        contaLuz: '',
                        localizacao: '',
                        tipo: '',
                        nome: '',
                        whatsapp: '',
                      })
                    }}
                    className="btn-primary"
                  >
                    Fazer Nova Simulação
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SimuladorSolar

