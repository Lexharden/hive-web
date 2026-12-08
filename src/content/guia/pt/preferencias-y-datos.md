---
title: Preferências e seus dados
navTitle: Preferências e dados
description: Tema, idioma e comportamento da janela do HiveShock, onde ficam seus perfis e configurações, e como fazer um backup.
section: mas
order: 3
---

## Preferências

Abra com o botão **Preferências** na barra superior.

| Opção | O que faz |
| --- | --- |
| **Tema** | **Escuro**, **Claro** ou **Sistema** (segue o do seu computador). |
| **Idioma** | Español, English ou Português (Brasil). |
| **Ao fechar a janela (X)** | **Manter em segundo plano** (na bandeja do sistema, com a live funcionando) ou **Fechar o HiveShock**. Veja [O X da janela](/guia/la-ventana/#o-x-da-janela). |
| **Ver o tutorial de novo** | Repete o percurso guiado. |

## Seus dados

Seus perfis, presentes, comandos, metas, contador, tema e overlays ficam salvos **na sua pasta de usuário**, com uma cópia junto ao programa. Por isso continuam lá mesmo se você atualizar o HiveShock ou descompactá-lo em outra pasta.

| Sistema | Pasta de usuário |
| --- | --- |
| Windows | `%LOCALAPPDATA%\HiveShock` |
| macOS | `~/Library/Application Support/HiveShock` |
| Linux | `~/.local/share/HiveShock` |

No Windows, cole `%LOCALAPPDATA%\HiveShock` na barra do Explorador de Arquivos para abri-la.

- Seus **perfis próprios** ficam na subpasta `profiles`.
- Cada salvamento é **atômico** e deixa uma cópia `.bak` do anterior: se o computador desligar no meio, a configuração não se perde.
- Suas **contas** (usuário do TikTok, permissão da Twitch) e a conexão com o jogo ficam no arquivo `.env`, **junto ao programa**. As atualizações não mexem nele.

## Backup

Para levar tudo para outro computador ou guardar por precaução, com o HiveShock fechado, copie:

1. A **pasta de usuário** inteira.
2. O arquivo **`.env`** da pasta do programa (se quiser manter as contas; se não, você entra de novo).

Para restaurar, coloque cada coisa no mesmo lugar do outro computador.

Para compartilhar só a configuração de um jogo, use **Exportar** em [TikTok → Avançado](/guia/tiktok/#avançado); para os designs dos overlays, **Exportar designs** em [Overlays](/guia/overlays/#montar-o-design-de-cada-overlay).

> [!CAUTION]
> Não compartilhe o arquivo `.env` com ninguém: ele inclui a permissão da sua conta da Twitch.
