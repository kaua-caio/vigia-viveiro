# Vigia do Viveiro

Página que transforma um celular em sensor de movimento: aponte a câmera pro viveiro, ligue o celular numa caixinha de som (Bluetooth ou fio) e, quando algo se mexer, ele toca um alarme pra espantar gatos.

Abra pelo link do GitHub Pages no celular, toque em **Testar som**, depois em **Iniciar vigilância**.

- Tudo roda no próprio celular; nenhuma imagem sai dele, a não ser que você ative o aviso opcional pelo ntfy.
- Deixe o celular na tomada e com a página aberta na tela.

## Acompanhar pelo PC

No celular, deixe marcado **Transmitir a câmera ao vivo** e anote o código. No PC, abra `ver.html` (link na própria página) e digite o código: aparece o vídeo ao vivo, a barra de movimento, os disparos com foto e os botões Silenciar e Disparar.

A transmissão é direta entre os aparelhos (WebRTC, via [PeerJS](https://peerjs.com/)); o servidor público do PeerJS só ajuda os dois a se encontrarem.

## Tela cheia, visão noturna e microfone

- **Tela cheia e bloqueio:** durante a vigilância a página ocupa a tela toda e o botão voltar não sai. Para parar, segure "desbloquear" por 3 s. Para abrir sempre em tela cheia, use "Adicionar à tela inicial" / "Instalar app" no Chrome. Para travar de vez, use a Fixação de app do Android.
- **Visão noturna:** liga sozinha quando escurece; clareia a imagem, reduz o chiado e pede exposição máxima à câmera. Precisa de um pouco de luz. Opcionalmente deixa a lanterna acesa.
- **Microfone:** manda o som pro PC e, se quiser, dispara o alarme por barulho. Barulho contínuo (chuva, vento) vira o novo normal depois de 2 disparos.

## Controle total pelo PC

Na página `ver.html`, o painel **Controle do celular** mostra e muda os ajustes do celular na hora (som, duração, volume, flash, sensibilidade, pausa, visão noturna, lanterna, microfone), pausa e retoma a vigilância, testa som e flash, reabre a câmera e manda um arquivo de som (até 5 MB) pra virar o alarme. Os ajustes ficam salvos no celular.

## Inteligência artificial

Com a IA ligada (padrão), o movimento não dispara sozinho: ele só faz a IA olhar mais rápido. O alarme toca quando a IA reconhece gato ou cachorro (pessoa é opcional). Usa o modelo COCO-SSD do TensorFlow.js, que roda no próprio celular, de graça; nenhuma imagem sai do aparelho. O PC mostra os quadrados do que a IA reconheceu. Limitação: o modelo não reconhece gambá nem rato.
