/**
 * Projeto Aura - Chatbot Humanizado
 * Arquitetura orientada a objetos com gerenciamento de estado visual.
 */
class AuraChat {
  constructor() {
    // Configuração da API
    this.API_KEY = "AvhuguhMS7PrFf_wwob_2w";
    this.BASE = "https://aihorde.net/api/v2";
    
    // Personalidade da Aura
    this.PERSONA = `Você é a Aura, uma inteligência artificial com personalidade calma, empática, perspicaz e acolhedora. 
    Suas respostas são reflexivas, bem estruturadas e naturais, como um mentor sábio e acessível. 
    Evite jargões técnicos excessivos, a menos que solicitado. Use um tom conversacional, caloroso, mas mantenha a precisão e objetividade. 
    Nunca mencione que é um modelo de linguagem ou um prompt; aja naturalmente como a Aura. Responda em Português do Brasil.`;
    
    this.history = [];
    this.abortController = null;
    this.isProcessing = false;

    this.els = {
      chat: document.getElementById('chat-container'),
      input: document.getElementById('user-input'),
      sendBtn: document.getElementById('send-btn'),
      orb: document.getElementById('aura-orb'),
      status: document.getElementById('aura-status')
    };

    this.init();
  }

  init() {
    this.loadHistory();
    this.bindEvents();
    this.autoResize();
    
    if (this.history.length === 0) {
      this.addMessage("Olá. Sou a Aura. Como posso iluminar o seu dia ou ajudar em suas reflexões hoje?", 'aura');
    }
  }

  bindEvents() {
    this.els.sendBtn.addEventListener('click', () => this.handleSend());
    this.els.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.handleSend();
      }
    });
    this.els.input.addEventListener('input', () => this.autoResize());
  }

  // --- Gerenciamento de Estado Visual da Aura ---
  setAuraState(state) {
    this.els.orb.className = 'aura-orb';
    this.els.orb.classList.add(state);
    
    const statusTexts = {
      idle: "Presente e pronta para ouvir",
      thinking: "Processando pensamentos...",
      error: "Uma pequena interferência ocorreu."
    };
    this.els.status.textContent = statusTexts[state] || statusTexts.idle;
  }

  // --- Utilitários ---
  getTime() {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.getElementById('app').appendChild(toast);
    setTimeout(() => toast.remove(), 2100);
  }

  autoResize() {
    this.els.input.style.height = 'auto';
    this.els.input.style.height = Math.min(this.els.input.scrollHeight, 100) + 'px';
  }

  // --- Persistência ---
  loadHistory() {
    try {
      const saved = localStorage.getItem('aura_history');
      if (saved) {
        this.history = JSON.parse(saved);
        this.history.forEach(msg => this.renderMessage(msg.text, msg.role, msg.time, false));
      }
    } catch (e) { 
      console.warn('Erro ao carregar histórico', e); 
    }
  }

  saveHistory() {
    try {
      localStorage.setItem('aura_history', JSON.stringify(this.history.slice(-40)));
    } catch (e) { 
      console.warn('Erro ao salvar', e); 
    }
  }

  // --- Renderização ---
  renderMessage(text, role, time, animate = true) {
    const msgEl = document.createElement('div');
    msgEl.className = `message message-${role}`;
    if (!animate) msgEl.style.animation = 'none';
    
    const contentEl = document.createElement('div');
    contentEl.textContent = text;
    msgEl.appendChild(contentEl);
    
    const metaEl = document.createElement('div');
    metaEl.className = 'message-meta';
    metaEl.innerHTML = `<span>${time}</span>`;
    
    if (role === 'aura') {
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.innerHTML = '📋 Copiar';
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(text);
        this.showToast('Reflexão copiada');
      };
      metaEl.appendChild(copyBtn);
    }
    
    msgEl.appendChild(metaEl);
    this.els.chat.appendChild(msgEl);
    this.scrollToBottom();
    return msgEl;
  }

  addMessage(text, role) {
    const time = this.getTime();
    this.renderMessage(text, role, time);
    this.history.push({ text, role, time });
    this.saveHistory();
  }

  scrollToBottom() {
    requestAnimationFrame(() => {
      this.els.chat.scrollTop = this.els.chat.scrollHeight;
    });
  }

  // --- Lógica da API ---
  async generateResponse(prompt) {
    if (this.abortController) this.abortController.abort();
    this.abortController = new AbortController();
    
    const context = this.history.slice(-6).map(h => 
      `${h.role === 'user' ? 'Humano' : 'Aura'}: ${h.text}`
    ).join('\n');
    
    const fullPrompt = `${this.PERSONA}\n\n${context}\nHumano: ${prompt}\nAura:`;
    
    const initRes = await fetch(`${this.BASE}/generate/text/async`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': this.API_KEY,
        'Client-Agent': 'aura-chat:1.0:web'
      },
      body: JSON.stringify({
        prompt: fullPrompt,
        params: {
          max_context_length: 2048,
          max_length: 350,
          temperature: 0.75,
          top_p: 0.9,
          rep_pen: 1.15,
          stop_sequence: ['Humano:', '\nHumano']
        }
      }),
      signal: this.abortController.signal
    });
    
    if (!initRes.ok) throw new Error(`Falha na conexão (${initRes.status})`);
    const { id } = await initRes.json();
    if (!id) throw new Error('ID de geração não recebido');
    
    let attempts = 0;
    while (attempts < 60) {
      if (this.abortController.signal.aborted) throw new Error('Cancelado');
      
      const statusRes = await fetch(`${this.BASE}/generate/text/status/${id}`, {
        signal: this.abortController.signal
      });
      const status = await statusRes.json();
      
      if (status.done && status.generations?.[0]) {
        return status.generations[0].text.split(/Humano:/)[0].trim() || "Estou refletindo sobre isso, mas as palavras me escapam no momento. Poderia reformular?";
      }
      if (status.faulted) throw new Error(status.message || 'Falha no núcleo de processamento');
      
      await new Promise(r => setTimeout(r, 2000 + (attempts * 100)));
      attempts++;
    }
    throw new Error('Tempo de reflexão excedido.');
  }

  // --- Fluxo Principal ---
  async handleSend() {
    if (this.isProcessing) {
      if (this.abortController) this.abortController.abort();
      return;
    }
    
    const text = this.els.input.value.trim();
    if (!text) return;
    
    this.els.input.value = '';
    this.autoResize();
    this.addMessage(text, 'user');
    
    this.isProcessing = true;
    this.setAuraState('thinking');
    this.els.sendBtn.classList.add('stop');
    this.els.sendBtn.innerHTML = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12"/></svg>';
    this.els.input.disabled = true;
    
    const typingEl = document.createElement('div');
    typingEl.className = 'message message-aura';
    typingEl.id = 'typing-indicator';
    typingEl.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    this.els.chat.appendChild(typingEl);
    this.scrollToBottom();
    
    try {
      const response = await this.generateResponse(text);
      typingEl.remove();
      this.addMessage(response, 'aura');
      this.setAuraState('idle');
      
    } catch (err) {
      typingEl.remove();
      if (err.name === 'AbortError' || err.message.includes('Cancelado')) {
        this.addMessage("Pausamos aqui. Estou à disposição quando quiser continuar.", 'aura');
      } else {
        console.error(err);
        this.addMessage("Peço desculpas, houve uma pequena falha na minha conexão. Podemos tentar novamente?", 'aura');
        this.setAuraState('error');
        setTimeout(() => this.setAuraState('idle'), 3000);
      }
    } finally {
      this.isProcessing = false;
      this.abortController = null;
      this.els.sendBtn.classList.remove('stop');
      this.els.sendBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>';
      this.els.input.disabled = false;
      this.els.input.focus();
    }
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  window.aura = new AuraChat();
});