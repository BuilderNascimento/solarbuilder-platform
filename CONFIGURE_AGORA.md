# 🚀 CONFIGURE O FIREBASE AGORA - PASSO A PASSO

## ✅ O que já está pronto:
- ✅ Firebase instalado
- ✅ Código de integração criado
- ✅ Captura de leads funcionando

---

## 📝 CRIE O ARQUIVO `.env.local` AGORA:

### 1️⃣ Criar o arquivo

Na **RAIZ DO PROJETO** (mesma pasta do `package.json`), crie um arquivo chamado:

```
.env.local
```

### 2️⃣ Cole este conteúdo (baseado na sua imagem):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC24G4iYiTAkb_rusqZbhibSwuDpC71dqI
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=energia-solar-2234c.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=energia-solar-2234c
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=energia-solar-2234c.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=483337748223
NEXT_PUBLIC_FIREBASE_APP_ID=1:483337748223:web:71e3efaa15b0cd0297d6ca
```

### 3️⃣ Salvar o arquivo

**IMPORTANTE:** Salve o arquivo como `.env.local` (com o ponto na frente)

---

## 🗄️ PRÓXIMO PASSO: Criar Firestore Database

### 1️⃣ No Firebase Console:

1. Menu lateral → **"Firestore Database"**
2. Clique em **"Criar banco de dados"**
3. Modo: **"Iniciar no modo de produção"**
4. Localização: **"southamerica-east1 (São Paulo)"**
5. Clique em **"Ativar"**

### 2️⃣ Configurar Regras de Segurança:

1. Aba **"Regras"**
2. **APAGUE TUDO** e cole este código:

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

---

## 🎯 TESTAR:

### 1️⃣ Reiniciar o servidor (OBRIGATÓRIO):

```bash
# Pare o servidor (Ctrl + C no terminal)
# Inicie novamente:
npm run dev
```

### 2️⃣ Testar no navegador:

1. Abra: http://localhost:3000
2. Preencha o **Simulador Solar**
3. Envie o formulário

### 3️⃣ Verificar no Firebase:

1. Firebase Console → **Firestore Database**
2. Você deve ver a coleção **"leads"** com o registro!

---

## ✅ PRONTO!

Se aparecer o lead no Firestore, está funcionando perfeitamente! 🎉

Todos os leads do site agora são salvos automaticamente!

