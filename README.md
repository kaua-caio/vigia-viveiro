# Vigia do Viveiro

Página que transforma um celular em sensor de movimento: aponte a câmera pro viveiro, ligue o celular numa caixinha de som (Bluetooth ou fio) e, quando algo se mexer, ele toca um alarme pra espantar gatos.

Abra pelo link do GitHub Pages no celular, toque em **Testar som**, depois em **Iniciar vigilância**.

- Tudo roda no próprio celular; nenhuma imagem sai dele, a não ser que você ative o aviso opcional pelo ntfy.
- Deixe o celular na tomada e com a página aberta na tela.

## Acompanhar pelo PC

No celular, deixe marcado **Transmitir a câmera ao vivo** e anote o código. No PC, abra `ver.html` (link na própria página) e digite o código: aparece o vídeo ao vivo, a barra de movimento, os disparos com foto e os botões Silenciar e Disparar.

A transmissão é direta entre os aparelhos (WebRTC, via [PeerJS](https://peerjs.com/)); o servidor público do PeerJS só ajuda os dois a se encontrarem.
