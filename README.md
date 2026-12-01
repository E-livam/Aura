<div align="center">

# ✨ Aura

### *Uma inteligência artificial com presença, personalidade e propósito.*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![AI Horde](https://img.shields.io/badge/AI%20Horde-API-764BE2?style=for-the-badge)](https://aihorde.net)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

*Aura não é apenas um chatbot. É uma presença digital projetada para oferecer interações reflexivas, empáticas e humanizadas — envolta em uma interface orgânica que respira, pensa e responde.*

[Demo ao Vivo](https://e-livam.github.io/Aura/#) • [Começar](#-início-rápido) • [Personalizar](#-personalização) • [Contribuir](#-contribuindo)

</div>

---

## 🌌 Sobre o Projeto

**Aura** é um experimento em design de interfaces conversacionais que transcende o paradigma tradicional de "aplicativo de mensagens". Inspirado nos princípios da *Psicologia da Gestalt* e da *Interação Humano-Computador (IHC)*, o projeto explora como microinterações, feedback visual contínuo e uma identidade de marca coerente podem transformar uma simples troca de texto em uma experiência digital memorável.

Ao invés de bolhas de chat convencionais, Aura utiliza:
- Um **núcleo visual pulsante** que reflete seu estado interno (repouso, pensamento, erro)
- **Cartões flutuantes** com *glassmorphism* orgânico
- **Animações fluidas** calibradas em `cubic-bezier` para simular organicidade
- Uma **persona cuidadosamente calibrada** — calma, perspicaz e acolhedora

> *"A melhor interface é aquela que o usuário sente, mas não percebe."*

---

## 📸 Preview

<div align="center">
  <img src="./docs/preview.png" alt="Aura Preview" width="320" />
  <p><em>Interface em modo escuro com o núcleo da Aura em estado de pensamento.</em></p>
</div>

> 💡 *Adicione uma imagem `preview.png` na pasta `./docs/` para exibir o preview acima.*

---

## ✨ Características

### 🎨 Design & UX
- **Organic Glassmorphism** — estética de vidro fosco com gradientes animados
- **Núcleo visual animado** — orbe que "respira" em repouso e "ondula" ao processar
- **Animações em 60 FPS** — todas as transições usam propriedades GPU-accelerated
- **Modo escuro imersivo** — tema padrão cuidadosamente calibrado para conforto visual
- **Máscara de fade** nas bordas do chat para efeito de profundidade

### 🧠 Inteligência & Interação
- **Persona "Aura"** — prompt de sistema otimizado para respostas reflexivas e naturais
- **Histórico persistente** — conversas salvas automaticamente no `localStorage`
- **Cancelamento de requisições** — via `AbortController` para evitar *race conditions*
- **Polling com backoff progressivo** — lida graciosamente com filas da API
- **Cópia de respostas** com um clique e notificação toast

### ♿ Acessibilidade & Performance
- Navegação completa por teclado (`Enter`, `Shift+Enter`, `Tab`)
- Atributos `aria-live` e `role="log"` para leitores de tela
- Textarea auto-ajustável com limite de caracteres
- Zero dependências externas — arquivo único autocontido

---

## 🚀 Início Rápido

### Pré-requisitos
- Um navegador moderno (Chrome, Firefox, Safari, Edge)
- Uma chave de API do [AI Horde](https://aihorde.net) (gratuita)

### Executando localmente

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/aura-chatbot.git
cd aura-chatbot

# 2. Abra o arquivo no navegador
# Opção A: diretamente
open index.html

# Opção B: com um servidor local (recomendado)
npx serve .
# ou
python -m http.server 8000
```

Acesse `http://localhost:8000` (ou a porta indicada) e comece a conversar com a Aura.

---

## 📦 Deploy no GitHub Pages

Implantar o Aura é simples, pois o projeto é um arquivo HTML autocontido:

1. Crie um novo repositório público no GitHub
2. Envie o arquivo `index.html` para a branch `main`
3. Vá em **Settings → Pages**
4. Em **Source**, selecione a branch `main` e pasta `/ (root)`
5. Clique em **Save**

Em ~2 minutos, seu chat estará disponível em:
