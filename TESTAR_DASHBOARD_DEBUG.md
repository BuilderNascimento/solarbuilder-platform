# 🔧 TESTAR DASHBOARD COM DEBUG

## ✅ **MELHORIAS FEITAS:**

### **1. Rural e Industrial Adicionados** ✅
- Calculadora já tinha as 4 opções
- Dashboard agora filtra Rural e Industrial
- Cores diferentes para cada tipo:
  - 🔵 Residencial = Azul
  - 🟣 Comercial = Roxo
  - 🟢 Rural = Verde
  - 🟠 Industrial = Laranja

### **2. Debug Melhorado** 🔍
- Console mostra mensagens detalhadas
- Alertas em caso de erro
- Contadores de leads no console

---

## 🧪 **TESTE COM DEBUG ATIVADO:**

### **PASSO 1: Recarregar Dashboard**
1. Abra o dashboard
2. Pressione **F12** (abrir Console)
3. Recarregue a página (**F5** ou **Ctrl+R**)

### **PASSO 2: Verificar no Console**

**Você deve ver:**
```
🔄 Buscando leads do Firebase...
📊 Leads encontrados: 3
✅ Leads carregados: 3
```

**Se aparecer erro:**
```
❌ Erro ao carregar leads: [mensagem do erro]
```

---

## 🔍 **DIAGNOSTICAR O PROBLEMA:**

### **CENÁRIO A: "Leads encontrados: 0"**
**Problema:** Firebase não tem leads
**Solução:**
1. Vá ao Firebase Console
2. Verifique se tem documentos na coleção "leads"
3. Se não tiver, faça uma simulação no site

### **CENÁRIO B: "Permission denied" ou "Insufficient permissions"**
**Problema:** Regras do Firestore bloqueando leitura
**Solução:** Configure as regras para permitir leitura no dashboard

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
    match /leads/{leadId} {
      allow create: if true;
      allow read: if true;  // ← ADICIONE ISSO
      allow update, delete: if false;
    }
  }
}
```

### **CENÁRIO C: "Firebase not initialized"**
**Problema:** Arquivo `.env.local` não carregado
**Solução:**
1. Verifique se `.env.local` existe
2. Reinicie o servidor
3. Veja se aparece "Environments: .env.local" ao iniciar

---

## 📋 **CHECKLIST DE DEBUG:**

Execute cada passo e marque:

- [ ] **1. Abri o Console (F12)**
- [ ] **2. Recarreguei o dashboard (F5)**
- [ ] **3. Vi mensagem "🔄 Buscando leads"**
- [ ] **4. Vi "📊 Leads encontrados: X"**
- [ ] **5. Vi "✅ Leads carregados: X"**
- [ ] **6. Leads apareceram na tabela**

---

## 🎯 **COMANDOS ÚTEIS NO CONSOLE:**

### **Ver leads no estado:**
```javascript
// Abra o Console (F12) e digite:
console.log(leads)
```

### **Forçar atualização:**
Clique no botão **"Atualizar"** (azul) no header

---

## 💡 **TESTE RURAL E INDUSTRIAL:**

### **1. Fazer Simulação Rural:**
1. Vá ao site: http://localhost:3000
2. Preencha a calculadora
3. **Tipo:** Selecione "Rural"
4. Clique em "Calcular"

### **2. Verificar no Dashboard:**
1. Volte ao dashboard
2. Clique em "Atualizar"
3. O lead deve aparecer com badge **VERDE** 🟢

### **3. Fazer Simulação Industrial:**
1. Repita o processo
2. **Tipo:** Selecione "Industrial"
3. No dashboard deve aparecer com badge **LARANJA** 🟠

### **4. Testar Filtros:**
1. No dashboard, use o dropdown de filtros
2. Selecione "Rural" → Mostra apenas Rural
3. Selecione "Industrial" → Mostra apenas Industrial
4. Selecione "Todos os Tipos" → Mostra todos

---

## 📱 **ME ENVIE:**

Depois de testar, me envie:

### **Se FUNCIONAR:**
```
✅ Funcionou!
📊 Total de leads: X
🟢 Rural: X
🟠 Industrial: X
```

### **Se DER ERRO:**
```
❌ Erro!
📸 Print do console (ou copie a mensagem)
🔍 Passo onde travou: [qual passo?]
```

---

## 🔧 **SOLUÇÃO RÁPIDA:**

Se nada aparecer:

### **1. Verificar Firebase Console:**
```
https://console.firebase.google.com/
→ Projeto: energia-solar-2234c
→ Firestore Database
→ Coleção: leads
→ Tem documentos? 
```

### **2. Atualizar Regras:**
```javascript
// Adicione "allow read: if true;" nas regras
match /leads/{leadId} {
  allow create: if true;
  allow read: if true;  // ← ISSO
  allow update, delete: if false;
}
```

### **3. Reiniciar Servidor:**
```powershell
# Ctrl+C no terminal
npm run dev
```

---

🔍 **TESTE AGORA COM O CONSOLE (F12) ABERTO!**

**Me diga o que aparece no console!**

