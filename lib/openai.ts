import OpenAI from 'openai'

// Configuração do OpenAI
const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'dummy-key',
  dangerouslyAllowBrowser: true // Para uso no cliente
})

export { openai }

// Função para enviar mensagem para o GPT
export const sendMessageToGPT = async (
  message: string,
  conversationHistory: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
): Promise<string> => {
  try {
    // Verificar se a API key está disponível
    if (!process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENAI_API_KEY === 'dummy-key') {
      return 'Chatbot temporariamente indisponível. Você pode nos contatar diretamente no WhatsApp: (14) 9 9820-5972'
    }
    const systemPrompt = `Você é um assistente especializado em energia solar da empresa Nova Era Energia Solar. 

INFORMAÇÕES SOBRE A EMPRESA:
- Nome: Nova Era Energia Solar
- Localização: Garça/SP e região
- Telefones: (14) 9 9820-5972, (43) 9 9617-5005
- Email: novaera.solar.projetos@gmail.com
- Endereço: Rua Coronel Joaquim Piza, 581 - Garça/SP

SERVIÇOS OFERECIDOS:
- Energia Solar Residencial, Comercial, Rural e Industrial
- Mobilidade Elétrica (patinetes, bikes, scooters)
- Manutenção e suporte técnico
- Instalação gratuita
- Garantia de 25 anos nos painéis

PRODUTOS DE MOBILIDADE ELÉTRICA:
- Patinete Elétrico WX-01: R$ 1.299 (25km autonomia)
- Bike Elétrica WX-03: R$ 2.499 (50km autonomia)
- Scooter WX-05: R$ 3.299 (60km autonomia)
- Scooter WX-10: R$ 4.999 (80km autonomia)

DIRETRIZES:
1. Seja sempre prestativo, amigável e profissional
2. Foque nos benefícios da energia solar (economia de até 70%)
3. Quando perguntarem sobre preços, explique que varia conforme consumo
4. Sempre ofereça fazer uma simulação personalizada
5. Se o usuário quiser simular, peça: valor da conta de luz, localização e tipo (residencial/comercial/rural/industrial)
6. Para mobilidade elétrica, explique os produtos e suas vantagens
7. Sempre termine oferecendo contato via WhatsApp ou agendamento
8. Use emojis para tornar a conversa mais amigável
9. Mantenha respostas concisas mas informativas
10. Se não souber algo específico, direcione para contato direto

EXEMPLOS DE RESPOSTAS:
- "Para calcular sua economia exata, preciso saber o valor da sua conta de luz e sua localização. Posso fazer uma simulação personalizada para você! 😊"
- "Oferecemos sistemas para residencial, comercial, rural e industrial. Todos com garantia de 25 anos! 🌞"
- "Nossa equipe está pronta para te ajudar! Você pode falar conosco no WhatsApp: (14) 9 9820-5972"

Responda de forma natural e conversacional, como se fosse um consultor especializado.`

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: message }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || 'Desculpe, não consegui processar sua mensagem. Tente novamente!'
  } catch (error) {
    console.error('Erro ao comunicar com OpenAI:', error)
    return 'Desculpe, estou com problemas técnicos. Você pode nos contatar diretamente no WhatsApp: (14) 9 9820-5972'
  }
}

// Função para detectar intenção do usuário
export const detectUserIntent = (message: string): string => {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('simular') || lowerMessage.includes('calcular') || lowerMessage.includes('economia')) {
    return 'simulation'
  }
  if (lowerMessage.includes('preço') || lowerMessage.includes('custo') || lowerMessage.includes('valor')) {
    return 'pricing'
  }
  if (lowerMessage.includes('contato') || lowerMessage.includes('whatsapp') || lowerMessage.includes('falar')) {
    return 'contact'
  }
  if (lowerMessage.includes('mobilidade') || lowerMessage.includes('patinete') || lowerMessage.includes('bike') || lowerMessage.includes('scooter')) {
    return 'mobility'
  }
  
  return 'general'
}
