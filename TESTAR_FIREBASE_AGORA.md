# 🧪 TESTAR FIREBASE - PASSO A PASSO

## ✅ **O QUE JÁ FIZEMOS:**

1. ✅ Arquivo `.env.local` criado
2. ✅ Regras do Firestore configuradas
3. ✅ Servidor pronto para iniciar

---

## 🚀 **PASSO 4: INICIAR O SERVIDOR**

### **Abra um terminal PowerShell e execute:**

```powershell
cd "C:\Users\Antonio Nascimento\Desktop\ENERGIA SOLAR NOVO"
npm run dev
```

### **Aguarde aparecer:**
```
▲ Next.js 14.2.33
- Local:        http://localhost:3000
- Environments: .env.local  ← IMPORTANTE: Deve aparecer isso!

✓ Ready in XXXXms
```

**Se aparecer "Environments: .env.local" significa que o Firebase está carregado!** ✅

---

## 🧪 **PASSO 5: TESTAR A CALCULADORA**

### **1. Abra o navegador:**
```
http://localhost:3000
```

### **2. Recarregue sem cache:**
Pressione: `Ctrl + Shift + R`

### **3. Abra o Console do navegador:**
Pressione: `F12` ou `Ctrl + Shift + I`

### **4. Preencha o simulador solar:**
- Conta de luz: `500`
- Localização: `Garça/SP`
- Tipo: `Residencial`
- Nome: `Teste Firebase`
- WhatsApp: `14999999999`
- Email: `teste@teste.com`

### **5. Clique em "Calcular Minha Economia"**

---

## ✅ **O QUE DEVE ACONTECER:**

### **1. Modal de resultados aparece** 
Com economia, ROI, CO2, árvores

### **2. No Console (F12) aparece:**
```
✅ Lead capturado com sucesso! ID: abc123xyz456
```

### **3. No Firebase Console:**
1. Acesse: https://console.firebase.google.com/
2. Projeto: energia-solar-2234c
3. Firestore Database
4. Você deve ver a coleção: **leads**
5. Clique em **leads**
6. Deve ter um documento com os dados que você preencheu! 🎉

---

## ⚠️ **SE DER ERRO:**

### **Erro no Console:**
```
⚠️ Erro ao salvar lead no Firebase: [erro]
```

**Possíveis causas:**
1. Regras do Firestore não foram publicadas corretamente
2. Arquivo `.env.local` não foi carregado

**Solução:**
- Reinicie o servidor (Ctrl+C e npm run dev de novo)
- Verifique se aparece "Environments: .env.local" ao iniciar

---

## 📋 **CHECKLIST DE TESTE:**

- [ ] Servidor iniciou com "Environments: .env.local"
- [ ] Site abriu bonito (com CSS)
- [ ] Preencheu a calculadora
- [ ] Modal apareceu com resultados
- [ ] Console mostrou "✅ Lead capturado"
- [ ] Lead apareceu no Firebase Console

---

## 🎯 **DEPOIS DO TESTE:**

**Me avise:**
- ✅ "funcionou, lead foi salvo"
- ⚠️ "deu erro: [mensagem do erro]"
- ❓ "não entendi o passo X"

---

🧪 **COMECE AGORA E ME AVISE O RESULTADO!**

