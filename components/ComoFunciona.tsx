'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaSolarPanel, FaBolt, FaMobileAlt, FaMoneyBillWave, FaArrowRight, FaCheck } from 'react-icons/fa'

const ComoFunciona = () => {
  const [activeStep, setActiveStep] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const steps = [
    {
      icon: FaSolarPanel,
      title: 'Captação Solar',
      subtitle: 'Painéis Fotovoltaicos',
      description: 'Painéis de alta eficiência capturam a radiação solar ideal para gerar sua própria energia e reduzir até 70% da conta de luz.',
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      benefits: ['Alta eficiência', 'Certificados INMETRO', '25 anos de garantia']
    },
    {
      icon: FaBolt,
      title: 'Conversão Inteligente',
      subtitle: 'Micro Inversores',
      description: 'Micro inversores de última geração convertem energia solar em eletricidade com total segurança e eficiência.',
      color: 'from-yellow-400 to-yellow-500',
      bgColor: 'bg-yellow-50',
      benefits: ['Tecnologia de ponta', 'Segurança total', 'Alta performance']
    },
    {
      icon: FaMobileAlt,
      title: 'Monitoramento Total',
      subtitle: 'Aplicativo de Controle',
      description: 'Acompanhe sua geração de energia em tempo real via app. Fazemos toda a burocracia com a concessionária.',
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      benefits: ['Tempo real', 'App intuitivo', 'Suporte completo']
    },
    {
      icon: FaMoneyBillWave,
      title: 'Economia Imediata',
      subtitle: 'Redução na Conta de Luz',
      description: 'Economize desde a primeira conta após a instalação. Retorno do investimento em 5-6 anos.',
      color: 'from-yellow-400 to-yellow-500',
      bgColor: 'bg-yellow-50',
      benefits: ['Economia de 70%', 'Retorno em 5-6 anos', 'Valoriza o imóvel']
    }
  ];

  // Autoplay - troca automaticamente a cada 3 segundos
  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length)
        }, 3000)
        return () => clearInterval(timer)
      }
    }, [isPaused, steps.length])

  return (
    <section id="como-funciona" className="section-padding bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
      {/* Grid Tech Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(14, 165, 233, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-green-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-yellow-400 text-white px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg shadow-primary-500/50">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            ⚡ TECNOLOGIA FOTOVOLTAICA
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Como <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">Funciona</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Descubra o processo <span className="text-yellow-400 font-semibold">revolucionário</span> que transforma energia solar em economia real.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Progress Steps - Mobile Responsive */}
          <div className="flex justify-center items-center mb-8 md:mb-12 overflow-x-auto pb-4">
            <div className="flex items-center gap-2 md:gap-4 min-w-max">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <motion.button
                    onClick={() => setActiveStep(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      activeStep >= index 
                        ? 'bg-gradient-to-br from-primary-500 via-primary-600 to-yellow-400 shadow-2xl shadow-primary-500/50' 
                        : 'bg-gray-800/50 backdrop-blur-sm border-2 border-gray-700'
                    }`}
                  >
                    <step.icon className={`text-lg md:text-2xl ${activeStep >= index ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'text-gray-500'}`} />
                    {activeStep === index && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 md:border-4 border-yellow-400"
                        animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden md:block w-8 h-1 mx-2 bg-gray-800/50 backdrop-blur-sm rounded-full overflow-hidden">
                      {activeStep > index && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          className="h-full bg-gradient-to-r from-primary-500 via-primary-400 to-yellow-400 shadow-lg shadow-primary-500/50"
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl cursor-pointer border border-primary-500/30 overflow-hidden"
          >
            {/* Glassmorphism Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-yellow-400/10 rounded-3xl"></div>
            
            {/* Neon Border Effect */}
            <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(14,165,233,0.2)]"></div>

            {/* Indicador de Autoplay com estilo tech */}
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-gray-900/80 backdrop-blur-sm px-3 py-2 rounded-full border border-gray-700">
              <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-red-500' : 'bg-green-500 animate-pulse shadow-lg shadow-green-500/50'}`}></div>
              <span className="text-xs text-gray-300 font-mono">
                {isPaused ? 'PAUSED' : 'LIVE'}
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center relative z-10">
              <div>
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className={`relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${steps[activeStep].color} rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl shadow-primary-500/50 border-2 border-white/20`}>
                    {(() => {
                      const StepIcon = steps[activeStep].icon
                      return <StepIcon className="text-2xl md:text-4xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                    })()}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-yellow-400 rounded-xl md:rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-yellow-400 mb-1 font-mono tracking-wider">
                      [ STEP {activeStep + 1}/4 ]
                    </div>
                    <h3 className="text-xl md:text-3xl font-bold text-white">
                      {steps[activeStep].title}
                    </h3>
                  </div>
                </div>

                <div className="inline-block text-sm font-semibold text-primary-400 mb-4 px-4 py-2 bg-primary-500/10 rounded-lg border border-primary-500/30">
                  {steps[activeStep].subtitle}
                </div>

                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
                  {steps[activeStep].description}
                </p>

                <div className="space-y-3">
                  {steps[activeStep].benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 bg-gray-900/50 backdrop-blur-sm p-3 rounded-lg border border-gray-700/50 hover:border-primary-500/50 transition-all duration-300"
                    >
                      <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-green-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/50">
                        <FaCheck className="text-white text-xs" />
                      </div>
                      <span className="text-gray-200 font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative h-48 md:h-64 lg:h-96">
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                  }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className={`absolute inset-0 bg-gradient-to-r ${steps[activeStep].color} rounded-full opacity-20 blur-3xl`}
                />
                <div className="relative h-full flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      y: [0, -20, 0],
                      rotateY: [0, 360],
                    }}
                    transition={{ 
                      y: { duration: 2, repeat: Infinity },
                      rotateY: { duration: 3, repeat: Infinity }
                    }}
                    className="relative"
                  >
                    {(() => {
                      const StepIcon = steps[activeStep].icon
                      return <StepIcon className={`text-6xl md:text-8xl lg:text-9xl bg-gradient-to-r ${steps[activeStep].color} bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(14,165,233,0.8)]`} />
                    })()}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-yellow-400 blur-2xl opacity-50 animate-pulse"></div>
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-700/50">
              <button
                onClick={() => {
                  setActiveStep(Math.max(0, activeStep - 1));
                  setIsPaused(true);
                }}
                disabled={activeStep === 0}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold transition-all border text-sm md:text-base ${
                  activeStep === 0 
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed border-gray-700' 
                    : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-500/50 border-primary-500'
                }`}
              >
                ← Anterior
              </button>

              <div className="flex items-center gap-3 md:gap-4">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="px-3 md:px-4 py-2 bg-gray-800/80 backdrop-blur-sm hover:bg-gray-700 rounded-lg font-bold text-xs md:text-sm transition-all text-gray-300 border border-gray-700 hover:border-primary-500"
                >
                  {isPaused ? '▶ Play' : '⏸ Pause'}
                </button>
                <div className="text-xs md:text-sm font-semibold text-gray-400 font-mono">
                  {activeStep + 1}/{steps.length}
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveStep(Math.min(steps.length - 1, activeStep + 1));
                  setIsPaused(true);
                }}
                disabled={activeStep === steps.length - 1}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold transition-all border text-sm md:text-base ${
                  activeStep === steps.length - 1
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed border-gray-700' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 hover:shadow-lg hover:shadow-yellow-400/50 border-yellow-400'
                }`}
              >
                Próximo → 
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {steps.map((step, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveStep(index);
                  setIsPaused(true);
                }}
                className={`relative p-4 rounded-xl text-left transition-all duration-300 overflow-hidden group ${
                  activeStep === index 
                    ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-2xl shadow-primary-500/50 scale-105 border border-primary-400' 
                    : 'bg-gray-800/50 backdrop-blur-sm text-gray-400 hover:bg-gray-800 border border-gray-700'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                {(() => {
                  const StepIcon = step.icon
                  return <StepIcon className={`relative text-2xl mb-2 ${activeStep === index ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]' : 'text-primary-500'}`} />
                })()}
                <div className="relative text-xs font-bold font-mono">{step.title}</div>
                {activeStep === index && (
                  <div className="mt-2 h-1 bg-gray-900 rounded-full overflow-hidden">
                    {!isPaused && (
                      <motion.div
                        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-200 shadow-lg shadow-yellow-400/50"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3, ease: 'linear' }}
                      />
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a href="#home" className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-yellow-400/50 hover:shadow-yellow-400/80 border-2 border-yellow-300 text-lg">
            <span>💰 Calcular Minha Economia Agora</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
        )
      }

      export default ComoFunciona

