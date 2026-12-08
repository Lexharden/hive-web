---
title: TikTok - conta, chat e eventos
navTitle: TikTok
description: Conectar seu usuário do TikTok, criar comandos de chat com esperas anti-spam, dar efeitos a seguidores, curtidas e compartilhamentos, e editar os arquivos do perfil.
section: configurar
order: 4
---

A página **TikTok** reúne tudo deste canal. Presentes e metas têm páginas próprias: [Presentes](/guia/regalos/) e [Metas](/guia/metas/).

## Sua conta

No canto superior direito da página:

1. Digite seu **usuário do TikTok sem @** (por exemplo `seu_usuario`).
2. Clique em **Salvar**.
3. Deixe ligado **Ativo nesta live**. Desligue se hoje você só quer usar a Twitch.

O TikTok não pede senha: o HiveShock lê sua live pública com o seu usuário. Por isso só funciona **enquanto você está ao vivo**: conecte depois de começar a live (ou antes: o HiveShock tenta de novo sozinho).

## Comandos de chat

Em **Chat**, cada comando é uma palavra que seus espectadores digitam para disparar um efeito.

![Comandos de chat do TikTok](../../../assets/guia/pt/tiktok-chat.webp "Com o prefixo «!», digitar «!curar» no chat dispara o efeito Curar.")

- **Comandos ativados**: a chave geral. Desligada, o chat não dispara nada.
- **Prefixo**: o símbolo antes da palavra. Com `!`, o comando `pular` é digitado `!pular`.
- **Espera por espectador** (segundos): quanto **a mesma pessoa** precisa esperar entre dois comandos. `0` = sem espera.
- **Espera geral** (segundos): pausa mínima entre comandos de **qualquer um**, para o chat não inundar o jogo.
- Para cada comando: a **palavra** (sem o prefixo), o **Efeito** e, se quiser, mais efeitos em cadeia.

> [!TIP]
> Comece com esperas generosas (30 s por espectador, 2–5 s geral) e diminua se o chat achar pouco.

Os comandos da Twitch são configurados à parte, em [Twitch → Chat](/guia/twitch/#chat).

## Eventos

**Eventos** são o que acontece no TikTok que não é presente:

![Eventos do TikTok](../../../assets/guia/pt/tiktok-eventos.webp "Novo seguidor, curtidas e compartilhar. Escolha «Nenhum» para um evento não fazer nada.")

- **Novo seguidor**: o efeito ao ganhar um follow.
  - **Só na primeira vez que segue**: se alguém deixa de seguir e volta, não repete. **Esquecer seguidores** apaga essa memória.
- **Curtidas**: um efeito **a cada N curtidas** de todo o chat (por exemplo, a cada 500). `0` = desativado.
- **Compartilhar a live**: o efeito quando alguém compartilha sua live.

## Avançado

**Avançado** mostra os arquivos do perfil (`profile.json` e `effects.json`) para quem quiser editá-los à mão ou compartilhar a configuração.

![Aba Avançado](../../../assets/guia/pt/tiktok-avanzado.webp "Cada seção começa bloqueada para nada mudar sem querer.")

- Cada seção começa **bloqueada**: clique em **Desbloquear para editar**.
- Daqui você pode **importar** e **exportar** a configuração.

> [!CAUTION]
> Um erro nesses arquivos pode deixar o perfil sem efeitos. Antes de mexer, crie uma **Cópia do perfil atual** em [Novo perfil](/guia/juegos-y-perfiles/#criar-um-perfil-próprio).
