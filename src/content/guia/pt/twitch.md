---
title: Twitch - chat, bits, recompensas e seguidores
navTitle: Twitch
description: Como entrar com sua conta da Twitch, criar comandos de chat, dar efeitos por bits, criar recompensas de pontos do canal e reagir a novos seguidores.
section: configurar
order: 6
---

A página **Twitch** funciona como a do TikTok, com regras próprias: os efeitos de um canal não se misturam com os do outro.

## Entrar com a Twitch

1. Clique em **Entrar com a Twitch**.
2. O navegador abre `twitch.tv/activate` com um código. Confira se é o mesmo que o HiveShock mostra e clique em **Autorizar**.
3. Volte ao HiveShock: você verá seu canal conectado.

O HiveShock nunca vê sua senha: a Twitch dá a ele uma permissão que você pode retirar na sua conta da Twitch (**Configurações → Conexões**).

> [!IMPORTANT]
> Se você entrou com uma versão antiga e agora quer usar **bits**, saia e entre de novo para conceder essa permissão.

## Chat

Igual ao do [TikTok](/guia/tiktok/#comandos-de-chat): prefixo, espera por espectador, espera geral e uma palavra + efeito por comando.

![Comandos de chat da Twitch](../../../assets/guia/pt/twitch-chat.webp "Os comandos da Twitch são independentes dos do TikTok.")

## Bits

Cada regra diz **a partir de quantos bits** o efeito é disparado.

![Regras de bits](../../../assets/guia/pt/twitch-bits.webp "100 bits curam; 500 bits congelam.")

- **A partir de (bits)**: a quantidade mínima do cheer.
- Se um cheer alcança várias regras, **vence a mais alta que ele alcançar**. Com regras de 100 e 500, um cheer de 300 dispara a de 100 e um de 1000 a de 500.
- **Nome no overlay** e **mostrar na tabela**: como aparece no [painel da Twitch](/guia/overlays/#twitch) para o chat saber o que cada quantidade faz.

## Recompensas de pontos do canal

![Recompensas de pontos do canal](../../../assets/guia/pt/twitch-recompensas.webp "Cada recompensa resgatada dispara seu efeito.")

Para cada regra, escolha uma **recompensa existente** do seu canal ou digite o **nome exato**, e atribua um efeito.

Você também pode criá-la pelo HiveShock com **Criar na Twitch**:

![Diálogo para criar uma recompensa na Twitch](../../../assets/guia/pt/dialogo-recompensa.webp "Nome, custo, descrição, espera entre resgates e limites.")

- **Nome**, **Custo** em pontos e **Descrição**.
- **Espera entre resgates** (para todo o canal), **Máx. por live** e **Máx. por espectador**.

Diferença importante:

| Recompensa criada… | O que o HiveShock faz |
| --- | --- |
| **Pelo HiveShock** | Dispara o efeito; se o efeito falhar, **devolve os pontos** ao espectador. Ela **se pausa sozinha** enquanto o HiveShock está desconectado, para ninguém gastar pontos à toa. |
| **Pelo painel da Twitch** | Só reage ao resgate e dispara o efeito. Não consegue devolver pontos nem pausá-la. |

> [!NOTE]
> Pontos do canal e bits só existem em canais **Afiliado** ou **Parceiro** da Twitch.

## Seguidores

**Seguidores** atribui um efeito a cada novo follow, igual ao [evento do TikTok](/guia/tiktok/#eventos).

![Seguidores da Twitch](../../../assets/guia/pt/twitch-seguidores.webp "Efeito por cada novo seguidor da Twitch.")
