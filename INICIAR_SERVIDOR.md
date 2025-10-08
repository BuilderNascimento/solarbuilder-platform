# 🚀 INICIAR O SERVIDOR - PASSO A PASSO

## 🖥️ **ABRA UM TERMINAL POWERSHELL:**

1. **Pressione:** `Windows + X`
2. **Escolha:** "Terminal" ou "Windows PowerShell"

---

## 📂 **NAVEGUE ATÉ A PASTA DO PROJETO:**

```powershell
cd "C:\Users\Antonio Nascimento\Desktop\ENERGIA SOLAR NOVO"
```

---

## ▶️ **INICIE O SERVIDOR:**

```powershell
npm run dev
```

---

## ✅ **AGUARDE APARECER:**

```
▲ Next.js 14.2.33
- Local:        http://localhost:3000

✓ Ready in XXXXms
```

---

## 🌐 **ABRA O NAVEGADOR:**

```
http://localhost:3000
```

---

## ⚠️ **SE DER ERRO "ENOENT: no such file":**

Certifique-se de estar na pasta correta:

```powershell
Get-Location
```

Deve mostrar:
```
C:\Users\Antonio Nascimento\Desktop\ENERGIA SOLAR NOVO
```

---

## ⚠️ **SE DER ERRO "Port 3000 is already in use":**

Mate os processos Node e tente de novo:

```powershell
taskkill /f /im node.exe
npm run dev
```

---

## ⚠️ **SE O SITE ABRIR "TODO FEIO" (SEM CSS):**

1. Pare o servidor: `Ctrl + C`
2. Limpe o cache: `npm run build`
3. Inicie de novo: `npm run dev`
4. Recarregue a página: `Ctrl + Shift + R`

---

## 🎯 **CHECKLIST:**

- [ ] Terminal aberto na pasta correta
- [ ] Executou `npm run dev`
- [ ] Viu a mensagem "Ready"
- [ ] Abriu http://localhost:3000
- [ ] Site está bonito (com CSS)
- [ ] Calculadora funciona

---

🚀 **EXECUTE AGORA NO TERMINAL!**

