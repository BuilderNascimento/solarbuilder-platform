'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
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
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <FaSolarPanel className="text-4xl text-primary-600 group-hover:text-yellow-400 transition-colors duration-300" />
              <FaBolt className="absolute -bottom-1 -right-1 text-yellow-400 text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary-700">Nova Era</h1>
              <p className="text-xs text-gray-600">Energia Solar</p>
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

