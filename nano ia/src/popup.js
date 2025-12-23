document.addEventListener('DOMContentLoaded', () => {
  const chatWindow = document.getElementById('chat-window');
  const messagesDiv = document.getElementById('messages');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const preQuestionsDiv = document.getElementById('pre-questions');
  const proTag = document.getElementById('pro-feature');

  chrome_i18n();

  function chrome_i18n(){
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
      const key = element.dataset.i18n;
      const message = chrome.i18n.getMessage(key);
      if(message){element.tagName === 'TITLE' ? (document.title = message) : (element.textContent = message);}
    });
  }

  // Carga la preferencia de idioma del almacenamiento local
  chrome.storage.local.get(['language'], (result) => {
    const lang = result.language || navigator.language.split('-')[0] || 'en';
    // Lógica para establecer el idioma de la UI
    // (Aún no implementada completamente, se haría con una librería de i18n o de forma manual)
  });

  // Función para agregar un mensaje al chat
  function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'gemini-message');
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    messagesDiv.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  // Carga las 3 preguntas sugeridas al abrir el popup
  chrome.runtime.sendMessage({ action: 'analyzeContent' }, (response) => {
    if (response && response.questions) {
      response.questions.forEach(question => {
        const qBtn = document.createElement('div');
        qBtn.classList.add('pre-question');
        qBtn.textContent = question;
        qBtn.addEventListener('click', () => {
          chatInput.value = question;
        });
        preQuestionsDiv.appendChild(qBtn);
      });
    }
  });

  // Maneja el envío de preguntas
  sendBtn.addEventListener('click', () => {
    const userPrompt = chatInput.value.trim();
    if (userPrompt) {
      addMessage(userPrompt, 'user');
      chatInput.value = '';

      // Obtiene el contenido de la página activa y luego pregunta a Gemini Nano
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'getPageContent' }, (response) => {
          const pageContent = response.pageContent;
          chrome.runtime.sendMessage({ action: 'askGemini', userPrompt, pageContent }, (res) => {
            if (res.geminiResponse) {
              addMessage(res.geminiResponse, 'gemini');
            } else if (res.error) {
              addMessage(`Error: ${res.error}`, 'gemini');
            }
          });
        });
      });
    }
  });

  // Funcionalidad para el botón de suscripción
  proTag.addEventListener('click', () => {
    // Lógica para redirigir al usuario a la página de suscripción
  });
});