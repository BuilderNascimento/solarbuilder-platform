# 🔥 Guia de Configuração do Firebase

Este guia vai te ajudar a configurar o Google Firebase para capturar leads do seu site.

---

## 📋 Passo 1: Criar Projeto no Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Clique em **"Adicionar projeto"**
3. Dê um nome para o projeto (ex: "nova-era-energia")
4. Desabilite o Google Analytics (opcional)
5. Clique em **"Criar projeto"**

---

## ⚙️ Passo 2: Registrar seu App Web

1. No painel do projeto, clique no ícone **Web** (`</>`)
2. Dê um apelido para o app (ex: "Nova Era Website")
3. **NÃO** marque a opção "Firebase Hosting"
4. Clique em **"Registrar app"**
5. Copie as credenciais que aparecerem (você vai precisar delas no próximo passo)

---

## 🔑 Passo 3: Configurar Variáveis de Ambiente

1. Crie um arquivo chamado `.env.local` na raiz do projeto
2. Copie o conteúdo do arquivo `.env.local.example`
3. Substitua os valores pelas credenciais do seu Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=nova-era-energia.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=nova-era-energia
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=nova-era-energia.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-ABC123XYZ
```

4. **IMPORTANTE:** O arquivo `.env.local` está no `.gitignore` e não será enviado para o GitHub (segurança!)

---

## 🗄️ Passo 4: Criar o Firestore Database

1. No menu lateral do Firebase Console, clique em **"Firestore Database"**
2. Clique em **"Criar banco de dados"**
3. Escolha o modo de produção: **"Iniciar no modo de produção"**
4. Escolha a localização: **"southamerica-east1 (São Paulo)"** (mais próximo do Brasil)
5. Clique em **"Ativar"**

---

## 🔒 Passo 5: Configurar Regras de Segurança

1. No Firestore Database, clique na aba **"Regras"**
2. Substitua as regras pelo código abaixo:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir apenas escrita (criar leads)
    match /leads/{leadId} {
      allow create: if true; // Qualquer um pode criar um lead
      allow read, update, delete: if false; // Ninguém pode ler/editar/deletar pelo site
    }
  }
}
```

3. Clique em **"Publicar"**

**Por que essas regras?**
- `allow create: if true` → Qualquer pessoa pode enviar um lead pelo formulário
- `allow read, update, delete: if false` → Ninguém pode ler, editar ou deletar leads pelo site (apenas pelo Firebase Console)

---

## 📊 Passo 6: Testar a Captura de Leads

1. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

2. Acesse http://localhost:3000

3. Preencha o formulário do **Simulador Solar** e envie

4. Verifique no Firebase Console → Firestore Database se o lead foi salvo

Você deverá ver uma coleção chamada **"leads"** com um documento contendo:
- `nome`
- `whatsapp`
- `email`
- `contaLuz`
- `localizacao`
- `tipo`
- `economyPerMonth`
- `economyPerYear`
- `investmentReturn`
- `co2Reduction`
- `treesEquivalent`
- `source` (de onde veio o lead)
- `createdAt` (data/hora)
- `status` ("novo")
- `platform` ("website")

---

## 📱 Passo 7: Acessar os Leads

### Opção 1: Pelo Firebase Console (Recomendado)

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Selecione seu projeto
3. Menu lateral → **Firestore Database**
4. Navegue pela coleção **leads**
5. Você pode exportar os dados, filtrar, ordenar, etc.

### Opção 2: Exportar para Excel/CSV

1. No Firestore Database, selecione a coleção **leads**
2. Use extensões do Firebase ou scripts personalizados para exportar
3. Ou use uma ferramenta como [Firestore Export](https://github.com/dalenguyen/firestore-backup-restore)

### Opção 3: Criar um Painel Admin (Futuro)

No futuro, podemos criar um painel administrativo no próprio site onde você possa:
- Ver todos os leads em tempo real
- Filtrar por data, status, localização
- Exportar relatórios
- Marcar leads como "contatado", "convertido", etc.

---

## 🎯 Estrutura dos Dados Salvos

Cada lead salvo terá a seguinte estrutura:

```json
{
  "nome": "João Silva",
  "whatsapp": "(14) 99999-9999",
  "email": "joao@email.com",
  "contaLuz": "350.00",
  "localizacao": "Garça/SP",
  "tipo": "Residencial",
  "economyPerMonth": 245.00,
  "economyPerYear": 2940.00,
  "investmentReturn": 4.8,
  "co2Reduction": 2800,
  "treesEquivalent": 140,
  "source": "calculadora-hero",
  "createdAt": "2025-10-08T20:00:00Z",
  "status": "novo",
  "platform": "website",
  "userAgent": "Mozilla/5.0..."
}
```

---

## ⚠️ Importante: Reiniciar o Servidor

Sempre que você alterar o arquivo `.env.local`, você precisa:

1. Parar o servidor (Ctrl + C no terminal)
2. Iniciar novamente com `npm run dev`

---

## 🆘 Problemas Comuns

### Erro: "Firebase not configured"
- Verifique se o arquivo `.env.local` existe e está configurado corretamente
- Reinicie o servidor depois de criar o `.env.local`

### Erro: "Permission denied"
- Verifique as regras de segurança do Firestore
- Certifique-se de que `allow create: if true` está configurado

### Leads não aparecem no Firebase
- Abra o Console do navegador (F12) e verifique se há erros
- Verifique se as credenciais do Firebase estão corretas no `.env.local`

---

## 🎉 Pronto!

Agora seu site está capturando leads automaticamente no Firebase! 🚀

Todos os dados ficam salvos em tempo real e você pode acessá-los a qualquer momento pelo Firebase Console.

**Próximos passos:**
- Configurar notificações por email quando um novo lead chegar
- Criar um painel admin personalizado
- Integrar com CRM (HubSpot, RD Station, etc.)

