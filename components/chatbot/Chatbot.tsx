'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRobot, FaTimes, FaComment, FaComments, FaWhatsapp } from 'react-icons/fa'
import ChatWindow from './ChatWindow'

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)

  // Verificar se já interagiu antes (localStorage)
  useEffect(() => {
    const hasInteractedBefore = localStorage.getItem('chatbot-interacted')
    if (hasInteractedBefore) {
      setHasInteracted(true)
    }
  }, [])

  // Auto-abrir desativado - apenas quando o usuário clicar
  // useEffect(() => {
  //   if (!hasInteracted) {
  //     const timer = setTimeout(() => {
  //       setIsOpen(true)
  //       setHasInteracted(true)
  //       localStorage.setItem('chatbot-interacted', 'true')
  //     }, 10000) // 10 segundos

  //     return () => clearTimeout(timer)
  //   }
  // }, [hasInteracted])

  const handleToggleChat = () => {
    setIsOpen(!isOpen)
    setIsMinimized(false)
    if (!isOpen) {
      setUnreadCount(0)
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setIsMinimized(false)
    // Limpar o localStorage para permitir reabertura automática
    localStorage.removeItem('chatbot-interacted')
  }

  const handleMinimize = () => {
    setIsMinimized(true)
    setIsOpen(false)
  }

  return (
    <>
      {/* Chat Window */}
      <ChatWindow
        isOpen={isOpen}
        onClose={handleClose}
        onMinimize={handleMinimize}
      />

      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, type: "spring" }}
            className="fixed bottom-6 right-6 z-50"
          >
            <motion.button
              onClick={handleToggleChat}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow-2xl shadow-green-500/50 hover:shadow-green-500/80 transition-all duration-300 flex items-center justify-center group"
            >
              {/* Unread indicator */}
              {unreadCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </motion.div>
              )}

              {/* Main icon - WhatsApp */}
              <FaWhatsapp className="text-3xl group-hover:scale-110 transition-transform duration-300" />

              {/* Pulse animation */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-white rounded-full"
              />
            </motion.button>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute right-20 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg"
            >
              💬 Fale Conosco!
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-l-4 border-l-gray-900 border-t-4 border-t-transparent border-b-4 border-b-transparent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized state */}
      <AnimatePresence>
        {isMinimized && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-40"
          >
            <motion.button
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border border-gray-200 rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <FaComments className="text-white text-sm" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">
                Chat ativo
              </span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Chatbot
