---
title: Jogos e perfis
description: Como escolher o jogo ativo, criar seus próprios perfis, ocultar os que você não usa e configurar a conexão com o jogo, o contador de mortes e as ferramentas do save.
section: configurar
order: 1
---

Tudo no HiveShock depende do **perfil** ativo: o jogo para onde vão os efeitos. Cada perfil guarda seus próprios presentes, comandos, eventos, metas e macros, então você pode ter um Majora's Mask e um Super Mario 64 configurados de forma diferente e trocar de um para o outro com um clique.

Isso é feito em **Início → Live**.

![Início com a lista de jogos, a sessão e a conexão](../../../assets/guia/pt/inicio.webp "Início → Live. À esquerda os jogos; à direita a sessão e a conexão com o jogo.")

## Escolher o jogo

Na lista **Jogo**, clique no cartão do seu jogo. O cartão ativo fica com **borda dourada** e o nome também aparece na barra superior.

Cada cartão tem uma linha com o que esse jogo precisa (por exemplo, «2 Ship 2 Harkinian: entre em um save e ative…»). O guia completo de cada port está em [Jogos](/juegos/).

> [!NOTE]
> Para trocar de jogo, primeiro **desconecte** a sessão.

## Criar um perfil próprio

Os perfis que vêm com o HiveShock são o **catálogo**. Se você quer uma versão sua (outra configuração para o mesmo jogo, ou um jogo novo feito com o [SDK](/docs/)), clique em **Novo perfil**:

![Diálogo Novo perfil](../../../assets/guia/pt/dialogo-nuevo-perfil.webp "Um perfil novo pode começar em branco, com um exemplo ou como cópia do atual.")

- **Em branco**: sem regras; você configura tudo.
- **Com um exemplo**: traz um comando de chat de amostra (`!pular`) ligado a uma macro, para ver como se monta.
- **Cópia do perfil atual**: duplica tudo o que você tem agora. É o jeito mais seguro de experimentar sem quebrar o que já funciona.

Seus perfis ficam na sua [pasta de usuário](/guia/preferencias-y-datos/#seus-dados) e levam a etiqueta **PRÓPRIO**. As atualizações do HiveShock não mexem neles.

## Excluir ou ocultar perfis

Clique com o **botão direito** em um cartão:

- **Excluir**: só nos perfis próprios. Pede confirmação.
- **Ocultar**: nos do catálogo, para tirá-los da vista sem apagar. Com **Ver ocultos** eles voltam a aparecer.

## Conexão com o jogo

Diz para qual computador os efeitos são enviados:

- **IP ou nome do computador**: `127.0.0.1` se o jogo está **neste mesmo PC** (o normal). A porta é **43000**.
- **Testar conexão** verifica se o jogo está escutando. Ele precisa estar aberto, com o mod ativo.

### Jogo em outro PC da rede

Se você joga em um PC e usa o HiveShock em outro (ou no celular):

1. Digite o **IP local** do PC do jogo (por exemplo `192.168.1.40`).
2. Nesse PC, **libere a porta 43000** no firewall e faça o jogo aceitar conexões da rede, não só dele mesmo.
3. Clique em **Testar conexão**.

## Este jogo: contador e ferramentas

Abaixo da conexão, o bloco **Este jogo** reúne o que afeta o seu save:

- **Contador de Mortes / Vidas.** *Mortes* soma uma a cada morte. *Vidas* começa no número que você puser em **Começa em** e desce a cada morte. **Zerar** reinicia. O contador pode aparecer no OBS com o [overlay Contador](/guia/overlays/#contador).
- **Resgatar** (por exemplo «Resgatar o Link»): tira o personagem de onde ficou preso. Útil se um efeito te deixou em um lugar impossível.
- **Apagar o save**: apaga o save **dentro do jogo**. Não dá para desfazer, por isso pede para digitar `APAGAR` para confirmar.

As ferramentas que aparecem dependem do que cada jogo permite.
