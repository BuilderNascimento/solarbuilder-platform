// Firebase service functions for lead management
import { db } from './firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

// Interface para os dados do lead
export interface LeadData {
  contaLuz: string
  localizacao: string
  tipo: string
  nome: string
  whatsapp: string
  email?: string
  economyPerMonth: number
  economyPerYear: number
  investmentReturn: number
  co2Reduction: number
  treesEquivalent: number
  source: string // 'calculadora-hero', 'formulario-orcamento', etc.
}

// Função para salvar lead no Firestore
export const saveLead = async (leadData: LeadData): Promise<string> => {
  try {
    const leadsCollection = collection(db, 'leads')
    
    const docRef = await addDoc(leadsCollection, {
      ...leadData,
      createdAt: serverTimestamp(),
      status: 'novo', // novo, contatado, convertido, perdido
      platform: 'website',
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'unknown',
    })

    console.log('✅ Lead salvo com sucesso! ID:', docRef.id)
    return docRef.id
  } catch (error) {
    console.error('❌ Erro ao salvar lead:', error)
    throw error
  }
}

// Função auxiliar para formatar dados do lead antes de salvar
export const formatLeadData = (
  formData: {
    contaLuz: string
    localizacao: string
    tipo: string
    nome: string
    whatsapp: string
    email: string
  },
  calculatedResults: {
    economyPerMonth: number
    economyPerYear: number
    investmentReturn: number
    co2Reduction: number
    treesEquivalent: number
  },
  source: string = 'calculadora-hero'
): LeadData => {
  return {
    contaLuz: formData.contaLuz,
    localizacao: formData.localizacao,
    tipo: formData.tipo,
    nome: formData.nome,
    whatsapp: formData.whatsapp,
    email: formData.email || '',
    economyPerMonth: calculatedResults.economyPerMonth,
    economyPerYear: calculatedResults.economyPerYear,
    investmentReturn: calculatedResults.investmentReturn,
    co2Reduction: calculatedResults.co2Reduction,
    treesEquivalent: calculatedResults.treesEquivalent,
    source,
  }
}

