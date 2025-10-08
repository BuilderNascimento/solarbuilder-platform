'use client'

import Link from 'next/link'
import { FaSolarPanel, FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  const linksRapidos = [
    { label: 'Início', href: '#home' },
    { label: 'Quem Somos', href: '#sobre' },
    { label: 'Serviços', href: '#como-funciona' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Contato', href: '#contato' },
  ]

  const servicos = [
    { label: 'Energia Solar Residencial', href: '#energia' },
    { label: 'Energia Solar Comercial', href: '#energia' },
    { label: 'Energia Solar Rural', href: '#energia' },
    { label: 'Mobilidade Elétrica', href: '#mobilidade' },
    { label: 'Manutenção e Suporte', href: '#contato' },
  ]

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-primary-900 to-gray-900 text-white overflow-hidden">
      {/* Grid Tech Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(14, 165, 233, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Top Glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

      <div className="container-custom py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Coluna 1 - Sobre */}
          <div>
            <div className="flex items-center space-x-3 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <FaSolarPanel className="relative text-5xl text-yellow-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-primary-100 bg-clip-text text-transparent">Nova Era</h3>
                <p className="text-sm text-yellow-400 font-semibold">Energia Solar</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Transformando energia solar em <span className="text-white font-semibold">economia real</span> para residências e empresas em Garça e região.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-primary-600 rounded-xl flex items-center justify-center transition-all duration-300 border border-white/20 hover:scale-110 hover:shadow-lg hover:shadow-primary-500/50"
                aria-label="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-pink-600 rounded-xl flex items-center justify-center transition-all duration-300 border border-white/20 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 border border-white/20 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Coluna 2 - Links Rápidos */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-full"></span>
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {linksRapidos.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300 mr-0 group-hover:mr-3 rounded-full"></span>
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3 - Serviços */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-full"></span>
              Serviços
            </h4>
            <ul className="space-y-3">
              {servicos.map((servico, index) => (
                <li key={index}>
                  <a
                    href={servico.href}
                    className="text-gray-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300 mr-0 group-hover:mr-3 rounded-full"></span>
                    <span className="group-hover:translate-x-1 transition-transform">{servico.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4 - Contato */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-full"></span>
              Contato
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Rua+Coronel+Joaquim+Piza+581+Garça+SP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-all duration-300 flex items-start group"
                >
                  <div className="w-8 h-8 bg-yellow-400/10 backdrop-blur-sm rounded-lg flex items-center justify-center mr-3 flex-shrink-0 border border-yellow-400/30 group-hover:bg-yellow-400/20 group-hover:scale-110 transition-all">
                    <FaMapMarkerAlt className="text-yellow-400" />
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">
                    Rua Coronel Joaquim Piza, 581<br />
                    Garça / SP - 17.400-084
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+5514998205972"
                  className="text-gray-300 hover:text-white transition-all duration-300 flex items-center group"
                >
                  <div className="w-8 h-8 bg-yellow-400/10 backdrop-blur-sm rounded-lg flex items-center justify-center mr-3 border border-yellow-400/30 group-hover:bg-yellow-400/20 group-hover:scale-110 transition-all">
                    <FaPhone className="text-yellow-400" />
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">(14) 9 9820-5972</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+5543996175005"
                  className="text-gray-300 hover:text-white transition-all duration-300 flex items-center group"
                >
                  <div className="w-8 h-8 bg-yellow-400/10 backdrop-blur-sm rounded-lg flex items-center justify-center mr-3 border border-yellow-400/30 group-hover:bg-yellow-400/20 group-hover:scale-110 transition-all">
                    <FaPhone className="text-yellow-400" />
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">(43) 9 9617-5005</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:novaera.solar.projetos@gmail.com"
                  className="text-gray-300 hover:text-white transition-all duration-300 flex items-center group"
                >
                  <div className="w-8 h-8 bg-yellow-400/10 backdrop-blur-sm rounded-lg flex items-center justify-center mr-3 border border-yellow-400/30 group-hover:bg-yellow-400/20 group-hover:scale-110 transition-all">
                    <FaEnvelope className="text-yellow-400" />
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform break-all">novaera.solar.projetos@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 <span className="text-white font-semibold">Nova Era Energia Solar</span>. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors relative group">
                Política de Privacidade
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors relative group">
                Termos de Uso
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

