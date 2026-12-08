---
title: Efeitos e efeitos em cadeia
navTitle: Efeitos
description: O que é um efeito, como escolher e ajustar seus parâmetros, como encadear vários efeitos com esperas e como testá-los sem estar ao vivo.
section: configurar
order: 2
---

Um **efeito** é o que acontece dentro do jogo: curar, tirar vida, congelar, inverter os controles, soltar um inimigo… Cada jogo traz sua própria lista, e em todas as regras do HiveShock (presentes, comandos, eventos, bits, recompensas e metas) você escolhe um efeito do mesmo jeito.

## Escolher um efeito

Em qualquer regra, abra a lista **Efeito** e escolha um. Alguns efeitos têm **parâmetros** que aparecem logo abaixo, por exemplo quantos **Corações** o «Curar corações» recupera:

![Editor de um presente com o parâmetro Corações](../../../assets/guia/pt/tiktok-regalo-parametros.webp "«Curar corações» pede quantos. Cada efeito mostra só os parâmetros que tem.")

Além dos efeitos do jogo, na lista aparecem:

- **Suas macros de teclado**, cada uma como mais um efeito. Veja [Teclas](/guia/teclas/).
- **Efeitos de sistema** como «Reiniciar o computador» (só Windows, com proteções). Veja [Moderação](/guia/moderacion/#reiniciar-o-computador).
- **Nenhum**, para que essa regra não faça nada.

> [!WARNING]
> Se você trocar de jogo ou atualizar um perfil, alguma regra pode apontar para um efeito que esse jogo não tem mais. Ela fica marcada em amarelo: abra e escolha outro.

## Efeitos em cadeia

Uma única regra pode disparar **vários efeitos seguidos**. Abaixo do efeito principal, em **Depois, mais efeitos**, clique em **Adicionar efeito**:

![Presente Rose com um segundo efeito em cadeia](../../../assets/guia/pt/tiktok-regalos.webp "Rose dispara «Pulinho / impulso» e depois outro efeito. Na lista aparece «2 efeitos».")

- Os efeitos saem **em ordem**, de cima para baixo.
- A **espera** (relógio, em segundos, de 0 a 30) conta a partir do efeito anterior. `0` = na hora.
- Você pode encadear até **8 efeitos** por regra.
- Arraste pela alça da esquerda, ou use <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd>, para mudar a ordem. A lixeira tira um passo.

Nas listas, as regras com vários efeitos levam a etiqueta dourada **N efeitos**.

## Testar um efeito

Sem precisar estar ao vivo:

1. **Conecte** a sessão em qualquer modo (o mais prático é **Sem conexão**, veja [Sessão](/guia/sesion/)).
2. No editor da regra, escolha quantas vezes com **×** e clique em **Testar no jogo**.

O painel **O que está acontecendo** vai dizer «Enviamos um teste ao jogo» e, se chegou, «O jogo recebeu o teste».

## Quando o jogo não consegue aplicar

Se um efeito chega enquanto você não está controlando o personagem (em um menu, uma cena, carregando…), o jogo o **guarda na fila** e aplica assim que você volta a jogar. Ele não se perde.
