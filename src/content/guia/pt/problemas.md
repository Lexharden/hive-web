---
title: Solução de problemas
description: O que conferir quando um presente, comando ou recompensa não dispara o efeito, quando o HiveShock não conecta ao TikTok ou à Twitch, ou quando o overlay não aparece no OBS.
section: mas
order: 4
---

Primeiro, sempre: abra o painel **O que está acontecendo** (ícone no canto superior direito). Ele mostra em que ponto cada coisa para: se o presente chega, se o efeito foi enviado e se o jogo recebeu.

## Nada acontece no jogo

Confira nesta ordem:

<div class="steps">

1. **O canal está ao vivo e o HiveShock conectado?** O cartão do canto inferior esquerdo precisa mostrar que você está conectado, com o modo **Ao vivo**.
2. **Perfil certo e save carregado?** O jogo marcado em Início precisa ser o que você está jogando, e você precisa estar **dentro de um save**, não no menu.
3. **Esse evento tem um efeito salvo no canal dele?** Um presente do TikTok é configurado no TikTok; bits, na Twitch. Se houver «Alterações não salvas», clique em **Salvar**.
4. **O Modo ensaio ou a Pausa de emergência estão ativos?** Com qualquer um dos dois nada é enviado ao jogo.
5. **O espectador está bloqueado?** Veja em [Moderação](/guia/moderacion/#bloquear-espectadores).

</div>

## O jogo não recebe os efeitos

Se na atividade aparece «Enviamos um teste ao jogo» mas nunca «O jogo recebeu o teste»:

- Confira se o jogo está aberto **com o mod do HiveShock ativado**. Cada port ativa de um jeito: veja [Jogos](/juegos/).
- Em **Início → Conexão com o jogo**, clique em **Testar conexão**. O IP deve ser `127.0.0.1` se o jogo está neste computador, e a porta 43000.
- Se o jogo está em outro PC, confira o firewall desse PC: veja [Jogo em outro PC](/guia/juegos-y-perfiles/#jogo-em-outro-pc-da-rede).
- Se chega mas não é aplicado, talvez você não esteja controlando o personagem: os efeitos ficam na fila e saem quando você volta a jogar.

## O TikTok não conecta

- O usuário vai **sem @** e precisa ser o da conta que está **ao vivo agora**.
- O TikTok só aceita a conexão com a live já começada. Se você conectar antes, o HiveShock tenta de novo sozinho.
- Confira se **Ativo nesta live** está ligado na página TikTok.

## A Twitch não conecta ou faltam permissões

- Clique em **Entrar com a Twitch** e termine a autorização no navegador (`twitch.tv/activate`).
- **Bits ou recompensas não funcionam**: precisam de um canal **Afiliado** ou **Parceiro**. Se você entrou com uma versão antiga, saia e entre de novo para dar a permissão de bits.
- Uma recompensa criada **pelo painel da Twitch** precisa ter no HiveShock **exatamente o mesmo nome**.

## As macros não pressionam teclas

- Só funcionam no **Windows**.
- A **Janela do jogo** precisa estar verde (🟢). Se estiver vermelha, abra o jogo e clique em **Atualizar**.
- Se o jogo roda como administrador, abra o HiveShock como administrador também.

## O overlay não aparece no OBS

- O HiveShock precisa estar aberto (é ele que serve os overlays).
- Clique em **Testar alerta**: se aparece na prévia mas não no OBS, confira a URL da fonte.
- Se `hiveshock.yafel.dev` não funcionar na sua rede, use `http://127.0.0.1:7878/overlay/…`.
- Na fonte do OBS, desmarque **Desativar fonte quando não estiver visível** e, se você mudou a porta, atualize o endereço.
- Se o OBS está em outro PC, ative **Permitir vê-los de outro PC da rede local** e use o endereço com chave.

## O app de Android desconecta

- Permita a **notificação da live** e ative **Sem limite de bateria** em Configurações.
- O Android 15 encerra o segundo plano depois de cerca de 6 horas: toque em **Conectar** de novo.

## Pedir ajuda

Se nada disso resolver, pergunte no [Discord](https://discord.gg/QTdQffuZF3). Ajuda muito incluir:

- Seu sistema e a versão do HiveShock (em **Sobre**).
- O jogo e o port que você usa.
- O que aparece em **O que está acontecendo → Registro técnico** (no Android: **Copiar para enviar**).
