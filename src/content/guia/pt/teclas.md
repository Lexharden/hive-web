---
title: Macros de teclado
navTitle: Teclas
description: Como criar macros que pressionam teclas na janela do jogo quando algo acontece na live, para jogos sem mod do HiveShock. Só Windows.
section: directo
order: 4
---

As **macros de teclado** pressionam teclas na janela do jogo quando algo acontece na live. Servem para jogos que não têm mod do HiveShock: um `!pular` no chat pode apertar a barra de espaço, um presente pode abrir o inventário…

Cada macro aparece como **mais um efeito** em Presentes, Chat, Eventos, Bits, Recompensas e Metas.

![Página Teclas com uma macro](../../../assets/guia/pt/teclas.webp "Lista de macros, seus passos e a janela do jogo.")

> [!IMPORTANT]
> As macros só funcionam no **Windows**. No macOS e no Linux a página avisa que o sistema não consegue enviar teclas a outra janela.

## 1. Indique a janela do jogo

Em **Janela do jogo**, diga ao HiveShock para onde mandar as teclas:

- **Escolher uma janela aberta** (com o jogo aberto clique em **Atualizar**), ou
- digite o **Processo** (o nome do `.exe` sem `.exe`, por exemplo `soh`), e se precisar
- **O título contém** ou **Título por expressão regular** para refinar.

O indicador mostra o estado: 🟢 pronta, 🟡 minimizada (será restaurada ao enviar teclas) ou 🔴 não encontrada.

Antes de pressionar, o HiveShock traz o jogo para a frente e, ao terminar, **te devolve à janela que você estava usando**.

> [!WARNING]
> Se o jogo roda **como administrador**, o HiveShock também precisa rodar como administrador; senão o Windows não deixa enviar teclas.

## 2. Crie a macro

Clique em **+** (<kbd>Ctrl</kbd>+<kbd>N</kbd>). <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica a selecionada.

- **Nome** e **ID**: o ID é o que se escolhe ao atribuí-la como efeito (por exemplo `pular`).
- **Se for ativada de novo enquanto roda**: **Colocar na fila**, **Ignorar se já estiver rodando** ou **Reiniciá-la**.
- **Duração máxima**: corta a macro se ela demorar demais.
- **Atalho global** (opcional): dispara a macro à mão de qualquer janela. Precisa de <kbd>Ctrl</kbd>, <kbd>Alt</kbd>, <kbd>Shift</kbd> ou <kbd>Win</kbd> mais uma tecla (por exemplo <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F5</kbd>).
- **Permitir combinações bloqueadas** (Win, Alt+F4, Alt+Tab, Ctrl+Alt+Del): desativado por segurança.

## 3. Adicione os passos

Cada passo é uma ação sobre uma tecla:

| Ação | O que faz |
| --- | --- |
| **Pressionar** | Pressiona e solta. |
| **Segurar** | Mantém pressionada pelo tempo que você indicar. |
| **Deixar pressionada** | Deixa pressionada até um passo **Soltar**. |
| **Soltar** | Solta uma tecla que ficou pressionada. |

Para cada passo: a **tecla** (ou **Capturar** e aperte), **vezes que se repete** (×), a **espera depois** em milissegundos e uma **variação aleatória** (±%) para não parecer um robô.

## 4. Teste e atribua

- **Testar macro** executa agora na janela do jogo.
- Depois, escolha-a como efeito em qualquer regra: por exemplo, um comando de chat `pular` em [TikTok → Chat](/guia/tiktok/#comandos-de-chat).

> [!TIP]
> Um perfil criado **Com um exemplo** em [Novo perfil](/guia/juegos-y-perfiles/#criar-um-perfil-próprio) já traz `!pular` ligado a uma macro, para ver como se monta.
