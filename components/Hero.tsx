'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaCheckCircle, FaSpinner } from 'react-icons/fa'
import { saveLead, formatLeadData } from '@/lib/firebaseService'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [calculatedResults, setCalculatedResults] = useState({
    economyPerMonth: 0,
    economyPerYear: 0,
    investmentReturn: 0,
    co2Reduction: 0,
    treesEquivalent: 0,
  })
  
  const [formData, setFormData] = useState({
    contaLuz: '',
    localizacao: '',
    tipo: '',
    nome: '',
    whatsapp: '',
    email: '',
  })

  const [errors, setErrors] = useState({
    contaLuz: '',
    localizacao: '',
    tipo: '',
    nome: '',
    whatsapp: '',
    email: '',
  })

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
      title: 'PLACAS SOLARES VERTICAL',
      subtitle: 'ECONOMIZE ATÉ 95% NA SUA CONTA DE LUZ.',
      badge: 'KIT COMPLETO'
    },
    {
      image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=1200&q=80',
      title: 'ENERGIA LIMPA',
      subtitle: '25 ANOS DE GARANTIA E ECONOMIA.',
      badge: 'SUSTENTÁVEL'
    },
    {
      image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1200&q=80',
      title: 'INSTALAÇÃO PROFISSIONAL',
      subtitle: 'EQUIPE ESPECIALIZADA E CERTIFICADA.',
      badge: 'QUALIDADE'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  // Máscara de telefone
  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length <= 11) {
      return cleaned
        .replace(/^(\d{2})(\d)/g, '($1) $2')
        .replace(/(\d)(\d{4})$/, '$1-$2')
    }
    return value.slice(0, 15)
  }

  // Validação de campos
  const validateField = (name: string, value: string) => {
    let error = ''
    
    switch (name) {
      case 'contaLuz':
        if (!value || parseFloat(value) < 50) {
          error = 'Valor mínimo: R$ 50'
        } else if (parseFloat(value) > 50000) {
          error = 'Valor muito alto. Entre em contato direto.'
        }
        break
      case 'localizacao':
        if (value.length < 3) {
          error = 'Digite sua cidade/estado'
        }
        break
      case 'tipo':
        if (!value) {
          error = 'Selecione o tipo'
        }
        break
      case 'nome':
        if (value.length < 3) {
          error = 'Nome muito curto'
        }
        break
      case 'whatsapp':
        const cleaned = value.replace(/\D/g, '')
        if (cleaned.length < 10 || cleaned.length > 11) {
          error = 'WhatsApp inválido'
        }
        break
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (value && !emailRegex.test(value)) {
          error = 'Email inválido'
        }
        break
    }
    
    setErrors(prev => ({ ...prev, [name]: error }))
    return !error
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    let formattedValue = value
    if (name === 'whatsapp') {
      formattedValue = formatPhone(value)
    }
    
    setFormData({
      ...formData,
      [name]: formattedValue,
    })
    
    validateField(name, formattedValue)
    
    // Atualizar step automaticamente
    if (name === 'contaLuz' && value) setCurrentStep(2)
    if (name === 'tipo' && value) setCurrentStep(3)
  }

  // Cálculo real da economia com precisão técnica
  const calculateEconomy = () => {
    const valorConta = parseFloat(formData.contaLuz)
    const localizacao = formData.localizacao
    const tipo = formData.tipo
    
    // ============================
    // 1. TARIFAS REAIS POR ESTADO
    // ============================
    const tarifas: { [key: string]: number } = {
      // Região Sul (tarifas mais altas)
      'RS': 0.85, 'SC': 0.82, 'PR': 0.79,
      // Região Sudeste
      'SP': 0.75, 'RJ': 0.88, 'MG': 0.76, 'ES': 0.73,
      // Região Centro-Oeste
      'GO': 0.68, 'MT': 0.72, 'MS': 0.71, 'DF': 0.77,
      // Região Nordeste (tarifas intermediárias)
      'BA': 0.67, 'CE': 0.70, 'PE': 0.73, 'RN': 0.72, 'PB': 0.68, 
      'AL': 0.69, 'SE': 0.71, 'MA': 0.66, 'PI': 0.68,
      // Região Norte
      'AM': 0.64, 'PA': 0.65, 'RO': 0.63, 'AC': 0.66, 
      'RR': 0.69, 'AP': 0.67, 'TO': 0.70,
    }
    
    // Detectar UF da localização (últimas 2 letras ou buscar sigla)
    let tarifaKwh = 0.75 // tarifa padrão
    for (const [uf, tarifa] of Object.entries(tarifas)) {
      if (localizacao.toUpperCase().includes(uf)) {
        tarifaKwh = tarifa
        break
      }
    }
    
    // ============================
    // 2. HSP (HORAS DE SOL PICO) POR REGIÃO
    // ============================
    const hspRegiao: { [key: string]: number } = {
      // Região Nordeste (maior irradiação do Brasil)
      'BA': 5.8, 'CE': 5.9, 'PE': 5.7, 'RN': 5.9, 'PB': 5.8,
      'AL': 5.7, 'SE': 5.7, 'MA': 5.5, 'PI': 5.8,
      // Região Centro-Oeste (alta irradiação)
      'GO': 5.5, 'MT': 5.4, 'MS': 5.3, 'DF': 5.5,
      // Região Sudeste
      'SP': 5.2, 'MG': 5.4, 'RJ': 5.0, 'ES': 5.3,
      // Região Sul (menor irradiação)
      'PR': 4.8, 'SC': 4.5, 'RS': 4.7,
      // Região Norte
      'AM': 4.6, 'PA': 5.0, 'RO': 5.1, 'AC': 4.9,
      'RR': 5.2, 'AP': 5.0, 'TO': 5.4,
    }
    
    let hsp = 5.0 // média Brasil
    for (const [uf, valor] of Object.entries(hspRegiao)) {
      if (localizacao.toUpperCase().includes(uf)) {
        hsp = valor
        break
      }
    }
    
    // ============================
    // 3. TAXA MÍNIMA DE DISPONIBILIDADE
    // ============================
    const taxaMinima = tipo === 'Residencial' ? 30 : 
                       tipo === 'Comercial' ? 100 : 
                       tipo === 'Rural' ? 100 : 
                       tipo === 'Industrial' ? 100 : 30
    
    const taxaMinimaReais = taxaMinima * tarifaKwh
    
    // ============================
    // 4. CONSUMO E GERAÇÃO NECESSÁRIA
    // ============================
    // Consumo mensal em kWh (baseado na conta)
    const consumoMensalKwh = valorConta / tarifaKwh
    
    // Geração mensal necessária (considerando taxa mínima)
    const geracaoNecessariaKwh = Math.max(consumoMensalKwh - taxaMinima, 0)
    
    // ============================
    // 5. DIMENSIONAMENTO DO SISTEMA
    // ============================
    // Geração diária necessária
    const geracaoDiariaKwh = geracaoNecessariaKwh / 30
    
    // Potência do sistema (kWp) considerando perdas de 20%
    const perdas = 0.80 // 80% de eficiência (20% de perdas)
    const potenciaKwp = geracaoDiariaKwh / (hsp * perdas)
    
    // Número de módulos de 570W
    const potenciaModuloKw = 0.570
    const numeroModulos = Math.ceil(potenciaKwp / potenciaModuloKw)
    
    // Potência real instalada
    const potenciaRealKwp = numeroModulos * potenciaModuloKw
    
    // ============================
    // 6. ECONOMIA REAL
    // ============================
    // Geração mensal real do sistema
    const geracaoMensalReal = potenciaRealKwp * hsp * 30 * perdas
    
    // Economia em kWh (limitada pelo consumo atual)
    const economiaKwhMensal = Math.min(geracaoMensalReal, consumoMensalKwh - taxaMinima)
    
    // Economia mensal em R$ (menos a taxa mínima)
    const economyPerMonth = economiaKwhMensal * tarifaKwh
    
    // Economia anual
    const economyPerYear = economyPerMonth * 12
    
    // ============================
    // 7. INVESTIMENTO E PAYBACK
    // ============================
    // Custo por kWp instalado (varia por tipo)
    const custoPorKwp = tipo === 'Residencial' ? 4500 : 
                        tipo === 'Comercial' ? 4200 : 
                        tipo === 'Rural' ? 4000 : 
                        tipo === 'Industrial' ? 3800 : 4500
    
    const investimentoTotal = potenciaRealKwp * custoPorKwp
    
    // Tempo de retorno em anos (considerando reajuste médio de 7% ao ano)
    const economiaComReajuste = economyPerYear * 1.035 // média dos primeiros anos
    const investmentReturn = investimentoTotal / economiaComReajuste
    
    // ============================
    // 8. IMPACTO AMBIENTAL
    // ============================
    // CO2 evitado (0.0817 kg CO2 por kWh - fator oficial ONS 2024)
    const geracaoAnualKwh = geracaoMensalReal * 12
    const co2Reduction = geracaoAnualKwh * 0.0817
    
    // Árvores equivalentes (1 árvore absorve ~21kg CO2/ano)
    const treesEquivalent = Math.ceil(co2Reduction / 21)
    
    // ============================
    // RESULTADOS
    // ============================
    setCalculatedResults({
      economyPerMonth,
      economyPerYear,
      investmentReturn,
      co2Reduction,
      treesEquivalent,
    })
    
    setShowResults(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar todos os campos
    const isValid = Object.keys(formData).every(key => {
      if (key === 'email') return true // Email é opcional
      return validateField(key, formData[key as keyof typeof formData])
    })
    
    if (!isValid) {
      return
    }
    
    setIsSubmitting(true)
    
    // Calcular economia primeiro
    const valorConta = parseFloat(formData.contaLuz)
    
    const economyPerMonth = valorConta * 0.70
    const economyPerYear = economyPerMonth * 12
    const estimatedInvestment = valorConta * 40
    const investmentReturn = estimatedInvestment / economyPerYear
    const avgKwhPerMonth = valorConta / 0.75
    const co2Reduction = avgKwhPerMonth * 12 * 0.5
    const treesEquivalent = Math.ceil(co2Reduction / 20)
    
    const results = {
      economyPerMonth,
      economyPerYear,
      investmentReturn,
      co2Reduction,
      treesEquivalent,
    }
    
    setCalculatedResults(results)
    setIsSubmitting(false)
    setShowResults(true)
    
    // Tentar salvar lead no Firebase em background (não bloqueia a UI)
    try {
      const leadData = formatLeadData(formData, results, 'calculadora-hero')
      const leadId = await saveLead(leadData)
      console.log('✅ Lead capturado com sucesso! ID:', leadId)
    } catch (error) {
      console.error('⚠️ Erro ao salvar lead no Firebase:', error)
      console.log('ℹ️ Resultados exibidos, mas lead não foi salvo no Firebase')
    }
  }

  const sendToWhatsApp = () => {
    const message = `🌞 *Simulação Nova Era - LEAD QUALIFICADO*\n\n` +
      `📊 *Dados do Cliente:*\n` +
      `👤 Nome: ${formData.nome}\n` +
      `📱 WhatsApp: ${formData.whatsapp}\n` +
      `📧 Email: ${formData.email || 'Não informado'}\n` +
      `📍 Localização: ${formData.localizacao}\n` +
      `🏠 Tipo: ${formData.tipo}\n\n` +
      `💡 *Conta Atual:* R$ ${parseFloat(formData.contaLuz).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n` +
      `💰 *Economia Calculada:*\n` +
      `📉 Por mês: R$ ${calculatedResults.economyPerMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n` +
      `📅 Por ano: R$ ${calculatedResults.economyPerYear.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n` +
      `⏱️ Retorno: ${calculatedResults.investmentReturn.toFixed(1)} anos\n` +
      `🌳 Impacto: ${calculatedResults.treesEquivalent} árvores\n\n` +
      `✅ Cliente interessado em proposta personalizada!`

    const whatsappNumber = '5514998205972'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    
    // Reset form
    setTimeout(() => {
      setShowResults(false)
      setFormData({
        contaLuz: '',
        localizacao: '',
        tipo: '',
        nome: '',
        whatsapp: '',
        email: '',
      })
      setCurrentStep(1)
    }, 2000)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 bg-gray-900">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl py-8">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          
          {/* Carrossel à Esquerda */}
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay com texto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <div className="inline-block bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-bold text-sm mb-4">
                        {slides[currentSlide].badge}
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold mb-2">
                        {slides[currentSlide].title}
                      </h2>
                      <p className="text-lg md:text-xl text-gray-200">
                        {slides[currentSlide].subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Botões de navegação */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 z-10"
              >
                <FaChevronLeft className="text-xl" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 z-10"
              >
                <FaChevronRight className="text-xl" />
              </button>

              {/* Indicadores */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-yellow-400 w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Texto abaixo do carrossel */}
            <div className="mt-4 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Energia Solar – <span className="text-yellow-400">Reduza até 70%</span> da sua conta de luz
              </h1>
              <p className="text-base text-gray-300">
                Gere sua própria energia limpa e sustentável. Economia garantida desde o primeiro mês.
              </p>
            </div>
          </div>

          {/* Calculadora à Direita */}
          <div className="lg:pl-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-primary-700 to-primary-900 rounded-2xl shadow-2xl p-6"
            >
              <div className="text-center mb-4">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                  Simulador Solar
                </h3>
                <p className="text-sm text-primary-100">
                  Descubra sua economia em 30 segundos
                </p>
                <div className="flex justify-center items-center gap-2 mt-3">
                  <div className={`w-2 h-2 rounded-full ${currentStep >= 1 ? 'bg-yellow-400' : 'bg-white/30'} transition-colors`}></div>
                  <div className={`w-2 h-2 rounded-full ${currentStep >= 2 ? 'bg-yellow-400' : 'bg-white/30'} transition-colors`}></div>
                  <div className={`w-2 h-2 rounded-full ${currentStep >= 3 ? 'bg-yellow-400' : 'bg-white/30'} transition-colors`}></div>
                  <span className="text-xs text-white ml-2">Passo {currentStep} de 3</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-white text-xs font-semibold mb-1">
                    💡 Valor da conta de luz (R$) *
                  </label>
                  <input
                    type="number"
                    name="contaLuz"
                    value={formData.contaLuz}
                    onChange={handleInputChange}
                    placeholder="350"
                    min="50"
                    max="50000"
                    step="0.01"
                    required
                    className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.contaLuz ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm placeholder-white/50 focus:border-yellow-400 focus:outline-none transition-colors`}
                  />
                  {errors.contaLuz && (
                    <p className="text-red-400 text-xs mt-1">{errors.contaLuz}</p>
                  )}
                  {formData.contaLuz && !errors.contaLuz && (
                    <p className="text-green-400 text-xs mt-1 flex items-center gap-1">
                      <FaCheckCircle className="text-xs" /> Ótimo!
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-white text-xs font-semibold mb-1">
                      📍 Cidade/Estado *
                    </label>
                    <input
                      type="text"
                      name="localizacao"
                      value={formData.localizacao}
                      onChange={handleInputChange}
                      placeholder="Garça/SP"
                      required
                      className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.localizacao ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm placeholder-white/50 focus:border-yellow-400 focus:outline-none transition-colors`}
                    />
                    {errors.localizacao && (
                      <p className="text-red-400 text-xs mt-1">{errors.localizacao}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white text-xs font-semibold mb-1">
                      🏠 Tipo *
                    </label>
                    <select
                      name="tipo"
                      value={formData.tipo}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.tipo ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm focus:border-yellow-400 focus:outline-none transition-colors`}
                    >
                      <option value="" className="text-gray-900">Selecione</option>
                      <option value="Residencial" className="text-gray-900">Residencial</option>
                      <option value="Comercial" className="text-gray-900">Comercial</option>
                      <option value="Rural" className="text-gray-900">Rural</option>
                      <option value="Industrial" className="text-gray-900">Industrial</option>
                    </select>
                    {errors.tipo && (
                      <p className="text-red-400 text-xs mt-1">{errors.tipo}</p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/20">
                  <p className="text-white text-xs font-semibold mb-3 text-center">
                    📋 Seus dados:
                  </p>
                </div>

                <div>
                  <label className="block text-white text-xs font-semibold mb-1">
                    👤 Nome completo *
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    placeholder="Seu nome"
                    required
                    className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.nome ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm placeholder-white/50 focus:border-yellow-400 focus:outline-none transition-colors`}
                  />
                  {errors.nome && (
                    <p className="text-red-400 text-xs mt-1">{errors.nome}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-white text-xs font-semibold mb-1">
                      📱 WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="(14) 99999-9999"
                      maxLength={15}
                      required
                      className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.whatsapp ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm placeholder-white/50 focus:border-yellow-400 focus:outline-none transition-colors`}
                    />
                    {errors.whatsapp && (
                      <p className="text-red-400 text-xs mt-1">{errors.whatsapp}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-white text-xs font-semibold mb-1">
                      📧 Email (opcional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="seu@email.com"
                      className={`w-full px-3 py-2 bg-white/10 border-2 ${errors.email ? 'border-red-400' : 'border-white/20'} rounded-lg text-white text-sm placeholder-white/50 focus:border-yellow-400 focus:outline-none transition-colors`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-base flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin text-sm" />
                      Calculando...
                    </>
                  ) : (
                    <>
                      💰 Calcular Minha Economia
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-white/60">
                  🔒 Dados seguros e protegidos
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MODAL DE RESULTADOS */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowResults(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-yellow-400/50"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-r from-yellow-400 to-yellow-500 p-5 text-center">
                <div className="text-5xl mb-2">🎉</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  Sua Economia Calculada!
                </h3>
                <p className="text-sm text-gray-800">
                  Veja quanto você pode economizar
                </p>
                <button
                  onClick={() => setShowResults(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-gray-900/20 hover:bg-gray-900/40 rounded-full flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-4">
                {/* Economia Principal */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border-2 border-yellow-400/30">
                  <div className="text-center">
                    <div className="text-yellow-400 text-xs font-bold mb-1">💰 ECONOMIA MENSAL</div>
                    <div className="text-4xl font-bold text-white mb-1">
                      R$ {calculatedResults.economyPerMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className="text-white/80 text-xs">
                      {((calculatedResults.economyPerMonth / parseFloat(formData.contaLuz)) * 100).toFixed(0)}% da sua conta!
                    </div>
                  </div>
                </div>

                {/* Grid de Benefícios */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="text-2xl mb-1">📅</div>
                    <div className="text-white/70 text-xs font-semibold mb-1">ANUAL</div>
                    <div className="text-xl font-bold text-green-400">
                      R$ {(calculatedResults.economyPerYear / 1000).toFixed(1)}k
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="text-2xl mb-1">⏱️</div>
                    <div className="text-white/70 text-xs font-semibold mb-1">RETORNO</div>
                    <div className="text-xl font-bold text-blue-400">
                      {calculatedResults.investmentReturn.toFixed(1)} anos
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="text-2xl mb-1">🌱</div>
                    <div className="text-white/70 text-xs font-semibold mb-1">CO₂/ANO</div>
                    <div className="text-xl font-bold text-green-400">
                      {calculatedResults.co2Reduction.toFixed(0)} kg
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                    <div className="text-2xl mb-1">🌳</div>
                    <div className="text-white/70 text-xs font-semibold mb-1">ÁRVORES</div>
                    <div className="text-xl font-bold text-green-400">
                      {calculatedResults.treesEquivalent}x
                    </div>
                  </div>
                </div>

                {/* Benefícios Extras */}
                <div className="bg-gradient-to-r from-primary-600/50 to-primary-700/50 rounded-xl p-3 border border-primary-400/30">
                  <div className="text-white font-bold mb-2 text-sm">✨ Você também terá:</div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-white/90">
                    <div className="flex items-center gap-1">
                      <FaCheckCircle className="text-green-400 flex-shrink-0 text-xs" />
                      <span>25 anos garantia</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCheckCircle className="text-green-400 flex-shrink-0 text-xs" />
                      <span>↑ Imóvel</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCheckCircle className="text-green-400 flex-shrink-0 text-xs" />
                      <span>Proteção inflação</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCheckCircle className="text-green-400 flex-shrink-0 text-xs" />
                      <span>100% limpa</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="space-y-2">
                  <button
                    onClick={sendToWhatsApp}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 text-base"
                  >
                    <span className="text-xl">📱</span>
                    <span>Receber Proposta WhatsApp</span>
                  </button>

                  <button
                    onClick={() => setShowResults(false)}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300 text-sm"
                  >
                    Fechar
                  </button>
                </div>

                <p className="text-center text-white/60 text-xs">
                  🔒 Seguro | ✅ Sem compromisso | 📞 Resposta em 2h
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Hero

