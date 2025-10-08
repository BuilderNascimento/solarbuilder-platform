# 🔒 PASSO 3: CONFIGURAR REGRAS DO FIRESTORE

## 📋 **SIGA ESTES PASSOS:**

---

### **1. ACESSE O FIREBASE CONSOLE**

🔗 **Link:** https://console.firebase.google.com/

---

### **2. SELECIONE SEU PROJETO**

- Procure por: **"energia-solar-2234c"** ou **"Energia Solar"**
- Clique no projeto para abrir

---

### **3. ACESSE O FIRESTORE DATABASE**

No menu lateral esquerdo:
- Procure por: **"Firestore Database"**
- Clique nele

**Se ainda não criou o banco:**
- Clique em **"Criar banco de dados"**
- Escolha: **"Iniciar no modo de produção"**
- Localização: **"southamerica-east1 (São Paulo)"** (ou qualquer outra)
- Clique em **"Ativar"**

---

### **4. CONFIGURAR AS REGRAS**

1. Na página do Firestore, procure pela aba: **"Regras"** (Rules)
2. Clique na aba **"Regras"**
3. Você verá um editor de código

---

### **5. APAGUE TODO O CONTEÚDO**

**Selecione tudo (Ctrl + A) e delete**

---

### **6. COLE ESTE CÓDIGO:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Regra padrão: nega tudo
    match /{document=**} {
      allow read, write: if false;
    }
    
    // Permite APENAS criar novos leads (captura de formulário)
    match /leads/{leadId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

---

### **7. PUBLICAR AS REGRAS**

- Clique no botão: **"Publicar"** (Publish)
- Aguarde a mensagem de sucesso

---

## ✅ **PRONTO!**

As regras do Firestore estão configuradas!

---

## 📋 **O QUE ESSAS REGRAS FAZEM:**

✅ **Permite:** Criar novos leads (quando alguém preenche o formulário)
❌ **Bloqueia:** Ler, atualizar ou deletar leads (segurança)

---

## 🎯 **PRÓXIMO PASSO:**

Quando terminar, **ME AVISE** que vou te ajudar a testar! 🚀

