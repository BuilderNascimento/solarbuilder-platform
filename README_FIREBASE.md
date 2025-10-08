# 🔥 Firebase - Captura de Leads

## ✅ O que foi implementado?

O Firebase foi integrado ao seu site para capturar automaticamente todos os leads que preencherem o **Simulador Solar**.

Cada vez que alguém preencher o formulário, os dados serão salvos automaticamente no Firebase Firestore com:
- Nome, WhatsApp, Email, Localização, Tipo
- Valor da conta de luz
- Economia calculada (mensal e anual)
- Retorno do investimento
- Impacto ambiental (CO2 e árvores)
- Data/hora, origem, status

---

## 🚀 Como Configurar (5 minutos)

### 1️⃣ Criar Projeto no Firebase

1. Acesse: https://console.firebase.google.com/
2. Clique em **"Adicionar projeto"**
3. Nome: `nova-era-energia` (ou qualquer nome)
4. Desabilite Analytics (opcional)
5. Clique em **"Criar projeto"**

### 2️⃣ Registrar App Web

1. No projeto, clique no ícone **`</>`** (Web)
2. Apelido: `Nova Era Website`
3. **NÃO** marque Firebase Hosting
4. Clique em **"Registrar app"**
5. **COPIE** as credenciais que aparecerem

### 3️⃣ Criar Arquivo de Configuração

1. Na raiz do projeto, crie um arquivo chamado `.env.local`
2. Cole este conteúdo e substitua pelos seus dados do Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu-projeto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4️⃣ Criar Banco de Dados Firestore

1. No Firebase Console, menu lateral → **"Firestore Database"**
2. Clique em **"Criar banco de dados"**
3. Modo: **"Produção"**
4. Localização: **"southamerica-east1 (São Paulo)"**
5. Clique em **"Ativar"**

### 5️⃣ Configurar Regras de Segurança

1. No Firestore, aba **"Regras"**
2. Substitua pelo código abaixo:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /leads/{leadId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

3. Clique em **"Publicar"**

### 6️⃣ Reiniciar o Servidor

**IMPORTANTE:** Sempre que criar/alterar o `.env.local`:

```bash
# Pare o servidor (Ctrl + C)
# Inicie novamente:
npm run dev
```

---

## 📊 Acessar os Leads

1. Acesse: https://console.firebase.google.com/
2. Selecione seu projeto
3. Menu → **Firestore Database**
4. Coleção: **`leads`**

Lá você verá todos os leads em tempo real! 🎉

---

## 📱 Exemplo de Lead Capturado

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
  "createdAt": "2025-10-08 17:30:00",
  "status": "novo"
}
```

---

## ⚠️ Importante

- **O arquivo `.env.local` NÃO vai para o GitHub** (está no .gitignore)
- Guarde suas credenciais do Firebase em lugar seguro
- As regras de segurança permitem apenas **criar** leads (não ler/editar/deletar pelo site)
- Apenas você, pelo Firebase Console, pode ver e gerenciar os leads

---

## 🆘 Precisa de Ajuda?

### Erro: "Permission denied"
→ Verifique as regras de segurança do Firestore

### Erro: "Firebase not configured"
→ Verifique se o `.env.local` existe e reinicie o servidor

### Leads não aparecem no Firebase
→ Abra o Console do navegador (F12) e veja se há erros

---

## 🎉 Pronto!

Agora todos os leads do seu site são capturados automaticamente no Firebase!

**Próximos passos:**
- ✅ Você pode exportar os dados para Excel
- ✅ Integrar com email/notificações
- ✅ Criar dashboard personalizado

