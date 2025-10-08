# Script para criar o arquivo .env.local automaticamente

$conteudo = @"
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC24G4iYiTAkb_rusqZbhibSwuDpC71dqI
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=energia-solar-2234c.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=energia-solar-2234c
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=energia-solar-2234c.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=483337748223
NEXT_PUBLIC_FIREBASE_APP_ID=1:483337748223:web:71e3efaa15b0cd0297d6ca
"@

$caminhoArquivo = ".env.local"

$conteudo | Out-File -FilePath $caminhoArquivo -Encoding utf8 -NoNewline

Write-Host "✅ Arquivo .env.local criado com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "🔄 AGORA:" -ForegroundColor Yellow
Write-Host "1. Pressione Ctrl+C no terminal do servidor" -ForegroundColor Cyan
Write-Host "2. Execute: npm run dev" -ForegroundColor Cyan
Write-Host "3. Teste a calculadora novamente" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Não esqueça de configurar as regras do Firestore!" -ForegroundColor Yellow
Write-Host "   Veja: CRIAR_ENV_LOCAL.txt (Passo 3)" -ForegroundColor Gray

