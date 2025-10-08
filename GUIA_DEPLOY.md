# 🚀 Guia Completo de Deploy - Nova Era

## 📋 Pré-requisitos

- Conta no [Vercel](https://vercel.com) (grátis)
- Conta no [GitHub](https://github.com) (grátis)
- Node.js instalado localmente (para testes)

---

## 🔧 Configuração Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione seus IDs:

```env
NEXT_PUBLIC_META_PIXEL_ID=seu_meta_pixel_id
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Testar Localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## 🌐 Deploy no Vercel

### Opção 1: Deploy via GitHub (Recomendado)

1. **Criar repositório no GitHub**
   - Acesse: https://github.com/new
   - Nome: `nova-era-energia-solar`
   - Público ou Privado

2. **Fazer push do código**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Nova Era"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/nova-era-energia-solar.git
   git push -u origin main
   ```

3. **Conectar no Vercel**
   - Acesse: https://vercel.com/new
   - Clique em "Import Git Repository"
   - Selecione seu repositório
   - Configure as variáveis de ambiente
   - Clique em "Deploy"

### Opção 2: Deploy via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
vercel

# Deploy para produção
vercel --prod
```

---

## 🎯 Configurar Tracking

### Meta Pixel (Facebook/Instagram Ads)

1. Acesse: https://business.facebook.com/events_manager
2. Crie um novo Pixel
3. Copie o ID do Pixel
4. Cole em `.env.local`: `NEXT_PUBLIC_META_PIXEL_ID=seu_id`
5. Adicione também no Vercel (Settings > Environment Variables)

**Eventos Rastreados:**
- PageView (automático)
- Lead (formulários)
- InitiateCheckout (simulador)
- CompleteRegistration (simulação concluída)
- Contact (WhatsApp)
- ViewContent (produtos)
- AddToCart (interesse em produto)

### Google Analytics

1. Acesse: https://analytics.google.com
2. Crie uma nova propriedade
3. Copie o Measurement ID (formato: G-XXXXXXXXXX)
4. Cole em `.env.local`: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
5. Adicione também no Vercel

**Eventos Rastreados:**
- page_view (automático)
- generate_lead
- begin_checkout
- sign_up
- click_whatsapp
- view_item
- add_to_cart

---

## 🔗 URLs das Páginas

Após o deploy, você terá:

- **Site Principal**: `https://seu-dominio.vercel.app`
- **LP Energia Solar**: `https://seu-dominio.vercel.app/lp-energia-solar`
- **LP Mobilidade**: `https://seu-dominio.vercel.app/lp-mobilidade`

---

## 📱 Configurar Domínio Personalizado

### No Vercel:

1. Vá em: Settings > Domains
2. Adicione seu domínio: `www.novaera.com.br`
3. Configure os DNS conforme instruções

### No Registro.br (ou seu registrador):

Adicione os registros DNS:

```
Tipo: A
Nome: @
Valor: 76.76.21.21

Tipo: CNAME
Nome: www
Valor: cname.vercel-dns.com
```

---

## ✅ Checklist Pós-Deploy

- [ ] Site principal funcionando
- [ ] Landing pages acessíveis
- [ ] Formulários enviando para WhatsApp
- [ ] Botão WhatsApp flutuante funcionando
- [ ] Meta Pixel rastreando
- [ ] Google Analytics rastreando
- [ ] Menu mobile funcionando
- [ ] Site responsivo em mobile/tablet/desktop
- [ ] Domínio personalizado configurado (opcional)

---

## 📊 Monitorar Conversões

### Facebook Events Manager
- Acesse: https://business.facebook.com/events_manager
- Verifique se os eventos estão sendo recebidos
- Teste com "Test Events"

### Google Analytics
- Acesse: https://analytics.google.com
- Vá em: Realtime > Events
- Navegue no site e veja os eventos em tempo real

---

## 🎨 Personalização para Tráfego Pago

### Meta Ads (Facebook/Instagram)

**LP Energia Solar:**
```
URL: https://seu-dominio.vercel.app/lp-energia-solar
Pixel: Configurado ✓
Conversão: Lead, CompleteRegistration
```

**LP Mobilidade:**
```
URL: https://seu-dominio.vercel.app/lp-mobilidade
Pixel: Configurado ✓
Conversão: AddToCart, Contact
```

### Google Ads

Configure as conversões importadas do Google Analytics:
- generate_lead
- begin_checkout
- sign_up

---

## 🔧 Manutenção

### Atualizar Conteúdo

1. Edite os arquivos localmente
2. Commit e push:
   ```bash
   git add .
   git commit -m "Atualização de conteúdo"
   git push
   ```
3. Vercel faz deploy automático!

### Ver Logs e Erros

- Acesse: https://vercel.com/dashboard
- Selecione seu projeto
- Vá em: Deployments > [último deploy] > Logs

---

## 📞 Suporte

Problemas? Verifique:
- Variáveis de ambiente configuradas
- Build bem-sucedido no Vercel
- Console do navegador (F12) para erros

---

## 🎯 Métricas Importantes

Acompanhe:
- **CTR** (Click-Through Rate): Taxa de cliques
- **Conversion Rate**: Taxa de conversão
- **CPC** (Custo por Clique)
- **CPL** (Custo por Lead)
- **ROI** (Retorno sobre Investimento)

---

## ✨ Dicas para Melhor Performance

1. **Otimize imagens**: Use WebP, comprima antes de subir
2. **Teste A/B**: Teste diferentes headlines e CTAs
3. **Mobile First**: 70%+ do tráfego vem de mobile
4. **Velocidade**: Site rápido = mais conversões
5. **WhatsApp**: Responda rápido aos leads!

---

Desenvolvido com 💙💛 para Nova Era Energia Solar

