// Este script se ejecuta en cada página web
function getContent() {
  const bodyText = document.body.innerText;
  return bodyText;
}

// Escucha un mensaje del popup para enviar el contenido de la página
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageContent') {
    const pageContent = getContent();
    sendResponse({ pageContent: pageContent });
  }
});