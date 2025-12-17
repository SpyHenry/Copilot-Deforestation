# 🌳 Calculadora de Desmatamento Florestal no Brasil

Uma aplicação web interativa e responsiva para calcular e visualizar o impacto do desmatamento florestal brasileiro com base em dados de **área**, **localização geográfica** e **período de análise**.

> **Desenvolvido 100% com GitHub Copilot** durante o bootcamp **GitHub Copilot - Código na Prática** da DIO 🤖

---

## 🎯 Objetivo

Conscientizar sobre o desmatamento florestal no Brasil através de **cálculos precisos baseados em dados de área, localização e período**, facilitando o entendimento da magnitude do desmatamento através de conversões e equivalências intuitivas.

---

## ✨ Funcionalidades Principais

### 📊 Calculadora Avançada de Desmatamento

A aplicação calcula e estima o impacto com base em:

- **Área Desmatada** - em hectares
- **Localização** - bioma (Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa, Pantanal) e estado
- **Período de Análise** - data inicial e final

### 🧮 Cálculos e Estimativas

#### Conversões de Área
- Equivalência em **campos de futebol** (1 hectare ≈ 1.4 campos)
- Conversão para **km²** (1 hectare = 0.01 km²)

#### Estimativas de Impacto Ambiental
- **CO₂ Liberado** - em toneladas (varia por bioma)
- **Árvores Perdidas** - estimativa baseada no bioma
- **Espécies Afetadas** - quantidade de espécies potencialmente impactadas
- **Retenção de Água Perdida** - litros/ano
- **Oxigênio Perdido** - kg/ano
- **Sequestro de Carbono Perdido** - toneladas/ano
- **Perda de Biomassa** - toneladas totais

#### Conversões para Compreensão da Magnitude do CO₂
- Equivalência em **viagens de carro** de 10.000 km
- Equivalência em **voos comerciais** de 10.000 km
- Equivalência em **anos de consumo de eletricidade**
- Equivalência em **emissões de pessoas durante 1 ano**
- Equivalência em **árvores plantadas durante 50 anos**

### 🎨 Interface Intuitiva

- **Visão Geral** - estatísticas consolidadas
- **Cards de Casos** - visualização com badges de impacto
- **Modal Detalhado** - análise completa com recomendações
- **Histórico Persistente** - dados em localStorage
- **100% Responsivo** - desktop, tablet e mobile

### ⚠️ Classificação de Impacto

| Impacto | Área |
|---------|------|
| Baixo | Até 10 hectares |
| Médio | 11 a 100 hectares |
| Alto | 101 a 1.000 hectares |
| Crítico | Acima de 1.000 hectares |

---

## 🏗️ Arquitetura do Projeto

```
deforestation/
├── index.html              # Página principal
├── README.md              # Este arquivo
├── script/
│   ├── app.js             # Lógica principal
│   ├── calculator.js      # Cálculos e estimativas
│   ├── config.js          # Constantes e dados
│   ├── routes-data.js     # Gerenciamento de dados
│   └── ui.js              # Interação com interface
└── style/
    └── style.css          # Estilos responsivos
```

---

## 🛠️ Tecnologias

- **HTML5** - Marcação semântica
- **CSS3** - Design responsivo
- **JavaScript ES6+** - Lógica vanilla
- **LocalStorage** - Persistência de dados
- **GitHub Copilot** - Assistência no desenvolvimento 🤖

---

## 🚀 Como Usar

### Abrir no Navegador

```bash
# Opção 1: Abrir direto
# Clique em index.html

# Opção 2: Servidor local (Python)
python -m http.server 8000

# Opção 3: Servidor local (Node.js)
npx http-server
```

Acesse: `http://localhost:8000`

### ⌨️ Atalhos

| Atalho | Ação |
|--------|------|
| `Ctrl/Cmd + K` | Limpar formulário |
| `Ctrl/Cmd + E` | Exportar histórico |
| `Esc` | Fechar modal |

---

## 🤖 Desenvolvido com GitHub Copilot

### Bootcamp DIO

**Plataforma:** DIO (Digital Innovation One)
**Bootcamp:** GitHub Copilot - Código na Prática
**Assistente:** GitHub Copilot

Este projeto demonstra como GitHub Copilot pode ser utilizado para:
- ✅ Gerar código de forma rápida e eficiente
- ✅ Implementar funcionalidades complexas
- ✅ Manter boas práticas de desenvolvimento
- ✅ Criar aplicações web profissionais

---

## 📊 Dados Pré-carregados

A aplicação vem com 12 casos de exemplo cobrindo:
- Diferentes biomas brasileiros
- Cenários legais e ilegais
- Diversas causas
- Variação de impactos

---

## 📝 Licença

Projeto educacional de código aberto.

---

## 👤 Autor

**Henrique (SpyHenry)**

Desenvolvido durante o bootcamp **GitHub Copilot - Código na Prática** da DIO

---

**Desenvolvido com ❤️ e 🤖 GitHub Copilot**
