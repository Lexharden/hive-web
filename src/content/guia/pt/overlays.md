---
title: Overlays para OBS
navTitle: Overlays para OBS
description: Como adicionar ao OBS os alertas, o painel de presentes, as metas, o contador e os alertas da Twitch do HiveShock, e como personalizar o design.
section: directo
order: 2
---

O HiveShock traz **overlays** prontos para mostrar na live: alertas de presentes e seguidores, o painel com o que cada presente faz, as metas, o contador de mortes e os alertas da Twitch. Eles aparecem no OBS (ou no TikTok LIVE Studio) como **Fonte de navegador**, com fundo transparente.

Tudo é feito em **Início → Overlays para OBS**.

![Início → Overlays para OBS, seção Geral](../../../assets/guia/pt/overlays-general.webp "Geral: os endereços para o OBS, a porta e a aparência comum a todos os overlays.")

> [!TIP]
> Os overlays já trazem o crédito «HiveShock by Yafel»: se você os usa, deixe-o visível e pronto. Não usa nenhum? Veja [Dar crédito na sua live](/guia/credito/).

## Adicionar um overlay ao OBS

<div class="steps">

1. Em **Geral**, copie o endereço do overlay que quiser, por exemplo `http://hiveshock.yafel.dev:7878/overlay/alertas`.
2. No OBS: **Fontes → + → Navegador**. Cole o endereço em **URL**.
3. Coloque o tamanho **1920 × 1080** e deixe **«Desativar fonte quando não estiver visível» desmarcado**.
4. Clique em **Testar alerta** no HiveShock para vê-lo no OBS.

</div>

> [!NOTE]
> `hiveshock.yafel.dev` aponta para o seu próprio computador (`127.0.0.1`): os overlays **não saem para a internet**, só é mais fácil de ler que o IP. Com **Verificar** você vê se a sua rede resolve o endereço; se não, use `http://127.0.0.1:7878/…`.

### Os endereços

| Overlay | Endereço |
| --- | --- |
| Alertas | `http://hiveshock.yafel.dev:7878/overlay/alertas` |
| Presentes | `http://hiveshock.yafel.dev:7878/overlay/regalos` |
| Metas | `http://hiveshock.yafel.dev:7878/overlay/metas` |
| Contador | `http://hiveshock.yafel.dev:7878/overlay/contador` |
| Alertas da Twitch | `http://hiveshock.yafel.dev:7878/overlay/twitch` |
| Painel da Twitch | `http://hiveshock.yafel.dev:7878/overlay/twitch-panel` |

Os endereços são iguais em todos os idiomas. A porta é **7878**. Se outro programa a usar, mude em **Fonte de navegador** e clique em **Aplicar** (e atualize os endereços no OBS).

### OBS em outro PC

Marque **Permitir vê-los de outro PC da rede local**. Os endereços passam a ter o IP deste computador e uma **chave privada** (`?k=…`). Não compartilhe: quem tiver o endereço pode ver o overlay.

### Sem navegador: janelas na tela

Se o seu programa de streaming não tem fonte de navegador, em **Janelas na tela** abra cada overlay como uma janela separada e capture com «Captura de janela». O controle deslizante ajusta o tamanho.

## Montar o design de cada overlay

Cada seção (**Presentes**, **Metas**, **Alertas**, **Contador**, **Twitch**) tem seu editor:

- **Prévia ao vivo** à direita: cada mudança aparece na hora, também no OBS, e é salva sozinha.
- **Modelos rápidos** para começar com um estilo pronto.
- O endereço para o OBS e a opção de abri-lo **Ao vivo** como janela.

Em **Geral → Aparência** você escolhe o que é comum a todos: textos, tamanhos, cores, posição, fundo e opacidade. Com **Exportar/Importar designs** você leva seus designs para outro computador ou para o app de Android.

### Presentes

![Editor do overlay Presentes](../../../assets/guia/pt/overlays-gifts.webp "O painel de presentes mostra o que cada presente faz. Se não couberem, vão girando.")

Mostra os presentes marcados **Na tela (OBS)** em [Presentes](/guia/regalos/#na-tela-obs), com imagem, preço e texto. Você escolhe grade ou lista, quantas colunas e linhas, como gira (por página ou cartão a cartão), a animação e a ordem (baratos ou caros primeiro).

### Metas

![Editor do overlay Metas](../../../assets/guia/pt/overlays-goals.webp "As metas como cartão, barra ou anel.")

Mostra suas [metas](/guia/metas/) com o progresso. Estilo **cartão**, **barra** ou **anel**, quantas aparecem ao mesmo tempo, rotação e **confete** ao completar.

### Alertas

![Editor do overlay Alertas](../../../assets/guia/pt/overlays-alerts.webp "Avisos de presentes e seguidores. Os presentes caros aparecem maiores.")

Avisos de presentes e seguidores do TikTok: estilo, posição, animação de entrada e textos. Nos textos, `{gift}` é o nome do presente e `{count}` a quantidade. Você pode definir um **valor mínimo** para não avisar de presentes pequenos e a partir de quantos diamantes um presente é **grande** (maior e com confete).

### Contador

![Editor do overlay Contador](../../../assets/guia/pt/overlays-counter.webp "Mortes ou vidas na tela.")

O [contador de mortes ou vidas](/guia/juegos-y-perfiles/#este-jogo-contador-e-ferramentas). Estilo cartão, selo ou mínimo, ícone, animação ao mudar e **aviso em vermelho** quando restam poucas vidas (`0` = nunca).

### Twitch

![Editor dos overlays da Twitch](../../../assets/guia/pt/overlays-twitch.webp "Alertas de bits e resgates, e o painel com a tabela de efeitos.")

- **Alertas da Twitch**: cheers e resgates, dizendo qual efeito disparam. Textos com `{bits}`, `{reward}`, `{cost}` e `{effect}`. Os bits ganham a cor do seu nível.
- **Painel da Twitch**: a tabela de bits e recompensas com o efeito; a linha que acabou de ser ativada acende.

## Opções no endereço

Você pode ajustar um overlay adicionando opções ao final do endereço, sem mexer no design geral. Comece com `?` e separe com `&`:

```text
http://hiveshock.yafel.dev:7878/overlay/alertas?sonido=1&duracion=8&escala=1.2
```

| Opção | Overlays | O que faz |
| --- | --- | --- |
| `escala=1.2` | Todos | Tamanho (1 = normal). |
| `fondo=0` | Todos | Sem cartão de fundo. |
| `opacidad=0.8` | Todos | Transparência (0 a 1). |
| `sonido=1` | Alertas | Aviso sonoro. |
| `duracion=8` | Alertas | Segundos na tela. |
| `tipos=gift` / `tipos=follow` | Alertas | Só presentes ou só seguidores. |
| `posicion=…`, `estilo=…` | Alertas | Posição e estilo do alerta. |
| `columnas`, `filas`, `rotar`, `modo=pagina\|tarjeta`, `transicion`, `estilo` | Presentes | Grade, rotação e animação. |
| `columnas`, `visibles`, `rotar`, `estilo=card\|bar\|ring` | Metas | Distribuição e estilo. |
| `estilo=card\|badge\|minimal` | Contador | Estilo. |
| `tipos=bits` / `tipos=redeem` | Alertas da Twitch | Só bits ou só resgates. |

Os nomes das opções estão em espanhol e funcionam igual em qualquer idioma.

> [!TIP]
> Com duas fontes do mesmo overlay e opções diferentes (por exemplo `?tipos=gift` e `?tipos=follow`) você pode pôr os presentes e os seguidores em lugares diferentes da tela.
