// La API AI de Chrome aún no se ha lanzado oficialmente, este es un ejemplo conceptual.
// La implementación real dependerá de la API final.
// Consulta los enlaces que proporcionaste para la sintaxis correcta.

let geminiModel;

async function initializeModel() {
  try {
    if ('ai' in window && 'createTextSession' in window.ai) {
      geminiModel = await window.ai.createTextSession();
      console.log('Gemini Nano model initialized successfully.');
    } else {
      console.error('Gemini Nano API not available in this browser.');
    }
  } catch (error) {
    console.error('Error initializing Gemini Nano model:', error);
  }
}

// Escucha el evento de instalación para inicializar el modelo
chrome.runtime.onInstalled.addListener(() => {
  initializeModel();
});

// Escucha mensajes del popup y el content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeContent') {
    // Aquí se manejaría la lógica para enviar el texto de la página a Gemini Nano
    // y recibir las 3 preguntas sugeridas.
    // Esto es un placeholder.
    const suggestedQuestions = [
      "¿Cuáles son los puntos clave de este artículo?",
      "¿Cómo se compara este contenido con otros similares?",
      "Dame un resumen de los puntos relevantes del contenido."
    ];
    sendResponse({ questions: suggestedQuestions });
    return true; // Indica que la respuesta es asíncrona
  }

  if (request.action === 'askGemini') {
    const { userPrompt, pageContent } = request;
    // Llama a la API de Gemini Nano para obtener la respuesta.
    // Combinamos el contenido de la página y la pregunta del usuario.
    const fullPrompt = `Basado en este contenido: "${pageContent}", responde a esta pregunta: "${userPrompt}"`;
    
    // Este es un ejemplo conceptual de cómo podría ser la llamada a la API
    if (geminiModel) {
      geminiModel.prompt(fullPrompt)
        .then(response => {
          sendResponse({ geminiResponse: response });
        })
        .catch(error => {
          console.error('Error with Gemini Nano prompt:', error);
          sendResponse({ error: 'Error al generar la respuesta.' });
        });
    } else {
      sendResponse({ error: 'Modelo de Gemini Nano no disponible.' });
    }
    
    return true;
  }
});