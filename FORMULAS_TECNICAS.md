# 📐 FÓRMULAS TÉCNICAS DO SIMULADOR

## Documentação completa dos cálculos implementados

---

## 1️⃣ DETECÇÃO DE TARIFA POR ESTADO

### **Tabela de Tarifas (R$/kWh) - 2024:**

```javascript
// Região Sul (tarifas mais altas)
'RS': 0.85  // Copel/RGE
'SC': 0.82  // Celesc
'PR': 0.79  // Copel

// Região Sudeste
'SP': 0.75  // Enel/CPFL
'RJ': 0.88  // Light/Enel (mais alta)
'MG': 0.76  // Cemig
'ES': 0.73  // EDP

// Região Centro-Oeste
'GO': 0.68  // Enel
'MT': 0.72  // Energisa
'MS': 0.71  // Energisa
'DF': 0.77  // Neoenergia

// Região Nordeste
'BA': 0.67, 'CE': 0.70, 'PE': 0.73
'RN': 0.72, 'PB': 0.68, 'AL': 0.69
'SE': 0.71, 'MA': 0.66, 'PI': 0.68

// Região Norte
'AM': 0.64, 'PA': 0.65, 'RO': 0.63
'AC': 0.66, 'RR': 0.69, 'AP': 0.67, 'TO': 0.70
```

### **Lógica de Detecção:**
```javascript
let tarifaKwh = 0.75 // padrão se não encontrar
for (const [uf, tarifa] of Object.entries(tarifas)) {
  if (localizacao.toUpperCase().includes(uf)) {
    tarifaKwh = tarifa
    break
  }
}
```

**Entrada:** "São Paulo, SP" → **Saída:** 0.75  
**Entrada:** "Fortaleza" → **Saída:** 0.75 (padrão)

---

## 2️⃣ HSP (HORAS DE SOL PICO) POR REGIÃO

### **Tabela de HSP (horas/dia) - Atlas Solarimétrico INPE:**

```javascript
// Nordeste (maior irradiação do Brasil)
'BA': 5.8, 'CE': 5.9 (melhor), 'PE': 5.7
'RN': 5.9 (melhor), 'PB': 5.8, 'AL': 5.7
'SE': 5.7, 'MA': 5.5, 'PI': 5.8

// Centro-Oeste (alta irradiação)
'GO': 5.5, 'MT': 5.4, 'MS': 5.3, 'DF': 5.5

// Sudeste (média)
'SP': 5.2, 'MG': 5.4, 'RJ': 5.0, 'ES': 5.3

// Sul (menor irradiação)
'PR': 4.8, 'SC': 4.5 (menor), 'RS': 4.7

// Norte (variável)
'AM': 4.6, 'PA': 5.0, 'RO': 5.1, 'AC': 4.9
'RR': 5.2, 'AP': 5.0, 'TO': 5.4
```

### **Impacto:**
- **CE/RN (5.9h):** Sistema 30% menor que SC
- **SC (4.5h):** Sistema 30% maior que CE

**Fórmula:**
```
Geração mensal = Potência × HSP × 30 dias × Eficiência
```

---

## 3️⃣ TAXA MÍNIMA DE DISPONIBILIDADE

### **Norma ANEEL:**
```javascript
const taxaMinima = 
  tipo === 'Residencial' ? 30 :   // Monofásico
  tipo === 'Comercial' ? 100 :    // Trifásico
  tipo === 'Rural' ? 100 :        // Trifásico
  tipo === 'Industrial' ? 100 :   // Trifásico
  30
```

**Impacto financeiro:**
```javascript
const taxaMinimaReais = taxaMinima × tarifaKwh

// Exemplo:
// Residencial SP: 30 kWh × 0.75 = R$ 22,50/mês
// Comercial SP: 100 kWh × 0.75 = R$ 75,00/mês
```

---

## 4️⃣ CONSUMO E GERAÇÃO NECESSÁRIA

### **Fórmula 1: Consumo mensal (kWh)**
```javascript
const consumoMensalKwh = valorConta / tarifaKwh
```

**Exemplo:**
```
Conta: R$ 500
Tarifa SP: R$ 0.75/kWh
Consumo = 500 / 0.75 = 667 kWh/mês
```

### **Fórmula 2: Geração necessária**
```javascript
const geracaoNecessariaKwh = Math.max(consumoMensalKwh - taxaMinima, 0)
```

**Exemplo:**
```
Consumo: 667 kWh
Taxa mínima: 30 kWh
Geração necessária = 667 - 30 = 637 kWh
```

---

## 5️⃣ DIMENSIONAMENTO DO SISTEMA

### **Fórmula 3: Geração diária**
```javascript
const geracaoDiariaKwh = geracaoNecessariaKwh / 30
```

**Exemplo:**
```
Geração mensal: 637 kWh
Geração diária = 637 / 30 = 21.2 kWh/dia
```

### **Fórmula 4: Potência necessária (kWp)**
```javascript
const perdas = 0.80 // 80% eficiência (20% perdas)
const potenciaKwp = geracaoDiariaKwh / (hsp × perdas)
```

**Exemplo:**
```
Geração diária: 21.2 kWh
HSP SP: 5.2h
Perdas: 80%
Potência = 21.2 / (5.2 × 0.80)
Potência = 21.2 / 4.16 = 5.1 kWp
```

**Perdas consideradas (20%):**
- Sombras e sujeira: ~5%
- Temperatura dos módulos: ~8%
- Perdas elétricas (cabeamento): ~4%
- Degradação inicial: ~3%
- **Total: ~20%**

### **Fórmula 5: Número de módulos**
```javascript
const potenciaModuloKw = 0.570 // 570W
const numeroModulos = Math.ceil(potenciaKwp / potenciaModuloKw)
```

**Exemplo:**
```
Potência: 5.1 kWp
Módulo: 0.57 kW
Módulos = teto(5.1 / 0.57) = teto(8.95) = 9 módulos
```

### **Fórmula 6: Potência real instalada**
```javascript
const potenciaRealKwp = numeroModulos × potenciaModuloKw
```

**Exemplo:**
```
Módulos: 9
Potência real = 9 × 0.57 = 5.13 kWp
```

---

## 6️⃣ ECONOMIA REAL

### **Fórmula 7: Geração mensal real**
```javascript
const geracaoMensalReal = potenciaRealKwp × hsp × 30 × perdas
```

**Exemplo:**
```
Potência: 5.13 kWp
HSP: 5.2h
Eficiência: 80%
Geração = 5.13 × 5.2 × 30 × 0.80
Geração = 638 kWh/mês
```

### **Fórmula 8: Economia em kWh**
```javascript
const economiaKwhMensal = Math.min(geracaoMensalReal, consumoMensalKwh - taxaMinima)
```

**Exemplo:**
```
Geração: 638 kWh
Consumo - Taxa: 667 - 30 = 637 kWh
Economia = min(638, 637) = 637 kWh
```

### **Fórmula 9: Economia mensal (R$)**
```javascript
const economyPerMonth = economiaKwhMensal × tarifaKwh
```

**Exemplo:**
```
Economia: 637 kWh
Tarifa: 0.75
Economia = 637 × 0.75 = R$ 477,75/mês
```

**Mas a conta antes era R$ 500:**
```
Nova conta = Conta antiga - Economia + Taxa mínima
Nova conta = 500 - 477.75 + 22.50 = R$ 44,75/mês
Economia real = 500 - 44.75 = R$ 455,25/mês
```

### **Fórmula 10: Economia anual**
```javascript
const economyPerYear = economyPerMonth × 12
```

---

## 7️⃣ INVESTIMENTO E PAYBACK

### **Tabela de Custo por kWp (R$ - 2024):**
```javascript
const custoPorKwp = 
  tipo === 'Residencial' ? 4500 :   // Menor escala
  tipo === 'Comercial' ? 4200 :     // Média escala
  tipo === 'Rural' ? 4000 :         // Estrutura simples
  tipo === 'Industrial' ? 3800 :    // Grande escala
  4500
```

**Inclui:**
- Módulos solares (570W)
- Inversor
- Estrutura de fixação
- Cabeamento e proteção
- Projeto e homologação
- Instalação
- Garantias

### **Fórmula 11: Investimento total**
```javascript
const investimentoTotal = potenciaRealKwp × custoPorKwp
```

**Exemplo:**
```
Potência: 5.13 kWp
Tipo: Residencial (R$ 4.500/kWp)
Investimento = 5.13 × 4500 = R$ 23.085
```

### **Fórmula 12: Tempo de retorno (payback)**
```javascript
const economiaComReajuste = economyPerYear × 1.035
const investmentReturn = investimentoTotal / economiaComReajuste
```

**Por que 1.035?**
- Tarifa sobe ~7% ao ano (histórico)
- Média dos primeiros anos: 3.5%
- Torna o payback mais realista

**Exemplo:**
```
Investimento: R$ 23.085
Economia anual: R$ 5.460
Reajuste: 3.5%
Economia ajustada = 5.460 × 1.035 = R$ 5.651
Payback = 23.085 / 5.651 = 4.08 anos
```

---

## 8️⃣ IMPACTO AMBIENTAL

### **Fórmula 13: CO2 evitado (kg/ano)**
```javascript
const geracaoAnualKwh = geracaoMensalReal × 12
const co2Reduction = geracaoAnualKwh × 0.0817
```

**Fator 0.0817:**
- Fator oficial ONS 2024
- Matriz energética brasileira
- 0.0817 kg CO2 por kWh gerado

**Exemplo:**
```
Geração anual: 638 × 12 = 7.656 kWh
CO2 = 7.656 × 0.0817 = 625 kg CO2/ano
```

**Em 25 anos:**
```
CO2 total = 625 × 25 = 15.625 kg = 15,6 toneladas
```

### **Fórmula 14: Árvores equivalentes**
```javascript
const treesEquivalent = Math.ceil(co2Reduction / 21)
```

**Fator 21:**
- 1 árvore adulta absorve ~21kg CO2/ano
- Média de espécies brasileiras

**Exemplo:**
```
CO2: 625 kg/ano
Árvores = teto(625 / 21) = teto(29.76) = 30 árvores
```

---

## 9️⃣ FLUXO COMPLETO DE CÁLCULO

### **Entrada:**
```javascript
valorConta = 500      // R$
localizacao = "São Paulo, SP"
tipo = "Residencial"
```

### **Processamento:**
```javascript
// Passo 1: Detecção
tarifaKwh = 0.75      // SP
hsp = 5.2             // SP
taxaMinima = 30       // Residencial

// Passo 2: Consumo
consumoMensalKwh = 500 / 0.75 = 667 kWh

// Passo 3: Geração necessária
geracaoNecessaria = 667 - 30 = 637 kWh

// Passo 4: Dimensionamento
geracaoDiaria = 637 / 30 = 21.2 kWh/dia
potenciaKwp = 21.2 / (5.2 × 0.80) = 5.1 kWp
numeroModulos = teto(5.1 / 0.57) = 9
potenciaReal = 9 × 0.57 = 5.13 kWp

// Passo 5: Geração real
geracaoMensal = 5.13 × 5.2 × 30 × 0.80 = 638 kWh

// Passo 6: Economia
economiaKwh = min(638, 637) = 637 kWh
economiaReais = 637 × 0.75 = R$ 477,75/mês
economiaAnual = 477.75 × 12 = R$ 5.733/ano

// Passo 7: Investimento
investimento = 5.13 × 4500 = R$ 23.085
payback = 23.085 / (5.733 × 1.035) = 3.89 anos

// Passo 8: Impacto
geracaoAnual = 638 × 12 = 7.656 kWh
co2 = 7.656 × 0.0817 = 625 kg/ano
arvores = teto(625 / 21) = 30
```

### **Saída:**
```javascript
{
  economyPerMonth: 477.75,    // R$/mês
  economyPerYear: 5733,       // R$/ano
  investmentReturn: 3.89,     // anos
  co2Reduction: 625,          // kg/ano
  treesEquivalent: 30         // árvores
}
```

---

## 🔬 VALIDAÇÃO TÉCNICA

### **Referências:**
- ✅ Tarifas: ANEEL (2024)
- ✅ HSP: Atlas Solarimétrico INPE
- ✅ Fator CO2: ONS (2024) - 0.0817 kg/kWh
- ✅ Eficiência: NBR 16274 (80% padrão)
- ✅ Módulos: 570W (atual mercado 2024)
- ✅ Preços: Pesquisa mercado brasileiro (2024)
- ✅ Taxa mínima: Resolução ANEEL 482/2012

### **Premissas:**
- ✅ Módulos de 570W (tecnologia atual)
- ✅ Perdas de 20% (padrão conservador)
- ✅ Taxa mínima obrigatória (realista)
- ✅ Reajuste de 3.5% (conservador)
- ✅ Degradação não considerada (25 anos)

---

**Documentação técnica completa - Nova Era Energia Solar** ☀️

