import { sendMessageToGPT, detectUserIntent } from './openai'
import { saveLead } from './firebaseService'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  type?: 'text' | 'simulation' | 'contact' | 'product'
}

export interface ChatContext {
  messages: ChatMessage[]
  userInfo?: {
    name?: string
    phone?: string
    email?: string
    location?: string
    billValue?: string
    propertyType?: string
  }
  isCollectingInfo: boolean
  collectionStep: number
}

export class ChatService {
  private context: ChatContext

  constructor() {
    this.context = {
      messages: [
        {
          id: '1',
          role: 'assistant',
          content: 'Olá! 👋 Sou o assistente da Nova Era Energia Solar. Como posso te ajudar hoje?',
          timestamp: new Date(),
          type: 'text'
        }
      ],
      isCollectingInfo: false,
      collectionStep: 0
    }
  }

  // Obter mensagens
  getMessages(): ChatMessage[] {
    return this.context.messages
  }

  // Adicionar mensagem do usuário
  addUserMessage(content: string): ChatMessage {
    const message: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      type: 'text'
    }
    
    this.context.messages.push(message)
    return message
  }

  // Processar mensagem e obter resposta
  async processMessage(userMessage: string): Promise<ChatMessage[]> {
    // Adicionar mensagem do usuário
    this.addUserMessage(userMessage)
    
    const intent = detectUserIntent(userMessage)
    
    // Se está coletando informações para simulação
    if (this.context.isCollectingInfo) {
      return await this.handleInfoCollection(userMessage)
    }
    
    // Se usuário quer simular
    if (intent === 'simulation') {
      return await this.startSimulationFlow()
    }
    
    // Se quer contato direto
    if (intent === 'contact') {
      return await this.handleContactRequest()
    }
    
    // Se quer informações sobre mobilidade elétrica
    if (intent === 'mobility') {
      return await this.handleMobilityRequest()
    }
    
    // Resposta padrão via GPT
    return await this.getGPTResponse(userMessage)
  }

  // Iniciar fluxo de simulação
  private async startSimulationFlow(): Promise<ChatMessage[]> {
    this.context.isCollectingInfo = true
    this.context.collectionStep = 1
    
    const message: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: 'Perfeito! 🌞 Para calcular sua economia com energia solar, preciso de algumas informações:\n\n1️⃣ **Qual o valor da sua conta de luz?** (ex: R$ 150,00)',
      timestamp: new Date(),
      type: 'simulation'
    }
    
    this.context.messages.push(message)
    return this.context.messages
  }

  // Lidar com coleta de informações
  private async handleInfoCollection(userMessage: string): Promise<ChatMessage[]> {
    switch (this.context.collectionStep) {
      case 1: // Valor da conta
        this.context.userInfo = { ...this.context.userInfo, billValue: userMessage }
        this.context.collectionStep = 2
        
        const step2Message: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Ótimo! 💰\n\n2️⃣ **Em qual cidade e estado você mora?** (ex: Garça/SP)',
          timestamp: new Date(),
          type: 'simulation'
        }
        this.context.messages.push(step2Message)
        break
        
      case 2: // Localização
        this.context.userInfo = { ...this.context.userInfo, location: userMessage }
        this.context.collectionStep = 3
        
        const step3Message: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Perfeito! 📍\n\n3️⃣ **Qual o tipo do seu imóvel?**\n• Residencial\n• Comercial\n• Rural\n• Industrial',
          timestamp: new Date(),
          type: 'simulation'
        }
        this.context.messages.push(step3Message)
        break
        
      case 3: // Tipo de imóvel
        this.context.userInfo = { ...this.context.userInfo, propertyType: userMessage }
        this.context.collectionStep = 4
        
        const step4Message: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Excelente! 🏠\n\n4️⃣ **Qual seu nome completo?**',
          timestamp: new Date(),
          type: 'simulation'
        }
        this.context.messages.push(step4Message)
        break
        
      case 4: // Nome
        this.context.userInfo = { ...this.context.userInfo, name: userMessage }
        this.context.collectionStep = 5
        
        const step5Message: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Ótimo! 👤\n\n5️⃣ **Qual seu WhatsApp?** (ex: 14 99999-9999)',
          timestamp: new Date(),
          type: 'simulation'
        }
        this.context.messages.push(step5Message)
        break
        
      case 5: // WhatsApp
        this.context.userInfo = { ...this.context.userInfo, phone: userMessage }
        
        // Calcular simulação e salvar lead
        await this.calculateAndSaveSimulation()
        break
    }
    
    return this.context.messages
  }

  // Calcular simulação e salvar lead
  private async calculateAndSaveSimulation(): Promise<void> {
    try {
      // Calcular economia (usando lógica similar ao Hero)
      const billValue = parseFloat(this.context.userInfo?.billValue?.replace(/[^\d,.-]/g, '').replace(',', '.') || '0')
      const economyPerMonth = billValue * 0.70
      const economyPerYear = economyPerMonth * 12
      const estimatedInvestment = billValue * 40
      const investmentReturn = estimatedInvestment / economyPerYear
      const avgKwhPerMonth = billValue / 0.75
      const co2Reduction = avgKwhPerMonth * 12 * 0.5
      const treesEquivalent = Math.ceil(co2Reduction / 20)

      // Salvar lead no Firebase
      const leadData = {
        contaLuz: this.context.userInfo?.billValue || '',
        localizacao: this.context.userInfo?.location || '',
        tipo: this.context.userInfo?.propertyType || '',
        nome: this.context.userInfo?.name || '',
        whatsapp: this.context.userInfo?.phone || '',
        email: '',
        economyPerMonth,
        economyPerYear,
        investmentReturn,
        co2Reduction,
        treesEquivalent,
        source: 'chatbot'
      }

      await saveLead(leadData)

      // Mensagem de resultado
      const resultMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `🎉 **Simulação Concluída!**\n\n💰 **Sua economia mensal:** R$ ${economyPerMonth.toFixed(2)}\n💰 **Sua economia anual:** R$ ${economyPerYear.toFixed(2)}\n📈 **Retorno do investimento:** ${investmentReturn.toFixed(1)} anos\n🌱 **CO₂ evitado:** ${co2Reduction.toFixed(0)} kg/ano\n🌳 **Árvores equivalentes:** ${treesEquivalent}\n\n📱 **Quer saber mais detalhes?** Fale conosco no WhatsApp: (14) 9 9820-5972`,
        timestamp: new Date(),
        type: 'simulation'
      }

      this.context.messages.push(resultMessage)
      this.context.isCollectingInfo = false
      this.context.collectionStep = 0

    } catch (error) {
      console.error('Erro ao calcular simulação:', error)
      
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Obrigado pelas informações! 📝 Nossa equipe entrará em contato para enviar sua simulação personalizada.\n\n📱 **Fale conosco:** (14) 9 9820-5972',
        timestamp: new Date(),
        type: 'simulation'
      }
      
      this.context.messages.push(errorMessage)
      this.context.isCollectingInfo = false
      this.context.collectionStep = 0
    }
  }

  // Lidar com solicitação de contato
  private async handleContactRequest(): Promise<ChatMessage[]> {
    const message: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: '📞 **Contatos Nova Era Energia Solar:**\n\n📱 **WhatsApp:** (14) 9 9820-5972\n📧 **Email:** novaera.solar.projetos@gmail.com\n📍 **Endereço:** Rua Coronel Joaquim Piza, 581 - Garça/SP\n\n💬 **Prefere falar agora?** Clique aqui para abrir o WhatsApp!',
      timestamp: new Date(),
      type: 'contact'
    }
    
    this.context.messages.push(message)
    return this.context.messages
  }

  // Lidar com solicitação de mobilidade elétrica
  private async handleMobilityRequest(): Promise<ChatMessage[]> {
    const message: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: '🛴 **Nossa Linha de Mobilidade Elétrica:**\n\n🛴 **Patinete WX-01** - R$ 1.299 (25km autonomia)\n🚲 **Bike WX-03** - R$ 2.499 (50km autonomia)\n🛵 **Scooter WX-05** - R$ 3.299 (60km autonomia)\n🛵 **Scooter WX-10** - R$ 4.999 (80km autonomia)\n\n💬 **Quer saber mais?** Fale conosco: (14) 9 9820-5972',
      timestamp: new Date(),
      type: 'product'
    }
    
    this.context.messages.push(message)
    return this.context.messages
  }

  // Obter resposta do GPT
  private async getGPTResponse(userMessage: string): Promise<ChatMessage[]> {
    try {
      // Converter histórico para formato OpenAI
      const conversationHistory = this.context.messages
        .slice(-10) // Últimas 10 mensagens
        .map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        }))

      const gptResponse = await sendMessageToGPT(userMessage, conversationHistory)
      
      const message: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: gptResponse,
        timestamp: new Date(),
        type: 'text'
      }
      
      this.context.messages.push(message)
      return this.context.messages
      
    } catch (error) {
      console.error('Erro ao obter resposta do GPT:', error)
      
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Desculpe, estou com problemas técnicos. 😅 Você pode nos contatar diretamente:\n\n📱 **WhatsApp:** (14) 9 9820-5972',
        timestamp: new Date(),
        type: 'text'
      }
      
      this.context.messages.push(errorMessage)
      return this.context.messages
    }
  }

  // Limpar conversa
  clearChat(): void {
    this.context = {
      messages: [
        {
          id: '1',
          role: 'assistant',
          content: 'Olá! 👋 Sou o assistente da Nova Era Energia Solar. Como posso te ajudar hoje?',
          timestamp: new Date(),
          type: 'text'
        }
      ],
      isCollectingInfo: false,
      collectionStep: 0
    }
  }
}
