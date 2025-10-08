'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  FaUsers, FaChartLine, FaSolarPanel, FaMoneyBillWave, 
  FaSearch, FaFileExport, FaSignOutAlt, FaWhatsapp,
  FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaFilter, FaSync,
  FaTrash, FaEyeSlash, FaEye, FaTimes
} from 'react-icons/fa'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'

interface Lead {
  id: string
  nome: string
  whatsapp: string
  email: string
  localizacao: string
  tipo: string
  contaLuz: string
  economyPerMonth: number
  economyPerYear: number
  investmentReturn: number
  co2Reduction: number
  treesEquivalent: number
  source: string
  createdAt: any
  status: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [dateFilter, setDateFilter] = useState('all')
  const [customStartDate, setCustomStartDate] = useState('')
  const [customEndDate, setCustomEndDate] = useState('')
  const [hiddenLeadIds, setHiddenLeadIds] = useState<string[]>([])
  const [showConfirmClear, setShowConfirmClear] = useState(false)

  // Verificar autenticação
  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth')
    if (!isAuth) {
      router.push('/admin/login')
    }
  }, [router])

  // Carregar leads do Firebase
  useEffect(() => {
    loadLeads()
  }, [])

  const loadLeads = async () => {
    try {
      setIsRefreshing(true)
      console.log('🔄 Buscando leads do Firebase...')
      
      const leadsQuery = query(collection(db, 'leads'), orderBy('createdAt', 'desc'))
      const querySnapshot = await getDocs(leadsQuery)
      
      console.log('📊 Leads encontrados:', querySnapshot.size)
      
      const leadsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[]

      console.log('✅ Leads carregados:', leadsData.length)
      setLeads(leadsData)
      setFilteredLeads(leadsData)
      setLastUpdate(new Date())
      setIsLoading(false)
      setIsRefreshing(false)
    } catch (error) {
      console.error('❌ Erro ao carregar leads:', error)
      alert('Erro ao carregar leads! Verifique o console (F12)')
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  // Auto-refresh a cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      loadLeads()
    }, 30000) // 30 segundos

    return () => clearInterval(interval)
  }, [])

  // Filtrar leads
  useEffect(() => {
    let filtered = leads

    // Filtro de leads ocultos
    filtered = filtered.filter(lead => !hiddenLeadIds.includes(lead.id))

    // Filtro de busca
    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.whatsapp.includes(searchTerm) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.localizacao.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtro de tipo
    if (filterType !== 'all') {
      filtered = filtered.filter(lead => lead.tipo === filterType)
    }

    // Filtro de status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(lead => lead.status === filterStatus)
    }

    // Filtro de data
    if (dateFilter !== 'all') {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      
      filtered = filtered.filter(lead => {
        if (!lead.createdAt) return false
        
        // Converter Firebase Timestamp para Date
        let leadDate: Date
        if (lead.createdAt.toDate) {
          leadDate = lead.createdAt.toDate()
        } else if (lead.createdAt.seconds) {
          leadDate = new Date(lead.createdAt.seconds * 1000)
        } else {
          leadDate = new Date(lead.createdAt)
        }
        
        switch (dateFilter) {
          case 'today':
            return leadDate >= today
          case 'week':
            const weekAgo = new Date(today)
            weekAgo.setDate(weekAgo.getDate() - 7)
            return leadDate >= weekAgo
          case 'month':
            const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
            return leadDate >= monthStart
          case 'year':
            const yearStart = new Date(now.getFullYear(), 0, 1)
            return leadDate >= yearStart
          case 'custom':
            if (customStartDate && customEndDate) {
              const start = new Date(customStartDate)
              const end = new Date(customEndDate)
              end.setHours(23, 59, 59, 999)
              return leadDate >= start && leadDate <= end
            }
            return true
          default:
            return true
        }
      })
    }

    setFilteredLeads(filtered)
  }, [searchTerm, filterType, filterStatus, dateFilter, customStartDate, customEndDate, hiddenLeadIds, leads])

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    localStorage.removeItem('adminLoginTime')
    router.push('/admin/login')
  }

  const handleClearView = () => {
    // Ocultar apenas os leads filtrados atualmente
    const idsToHide = filteredLeads.map(lead => lead.id)
    setHiddenLeadIds([...hiddenLeadIds, ...idsToHide])
    setShowConfirmClear(false)
  }

  const handleRestoreView = () => {
    setHiddenLeadIds([])
  }

  const exportToCSV = () => {
    const headers = ['Nome', 'WhatsApp', 'Email', 'Localização', 'Tipo', 'Conta de Luz', 'Economia Mensal', 'Economia Anual', 'ROI', 'Data']
    const rows = filteredLeads.map(lead => [
      lead.nome,
      lead.whatsapp,
      lead.email,
      lead.localizacao,
      lead.tipo,
      lead.contaLuz,
      lead.economyPerMonth.toFixed(2),
      lead.economyPerYear.toFixed(2),
      lead.investmentReturn.toFixed(1),
      lead.createdAt?.toDate().toLocaleDateString('pt-BR')
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  const stats = {
    total: leads.length,
    residencial: leads.filter(l => l.tipo === 'Residencial').length,
    comercial: leads.filter(l => l.tipo === 'Comercial').length,
    rural: leads.filter(l => l.tipo === 'Rural').length,
    industrial: leads.filter(l => l.tipo === 'Industrial').length,
    economiaTotal: leads.reduce((sum, l) => sum + l.economyPerYear, 0)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Carregando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Dashboard Admin</h1>
              <p className="text-gray-400 text-sm">
                Nova Era Energia Solar
                {lastUpdate && (
                  <span className="ml-3 text-gray-500">
                    • Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={loadLeads}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-primary-500/10 text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors disabled:opacity-50"
              >
                <FaSync className={isRefreshing ? 'animate-spin' : ''} />
                {isRefreshing ? 'Atualizando...' : 'Atualizar'}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
              >
                <FaSignOutAlt />
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-2">
              <FaUsers className="text-3xl opacity-80" />
              <span className="text-4xl font-bold">{stats.total}</span>
            </div>
            <p className="text-sm opacity-90">Total de Leads</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <FaSolarPanel className="text-3xl opacity-80" />
              <span className="text-4xl font-bold">{stats.residencial}</span>
            </div>
            <p className="text-sm opacity-90">Residencial</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <FaChartLine className="text-3xl opacity-80" />
              <span className="text-4xl font-bold">{stats.comercial}</span>
            </div>
            <p className="text-sm opacity-90">Comercial</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <FaSolarPanel className="text-3xl opacity-80" />
              <span className="text-4xl font-bold">{stats.rural}</span>
            </div>
            <p className="text-sm opacity-90">Rural</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <FaChartLine className="text-3xl opacity-80" />
              <span className="text-4xl font-bold">{stats.industrial}</span>
            </div>
            <p className="text-sm opacity-90">Industrial</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-2">
              <FaMoneyBillWave className="text-3xl opacity-80" />
              <span className="text-2xl font-bold">R$ {(stats.economiaTotal / 1000).toFixed(0)}k</span>
            </div>
            <p className="text-sm opacity-90">Economia Total/Ano</p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por nome, telefone, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Filter Type */}
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">Todos os Tipos</option>
                <option value="Residencial">Residencial</option>
                <option value="Comercial">Comercial</option>
                <option value="Rural">Rural</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>

            {/* Filter Date */}
            <div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">Todas as Datas</option>
                <option value="today">Hoje</option>
                <option value="week">Esta Semana</option>
                <option value="month">Este Mês</option>
                <option value="year">Este Ano</option>
                <option value="custom">Personalizado</option>
              </select>
            </div>

            {/* Export */}
            <button
              onClick={exportToCSV}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <FaFileExport />
              Exportar
            </button>

            {/* Clear View */}
            <button
              onClick={() => setShowConfirmClear(true)}
              disabled={filteredLeads.length === 0}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaEyeSlash />
              Limpar
            </button>
          </div>

          {/* Custom Date Range */}
          {dateFilter === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 p-4 bg-gray-900/50 rounded-lg">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Data Inicial</label>
                <input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Data Final</label>
                <input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          )}

          {/* Restore Button */}
          {hiddenLeadIds.length > 0 && (
            <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaEyeSlash className="text-yellow-400" />
                  <span className="text-yellow-400 text-sm">
                    {hiddenLeadIds.length} lead(s) oculto(s) da visualização
                  </span>
                </div>
                <button
                  onClick={handleRestoreView}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-400 transition-colors font-medium"
                >
                  <FaEye />
                  Restaurar Todos
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Leads Table */}
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Cliente</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Contato</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Localização</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Tipo</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Economia/Ano</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">ROI</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Data</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredLeads.map((lead, index) => (
                  <motion.tr
                    key={lead.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-white font-medium">{lead.nome}</p>
                        <p className="text-gray-400 text-sm">R$ {lead.contaLuz}/mês</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="text-gray-300 text-sm flex items-center gap-2">
                          <FaWhatsapp className="text-green-400" />
                          {lead.whatsapp}
                        </p>
                        {lead.email && (
                          <p className="text-gray-400 text-sm flex items-center gap-2">
                            <FaEnvelope className="text-primary-400" />
                            {lead.email}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-300 text-sm flex items-center gap-2">
                        <FaMapMarkerAlt className="text-yellow-400" />
                        {lead.localizacao}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        lead.tipo === 'Residencial' 
                          ? 'bg-blue-500/20 text-blue-400' 
                          : lead.tipo === 'Comercial'
                          ? 'bg-purple-500/20 text-purple-400'
                          : lead.tipo === 'Rural'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {lead.tipo}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-green-400 font-semibold">
                        R$ {lead.economyPerYear.toFixed(2)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-300">
                        {lead.investmentReturn.toFixed(1)} anos
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-400 text-sm flex items-center gap-2">
                        <FaCalendarAlt />
                        {lead.createdAt?.toDate().toLocaleDateString('pt-BR')}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}?text=Olá ${lead.nome}! Vi sua simulação de energia solar...`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                      >
                        <FaWhatsapp />
                        Contatar
                      </a>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">Nenhum lead encontrado</p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmClear && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-xl p-6 max-w-md w-full border border-gray-700"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
                <FaTrash className="text-red-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Limpar Visualização</h3>
                <p className="text-gray-400 text-sm">Ação reversível</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-400 text-sm mb-2">
                ⚠️ <strong>Importante:</strong>
              </p>
              <ul className="text-gray-300 text-sm space-y-1 ml-4">
                <li>• {filteredLeads.length} lead(s) serão oculto(s)</li>
                <li>• Os dados <strong>NÃO serão apagados</strong> do Firebase</li>
                <li>• Você pode restaurar a qualquer momento</li>
                <li>• Apenas remove da visualização atual</li>
              </ul>
            </div>

            <p className="text-gray-300 mb-6">
              Deseja continuar e ocultar {filteredLeads.length} lead(s) da visualização?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmClear(false)}
                className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleClearView}
                className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <FaEyeSlash />
                Confirmar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

