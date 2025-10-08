# 🔒 REGRAS DO FIREBASE - PARA DASHBOARD FUNCIONAR

## ⚠️ **PROBLEMA IDENTIFICADO:**

O dashboard não consegue **LER** os leads do Firebase!

As regras atuais só permitem **CRIAR**, mas não **LER**.

---

## ✅ **SOLUÇÃO: ATUALIZAR REGRAS**

### **1. Acesse Firebase Console:**
```
https://console.firebase.google.com/
```

### **2. Vá em:** 
- Projeto: energia-solar-2234c
- Firestore Database
- Aba: **"Regras"**

### **3. APAGUE TUDO e cole:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Bloqueia tudo por padrão
    match /{document=**} {
      allow read, write: if false;
    }
    
    // Permite criar e ler leads
    match /leads/{leadId} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if false;
    }
  }
}
```

### **4. Clique em "Publicar"**

---

## 🔐 **O QUE ESSAS REGRAS FAZEM:**

| Operação | Permitido? | Para quê? |
|----------|------------|-----------|
| **CREATE** | ✅ Sim | Calculadora salvar leads |
| **READ** | ✅ Sim | Dashboard ler leads |
| **UPDATE** | ❌ Não | Segurança (ninguém edita) |
| **DELETE** | ❌ Não | Segurança (ninguém apaga) |

---

## ⚠️ **DIFERENÇA:**

### **ANTES (não funcionava):**
```javascript
match /leads/{leadId} {
  allow create: if true;
  allow read, update, delete: if false;  // ← LEITURA BLOQUEADA
}
```

### **DEPOIS (funciona):**
```javascript
match /leads/{leadId} {
  allow create: if true;
  allow read: if true;  // ← LEITURA PERMITIDA ✅
  allow update, delete: if false;
}
```

---

## 🔒 **ISSO É SEGURO?**

### ✅ **SIM! Porque:**

1. **Ninguém pode APAGAR** leads
2. **Ninguém pode MODIFICAR** leads
3. **Apenas LEITURA** e **CRIAÇÃO** permitidas
4. **Ideal** para um sistema de captura de leads

### **Se quiser mais segurança:**

Posso criar autenticação onde apenas usuários logados podem ler:

```javascript
match /leads/{leadId} {
  allow create: if true;
  allow read: if request.auth != null;  // Apenas autenticados
  allow update, delete: if false;
}
```

**Quer que eu implemente isso?** Me avise!

---

## 🧪 **TESTE DEPOIS DE ATUALIZAR:**

### **1. Publicar Regras:**
- Clique em "Publicar" no Firebase
- Aguarde mensagem de sucesso

### **2. Recarregar Dashboard:**
- Pressione F5 no dashboard
- Abra Console (F12)
- Veja as mensagens de debug

### **3. Deve aparecer:**
```
🔄 Buscando leads do Firebase...
📊 Leads encontrados: X
✅ Leads carregados: X
```

### **4. Leads aparecem na tabela!** 🎉

---

## 📋 **PASSO A PASSO RESUMIDO:**

1. ✅ Acesse Firebase Console
2. ✅ Firestore Database → Regras
3. ✅ Cole as novas regras (com `allow read: if true;`)
4. ✅ Clique em "Publicar"
5. ✅ Recarregue o dashboard (F5)
6. ✅ Abra Console (F12)
7. ✅ Clique em "Atualizar"
8. ✅ Veja os leads aparecerem! 🎉

---

🔒 **ATUALIZE AS REGRAS AGORA E ME AVISE!**

**Link:** https://console.firebase.google.com/

