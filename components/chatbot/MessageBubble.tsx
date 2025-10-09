'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaUser, FaRobot, FaWhatsapp, FaCalculator, FaShoppingCart } from 'react-icons/fa'
import { ChatMessage } from '@/lib/chatService'

interface MessageBubbleProps {
  message: ChatMessage
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user'
  const isSimulation = message.type === 'simulation'
  const isContact = message.type === 'contact'
  const isProduct = message.type === 'product'

  // Formatar conteúdo com quebras de linha
  const formatContent = (content: string) => {
    return content.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </React.Fragment>
    ))
  }

  // Renderizar botões de ação
  const renderActionButtons = () => {
    if (isSimulation && message.content.includes('Simulação Concluída')) {
      return (
        <div className="mt-4 space-y-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const whatsappNumber = '5514998205972'
              const text = `Olá! Vi a simulação de energia solar no site e gostaria de saber mais detalhes.`
              window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank')
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
          >
            <FaWhatsapp className="text-xl" />
            Falar no WhatsApp
          </motion.button>
        </div>
      )
    }

    if (isContact) {
      return (
        <div className="mt-4 space-y-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const whatsappNumber = '5514998205972'
              const text = `Olá! Gostaria de falar sobre energia solar.`
              window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank')
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
          >
            <FaWhatsapp className="text-xl" />
            Abrir WhatsApp
          </motion.button>
        </div>
      )
    }

    if (isProduct) {
      return (
        <div className="mt-4 space-y-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const whatsappNumber = '5514998205972'
              const text = `Olá! Gostaria de saber mais sobre os produtos de mobilidade elétrica.`
              window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank')
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
          >
            <FaWhatsapp className="text-xl" />
            Falar sobre Produtos
          </motion.button>
        </div>
      )
    }

    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div className={`flex items-start gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white' 
            : 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900'
        }`}>
          {isUser ? (
            <FaUser className="text-sm" />
          ) : (
            <FaRobot className="text-sm" />
          )}
        </div>

        {/* Message Bubble */}
        <div className={`relative ${
          isUser 
            ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white' 
            : 'bg-white text-gray-800 border border-gray-200'
        } rounded-2xl px-4 py-3 shadow-lg`}>
          
          {/* Tipo de mensagem indicator */}
          {!isUser && (
            <div className="flex items-center gap-1 mb-2">
              {isSimulation && (
                <>
                  <FaCalculator className="text-yellow-500 text-xs" />
                  <span className="text-xs font-bold text-yellow-600">SIMULAÇÃO</span>
                </>
              )}
              {isContact && (
                <>
                  <FaWhatsapp className="text-green-500 text-xs" />
                  <span className="text-xs font-bold text-green-600">CONTATO</span>
                </>
              )}
              {isProduct && (
                <>
                  <FaShoppingCart className="text-blue-500 text-xs" />
                  <span className="text-xs font-bold text-blue-600">PRODUTOS</span>
                </>
              )}
            </div>
          )}

          {/* Message Content */}
          <div className={`text-sm leading-relaxed ${
            isUser ? 'text-white' : 'text-gray-800'
          }`}>
            {formatContent(message.content)}
          </div>

          {/* Timestamp */}
          <div className={`text-xs mt-2 ${
            isUser ? 'text-primary-100' : 'text-gray-500'
          }`}>
            {message.timestamp.toLocaleTimeString('pt-BR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>

          {/* Action Buttons */}
          {renderActionButtons()}
        </div>
      </div>
    </motion.div>
  )
}

export default MessageBubble
