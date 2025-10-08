# 🚀 GUIA COMPLETO: DEPLOY GITHUB + VERCEL

## Deploy do projeto Nova Era Energia Solar

---

## 📋 CHECKLIST PRÉ-DEPLOY

Antes de começar, certifique-se:

- [ ] Projeto funciona localmente (`npm run dev`)
- [ ] Calculadora está funcionando
- [ ] Firebase está configurado
- [ ] Dashboard abre e funciona
- [ ] Todos os arquivos estão salvos

---

## PARTE 1: PREPARAR PROJETO PARA GIT

### **1.1 Criar arquivo `.gitignore`**

**O que é:** Lista de arquivos que o Git NÃO deve enviar (senhas, node_modules, etc)

**Ação:** Vou criar o arquivo para você automaticamente!

### **1.2 Verificar arquivos críticos**

✅ `.env.local` deve estar no `.gitignore` (senhas não vão pro GitHub)
✅ `node_modules` deve estar no `.gitignore` (pasta grande)

---

## PARTE 2: CRIAR REPOSITÓRIO NO GITHUB

### **2.1 Acessar GitHub**

1. Abra: https://github.com
2. Faça login (ou crie conta se não tiver)

### **2.2 Criar novo repositório**

1. Clique no botão verde **"New"** (canto superior direito)
2. Ou acesse: https://github.com/new

### **2.3 Configurar repositório**

```
Repository name: energia-solar-nova-era
Description: Website e calculadora de energia solar com Firebase
Visibility: 
  ○ Public (qualquer um pode ver)
  ⦿ Private (só você vê) ← RECOMENDADO

NÃO marque:
  □ Add a README file
  □ Add .gitignore
  □ Choose a license
```

3. Clique em **"Create repository"**

### **2.4 Copiar URL do repositório**

Você verá uma tela com comandos. Copie a URL que aparece, algo como:
```
https://github.com/SEU_USUARIO/energia-solar-nova-era.git
```

**Guarde essa URL!** Vamos usar no próximo passo.

---

## PARTE 3: ENVIAR CÓDIGO PARA GITHUB

### **3.1 Abrir terminal no projeto**

```bash
# Você deve estar na pasta:
# C:\Users\Antonio Nascimento\Desktop\ENERGIA SOLAR NOVO
```

### **3.2 Inicializar Git** (se ainda não fez)

```bash
git init
```

**Resposta esperada:**
```
Initialized empty Git repository in ...
```

### **3.3 Configurar Git** (primeira vez apenas)

```bash
git config user.name "Seu Nome"
git config user.email "seu-email@exemplo.com"
```

**Exemplo:**
```bash
git config user.name "Antonio Nascimento"
git config user.email "antonio@novaera.com.br"
```

### **3.4 Adicionar todos os arquivos**

```bash
git add .
```

**O que faz:** Prepara todos os arquivos para envio (exceto os do .gitignore)

### **3.5 Fazer primeiro commit**

```bash
git commit -m "feat: deploy inicial - calculadora solar + dashboard + firebase"
```

**Resposta esperada:**
```
[main xxxxx] feat: deploy inicial...
 XX files changed, XXXX insertions(+)
```

### **3.6 Conectar com GitHub**

Cole a URL que você copiou no passo 2.4:

```bash
git remote add origin https://github.com/SEU_USUARIO/energia-solar-nova-era.git
```

**Substitua `SEU_USUARIO` pelo seu usuário do GitHub!**

### **3.7 Renomear branch para `main`**

```bash
git branch -M main
```

### **3.8 ENVIAR para GitHub!** 🚀

```bash
git push -u origin main
```

**Na primeira vez, vai pedir:**
- Usuário do GitHub
- Senha (ou Personal Access Token)

**Se pedir Personal Access Token:**
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token" (classic)
3. Marque: `repo` (full control)
4. Gere o token
5. Copie e cole como senha

**Resposta esperada:**
```
Enumerating objects: ...
Writing objects: 100%
Branch 'main' set up to track remote branch 'main'
```

### **3.9 Verificar no GitHub**

1. Acesse: https://github.com/SEU_USUARIO/energia-solar-nova-era
2. Você deve ver todos os arquivos!
3. ✅ Verifique que `.env.local` NÃO está lá (segurança!)

---

## PARTE 4: DEPLOY NA VERCEL

### **4.1 Acessar Vercel**

1. Abra: https://vercel.com
2. Clique em **"Sign Up"** ou **"Login"**
3. Escolha: **"Continue with GitHub"**
4. Autorize a Vercel a acessar seu GitHub

### **4.2 Importar projeto**

1. No dashboard da Vercel, clique em **"Add New"**
2. Selecione **"Project"**
3. Você verá uma lista de repositórios do GitHub
4. Procure: **"energia-solar-nova-era"**
5. Clique em **"Import"**

### **4.3 Configurar projeto**

```
Project Name: energia-solar-nova-era
Framework Preset: Next.js (detecta automaticamente)
Root Directory: ./ (deixe assim)
Build Command: npm run build (automático)
Output Directory: .next (automático)
Install Command: npm install (automático)
```

### **4.4 IMPORTANTE: Configurar Variáveis de Ambiente**

**⚠️ CRÍTICO! O Firebase não funciona sem isso!**

Na seção **"Environment Variables"**, adicione:

```
NEXT_PUBLIC_FIREBASE_API_KEY
AIzaSyC24G4iYiTAkb_rusqZbhibSwuDpC71dqI

NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
energia-solar-2234c.firebaseapp.com

NEXT_PUBLIC_FIREBASE_PROJECT_ID
energia-solar-2234c

NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
energia-solar-2234c.firebasestorage.app

NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
483337748223

NEXT_PUBLIC_FIREBASE_APP_ID
1:483337748223:web:71e3efaa15b0cd0297d6ca
```

**Como adicionar:**
1. Nome da variável: `NEXT_PUBLIC_FIREBASE_API_KEY`
2. Valor: `AIzaSyC24G4iYiTAkb_rusqZbhibSwuDpC71dqI`
3. Clique em **"Add"**
4. Repita para todas as 6 variáveis

### **4.5 Deploy!** 🚀

1. Clique em **"Deploy"**
2. Aguarde 2-5 minutos
3. ☕ Tome um café

**Você verá:**
```
Building...
Deploying...
✅ Deployment Complete!
```

### **4.6 Acessar site!**

Você receberá uma URL tipo:
```
https://energia-solar-nova-era.vercel.app
```

**Clique e teste:**
- [ ] Site abre?
- [ ] Calculadora funciona?
- [ ] Preenche formulário?
- [ ] Clica em calcular?
- [ ] Vê os resultados?
- [ ] Firebase salva? (cheque Firebase Console)
- [ ] Dashboard abre? (`/admin/login`)

---

## PARTE 5: CONFIGURAR DOMÍNIO PRÓPRIO (OPCIONAL)

### **5.1 Se você tem um domínio (ex: novaera.com.br)**

1. No dashboard da Vercel, vá em **"Settings"**
2. Clique em **"Domains"**
3. Adicione seu domínio
4. Configure os DNS conforme instruções da Vercel

### **5.2 Se NÃO tem domínio**

Use a URL da Vercel mesmo:
```
https://energia-solar-nova-era.vercel.app
```

Você pode comprar domínio depois em:
- Registro.br (domínios .br)
- Namecheap
- GoDaddy

---

## PARTE 6: FIREBASE - AUTORIZAR DOMÍNIO VERCEL

### **6.1 Acessar Firebase Console**

1. Abra: https://console.firebase.google.com
2. Selecione projeto: **energia-solar-2234c**
3. Vá em **"Authentication"** (menu lateral)
4. Clique na aba **"Settings"**
5. Role até **"Authorized domains"**

### **6.2 Adicionar domínio Vercel**

1. Clique em **"Add domain"**
2. Cole: `energia-solar-nova-era.vercel.app` (ou seu domínio)
3. Salve

**Sem isso, Firebase pode bloquear requisições do site em produção!**

---

## PARTE 7: ATUALIZAÇÕES FUTURAS

### **7.1 Fazer mudanças no código**

1. Edite arquivos localmente
2. Teste: `npm run dev`
3. Funciona? Continue:

### **7.2 Enviar atualização para GitHub**

```bash
git add .
git commit -m "feat: descrição da mudança"
git push
```

### **7.3 Deploy automático!**

⚡ **A Vercel detecta automaticamente e faz deploy sozinha!**

- Sem precisar fazer nada
- Deploy automático a cada push
- 2-3 minutos e está no ar

---

## PARTE 8: TROUBLESHOOTING

### **Problema: Build falhou na Vercel**

**Solução:**
1. Veja o log de erro na Vercel
2. Geralmente é falta de variáveis de ambiente
3. Verifique todas as 6 variáveis do Firebase

### **Problema: Firebase não funciona em produção**

**Solução:**
1. Verificar variáveis de ambiente na Vercel
2. Verificar domínio autorizado no Firebase
3. Checar Firebase Console → Project Settings → Authorized domains

### **Problema: "This site can't be reached"**

**Solução:**
1. Aguardar alguns minutos (propagação DNS)
2. Limpar cache do navegador (Ctrl + Shift + R)
3. Tentar em navegador anônimo

### **Problema: Dashboard não abre (404)**

**Solução:**
1. Verificar se rota existe: `/admin/login`
2. No Next.js 14, deve estar em: `app/admin/login/page.tsx`
3. Re-deploy na Vercel

### **Problema: "Authentication failed"**

**Solução:**
1. GitHub pede Personal Access Token
2. Acesse: https://github.com/settings/tokens
3. Gere novo token com permissão `repo`
4. Use como senha no `git push`

---

## 📋 CHECKLIST FINAL

### **GitHub:**
- [ ] Repositório criado
- [ ] Código enviado (`git push`)
- [ ] `.env.local` NÃO está no GitHub
- [ ] Todos os arquivos aparecem

### **Vercel:**
- [ ] Projeto importado do GitHub
- [ ] 6 variáveis de ambiente configuradas
- [ ] Deploy concluído com sucesso
- [ ] Site está no ar

### **Firebase:**
- [ ] Domínio Vercel autorizado
- [ ] Calculadora salva leads
- [ ] Dashboard mostra leads

### **Testes:**
- [ ] Site abre na URL da Vercel
- [ ] Calculadora funciona
- [ ] Firebase salva dados
- [ ] Dashboard abre (`/admin/login`)
- [ ] Login funciona (admin/novaera2024)
- [ ] WhatsApp abre corretamente

---

## 🎯 RESUMO DOS COMANDOS

### **Git (local → GitHub):**
```bash
git init
git add .
git commit -m "feat: deploy inicial"
git remote add origin https://github.com/SEU_USUARIO/energia-solar-nova-era.git
git branch -M main
git push -u origin main
```

### **Atualizações futuras:**
```bash
git add .
git commit -m "feat: descrição"
git push
```

---

## 🔗 LINKS IMPORTANTES

- GitHub: https://github.com
- Vercel: https://vercel.com
- Firebase Console: https://console.firebase.google.com
- Seu site (após deploy): https://energia-solar-nova-era.vercel.app

---

## 📞 SUPORTE

Se tiver problemas:
1. Verifique logs de erro na Vercel
2. Consulte: https://vercel.com/docs
3. Verifique Firebase Console

---

🚀 **PRONTO PARA FAZER DEPLOY!**

**Próximo passo:** Vou criar o arquivo `.gitignore` agora!

