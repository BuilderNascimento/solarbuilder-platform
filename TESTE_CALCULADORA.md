# 🧪 TESTE DA CALCULADORA - DIAGNÓSTICO

## 🔍 VAMOS DESCOBRIR O PROBLEMA:

### **TESTE 1: Página Simples (Isolada)**

1. **Acesse:** http://localhost:3000/test-calculadora.html

2. **Preencha:**
   - Conta: `350`
   - Localização: `Garça/SP`
   - Tipo: `Residencial`
   - Nome: `Teste`
   - WhatsApp: `14999999999`
   - Email: `teste@teste.com`

3. **Clique em "Calcular"**

4. **O que deve aparecer:**
   - ✅ Economia mensal
   - ✅ Economia anual
   - ✅ Retorno do investimento
   - ✅ Redução de CO2
   - ✅ Árvores
   - ✅ "Lead salvo com sucesso!"

5. **Abra o Console (F12) e veja se há erros**

---

### **SE O TESTE 1 FUNCIONAR:**
✅ **Firebase está OK!**  
❌ **Problema está no componente Hero.tsx**

### **SE O TESTE 1 NÃO FUNCIONAR:**
❌ **Firebase não está configurado corretamente**  
→ Precisa configurar as regras do Firestore

---

## 🔒 CONFIGURAR REGRAS DO FIRESTORE:

### **Firebase Console:**
1. https://console.firebase.google.com/
2. Projeto: **"Energia Solar"**
3. Menu: **Firestore Database**
4. Aba: **"Regras"**
5. Cole este código:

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

6. Clique em **"Publicar"**

---

## 🧪 TESTE 2: Calculadora Principal

1. **Acesse:** http://localhost:3000

2. **Preencha o Simulador Solar** (primeira seção)

3. **Abra o Console (F12) ANTES de clicar em calcular**

4. **Clique em "Calcular Minha Economia"**

5. **Veja no Console:**
   - Se aparecer **"✅ Lead capturado com sucesso!"** → FUNCIONA!
   - Se aparecer **erro vermelho** → Me envie o erro completo

---

## 📋 ME ENVIE:

1. **Teste 1 funcionou?** (Sim/Não)
2. **Teste 2 funcionou?** (Sim/Não)
3. **Se deu erro, qual foi a mensagem?** (copie do Console - F12)
4. **O modal de resultados apareceu?** (Sim/Não)

---

## 🎯 POSSÍVEIS ERROS E SOLUÇÕES:

### ❌ "Permission denied" ou "Missing or insufficient permissions"
**Solução:** Configure as regras do Firestore (instruções acima)

### ❌ "Firebase not configured" ou "undefined"
**Solução:** Arquivo `.env.local` não está sendo carregado
- Reinicie o servidor: Para (Ctrl+C) e `npm run dev`

### ❌ "Network error" ou "Failed to fetch"
**Solução:** Problema de conexão com Firebase
- Verifique se as credenciais estão corretas

### ❌ Nada acontece, botão fica "pensando"
**Solução:** Erro no JavaScript
- Abra Console (F12) e me envie o erro

---

🧪 **TESTE AGORA E ME AVISE O RESULTADO!**

