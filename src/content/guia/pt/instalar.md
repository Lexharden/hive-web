---
title: Instalar o HiveShock
navTitle: Instalar
description: Como baixar, instalar e abrir o HiveShock no Windows, macOS, Linux e Android, e como verificar se o download está completo.
section: empezar
order: 2
---

O HiveShock é grátis e não precisa de instalador no Windows nem no Linux: você descompacta e abre. Todas as versões estão em [Downloads](/descargas/).

## Windows

<div class="steps">

1. Baixe o **zip completo** do Windows em [Downloads](/descargas/).
2. Descompacte em uma pasta sua, por exemplo `Documentos\HiveShock`. Evite `Arquivos de Programas`, que precisa de permissão de administrador para gravar.
3. Abra o `HiveShock.exe`.

</div>

> [!NOTE]
> Se o Windows mostrar «O Windows protegeu o computador» ou «aplicativo não reconhecido», clique em **Mais informações** e depois em **Executar assim mesmo**. Acontece com programas novos que ainda não têm assinatura paga.

> [!IMPORTANT]
> Se o seu jogo roda **como administrador**, o HiveShock também precisa ser aberto como administrador para [enviar teclas](/guia/teclas/) a ele. Para os efeitos normais não é necessário.

## macOS

<div class="steps">

1. Baixe o **DMG** do macOS.
2. Abra e arraste o HiveShock para **Aplicativos**.
3. Na primeira vez, clique com o **botão direito → Abrir** no app e confirme.

</div>

No macOS Tahoe, se a opção de abrir não aparecer: **Ajustes do Sistema → Privacidade e Segurança**, desça até o aviso do HiveShock e clique em **Abrir Mesmo Assim**.

## Linux

Descompacte o zip do Linux e, em um terminal nessa pasta:

```bash
chmod +x HiveShock
./HiveShock
```

> [!NOTE]
> No Linux funciona tudo da live (TikTok, Twitch, efeitos, metas e overlays). O que depende do Windows não está disponível: as [macros de teclado](/guia/teclas/) e o efeito «Reiniciar o computador» da [Moderação](/guia/moderacion/#reiniciar-o-computador).

## Android

<div class="steps">

1. Baixe o **APK** no celular.
2. Abra. O Android vai pedir para permitir instalar apps de **fontes desconhecidas** para o seu navegador ou gerenciador de arquivos: aceite.
3. Instale e abra o HiveShock.

</div>

O app de Android tem sua própria página: [HiveShock no Android](/guia/android/).

## A primeira vez que você abre

A primeira coisa que você vai ver é o seletor de idioma: **Español**, **English** ou **Português (Brasil)**. Dá para mudar depois em [Preferências](/guia/preferencias-y-datos/#preferências).

![Seletor de idioma ao abrir o HiveShock pela primeira vez](../../../assets/guia/pt/dialogo-idioma.webp "O idioma é escolhido no primeiro início e pode ser mudado quando quiser.")

Depois começa um **tutorial guiado de 20 passos** que percorre toda a janela. Você pode pular e ver quando quiser. Explicamos em [A janela](/guia/la-ventana/#o-tutorial).

## Atualizar para uma versão nova

O mais prático é deixar o HiveShock se atualizar sozinho pela página [Atualizações](/guia/actualizaciones/). Se preferir fazer à mão no Windows ou Linux:

- Baixe o arquivo que termina em **`-update.zip`** e descompacte **por cima** da sua pasta do HiveShock.
- **Não** descompacte o zip completo por cima de uma instalação que você já usa: ele traz perfis de fábrica que substituiriam os seus.

No Android, instale o APK novo por cima do anterior; não precisa desinstalar.

Seus perfis, presentes, comandos, metas e credenciais são mantidos ao atualizar. Mais detalhes em [Seus dados](/guia/preferencias-y-datos/#seus-dados).

## Verificar o download (opcional)

Cada versão publica um arquivo `SHA256SUMS.txt` com a impressão digital de cada arquivo. Serve para confirmar que o download chegou completo e sem alterações:

```bash
# Windows (PowerShell)
Get-FileHash .\HiveShock-*.zip -Algorithm SHA256

# macOS / Linux
shasum -a 256 HiveShock-*
```

Compare o resultado com a linha desse arquivo no `SHA256SUMS.txt`: precisam ser iguais.
