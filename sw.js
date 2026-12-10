// Service worker mínimo: só existe para o Chrome permitir instalar a página como app em tela cheia.
// Não guarda cache: tudo vem sempre da rede, então atualizações chegam na hora.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
