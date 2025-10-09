'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaBars, FaTimes, FaSolarPanel, FaBolt } from 'react-icons/fa'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { label: 'HOME', href: '#home' },
    { label: 'QUEM SOMOS', href: '#sobre' },
    { label: 'O QUE FAZEMOS', href: '#como-funciona' },
    { label: 'ENERGIA FOTOVOLTAICA', href: '#energia' },
    { label: 'MOBILIDADE ELÉTRICA', href: '#mobilidade' },
    { label: 'PROJETOS', href: '#projetos' },
    { label: 'EDUCACIONAL', href: '#educacional' },
    { label: 'CONTATO', href: '#contato' },
  ]

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-28">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative">
              {/* Elementos gráficos */}
              <div className="absolute -top-2 left-0 w-16 h-0.5 bg-gradient-to-r from-yellow-400 to-transparent"></div>
              <div className="absolute -top-1 right-8 w-0.5 h-3 bg-yellow-400"></div>
              
              {/* Círculo com cruz */}
              <div className="absolute -bottom-1 left-8 w-3 h-3 border border-yellow-400 rounded-full flex items-center justify-center">
                <div className="w-1.5 h-0.5 bg-yellow-400"></div>
                <div className="absolute w-0.5 h-1.5 bg-yellow-400"></div>
              </div>
              <div className="absolute -bottom-1 left-12 w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-transparent"></div>
              
              {/* Linha principal */}
              <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
              
              {/* Texto principal */}
              <div className="relative z-10">
                <div className="text-3xl font-bold text-primary-700 tracking-tight leading-tight">
                  <div>NOVA</div>
                  <div>ERA</div>
                </div>
                
                {/* Tagline */}
                <div className="text-xs text-gray-600 font-medium tracking-wide mt-1">
                  ENERGIA SOLAR - PROJETOS
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden xl:flex items-center space-x-4 flex-1 justify-center">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-xs font-semibold text-gray-700 hover:text-primary-600 transition-colors duration-300 relative group whitespace-nowrap"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden xl:block flex-shrink-0">
            <a
              href="#simulador"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm whitespace-nowrap"
            >
              SIMULAR ECONOMIA
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden text-3xl text-primary-600 focus:outline-none"
            aria-label="Menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="xl:hidden absolute top-20 left-0 w-full bg-white shadow-xl animate-slide-down">
            <ul className="flex flex-col py-4">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors duration-200 font-semibold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="px-6 py-3">
                <a
                  href="#simulador"
                  onClick={handleLinkClick}
                  className="btn-yellow block text-center"
                >
                  SIMULAR ECONOMIA
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header

