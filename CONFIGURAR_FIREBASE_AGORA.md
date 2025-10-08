# 🔥 CONFIGURAR FIREBASE - 3 PASSOS SIMPLES

## ✅ **CALCULADORA FUNCIONANDO!**

Agora vamos fazer o Firebase salvar os leads! 🚀

---

## 🚀 **OPÇÃO 1: AUTOMÁTICO (RECOMENDADO)**

### **No terminal PowerShell, execute:**

```powershell
.\criar-env-automatico.ps1
```

Se der erro de execução, execute antes:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\criar-env-automatico.ps1
```

---

## 📝 **OPÇÃO 2: MANUAL**

### **1. Crie o arquivo `.env.local`**

Na pasta do projeto:
`C:\Users\Antonio Nascimento\Desktop\ENERGIA SOLAR NOVO\.env.local`

### **2. Cole este conteúdo:**

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC24G4iYiTAkb_rusqZbhibSwuDpC71dqI
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=energia-solar-2234c.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=energia-solar-2234c
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=energia-solar-2234c.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=483337748223
NEXT_PUBLIC_FIREBASE_APP_ID=1:483337748223:web:71e3efaa15b0cd0297d6ca
```

### **3. Salve o arquivo**

---

## 🔄 **DEPOIS DE CRIAR O ARQUIVO:**

### **1. Pare o servidor:**
No terminal onde está rodando, pressione: `Ctrl + C`

### **2. Inicie novamente:**
```powershell
npm run dev
```

### **3. Teste a calculadora**

---

## 🔒 **CONFIGURAR REGRAS DO FIRESTORE:**

### **1. Acesse:** https://console.firebase.google.com/

### **2. Abra seu projeto:** energia-solar-2234c

### **3. Menu:** Firestore Database → Regras

### **4. APAGUE TUDO e cole:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
    match /leads/{leadId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

### **5. Clique em:** "Publicar"

---

## 🧪 **TESTAR:**

1. Preencha a calculadora
2. Clique em "Calcular Minha Economia"
3. Abra o Console (F12)
4. Deve aparecer: **"✅ Lead capturado com sucesso! ID: ..."**

---

## 📋 **VER OS LEADS SALVOS:**

1. https://console.firebase.google.com/
2. Firestore Database
3. Coleção: **leads**
4. Veja todos os leads capturados! 🎉

---

🔥 **COMECE PELA OPÇÃO 1 (AUTOMÁTICO)!**

