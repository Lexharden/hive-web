---
title: HiveShock no Android
navTitle: Android
description: Como usar o HiveShock pelo celular - instalar o APK, suas quatro abas, manter a live em segundo plano e servir overlays ao OBS pelo celular.
section: mas
order: 1
---

O app de Android faz o mesmo que o de computador, pensado para o celular: você conecta sua live, atribui efeitos e manda tudo para o jogo, que pode estar no mesmo celular ou em um PC da sua rede.

A instalação está em [Instalar → Android](/guia/instalar/#android).

## As abas

| Aba | O que tem |
| --- | --- |
| **Live** | Conectar, o resumo desta live (presentes, diamantes, seguidores, efeitos), a atividade, **Testar um efeito** e a pausa. |
| **Regras** | Presentes, catálogo, comandos de chat, eventos e metas. Funcionam igual ao computador. |
| **Jogo** | Escolher o jogo, **onde está o jogo** (este celular ou outro computador da rede), contador, resgatar, apagar o save e opções avançadas. |
| **Configurações** | Contas do TikTok e da Twitch, live em segundo plano, overlays para OBS, moderação, idioma, atualizações e mais. |

As mudanças são salvas sozinhas.

## Onde está o jogo

Em **Jogo → Onde está o jogo**:

- **Este celular**: o jogo roda no mesmo celular.
- **Outro computador da sua rede**: digite o IP. Esse computador precisa aceitar conexões da rede (escutar em `0.0.0.0`), não só dele mesmo, e ter a porta 43000 liberada. Veja [Jogo em outro PC](/guia/juegos-y-perfiles/#jogo-em-outro-pc-da-rede).

## Live em segundo plano

Para a live continuar com a tela apagada, enquanto você usa o jogo ou outro app, o Android precisa de duas coisas. Elas ficam em **Configurações → Live em segundo plano**:

1. **Notificação da live**: permita. Enquanto você está conectado aparece «HiveShock · ao vivo» com os botões **Pausar** e **Parar**. Com ela, o Android não fecha o HiveShock.
2. **Sem limite de bateria**: tire a otimização de bateria do HiveShock, para a economia de energia não cortar a conexão.

> [!WARNING]
> O Android 15 encerra serviços em segundo plano depois de cerca de **6 horas**. Se acontecer, o HiveShock avisa e basta tocar em **Conectar** de novo.

## Overlays pelo celular

O celular também serve os overlays. Em **Configurações → Live no OBS**:

- **OBS em um PC (mesmo wifi)**: copie o endereço e adicione no OBS como **Fonte de navegador** (1920 × 1080). Os endereços têm o IP do celular e uma **chave privada**: não compartilhe.
- **Apps de streaming do mesmo celular** que aceitem overlays web: use o endereço com `127.0.0.1`.
- **Editar design**: o mesmo editor do computador. Com **Exportar** e **Importar** você leva seus designs entre o celular e o PC.

Mais sobre cada overlay em [Overlays para OBS](/guia/overlays/).

## Atualizar

Em **Configurações → Procurar versão nova**, ou baixe o APK novo em [Downloads](/descargas/) e instale **por cima** do anterior. Não precisa desinstalar; suas regras são mantidas.
