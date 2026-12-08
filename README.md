# Guia da Fábrica de Software Acadêmica

Padrões dos projetos da Fábrica de Software Acadêmica do IFSP, câmpus Presidente Epitácio: estrutura do repositório, branches, commits, Pull Requests, código, segurança, implantação e passagem de bastão.

Valem para todo projeto da Fábrica, em qualquer tecnologia. Leitura obrigatória para quem entra numa equipe, na primeira semana.

## Ordem de leitura

São sete páginas curtas, cerca de 15 minutos no total.

| Página | O que responde |
|---|---|
| [1. Estrutura do repositório](01-estrutura.md) | Que pastas o projeto tem e o que o README precisa dizer |
| [2. Branches e commits](02-branches-e-commits.md) | Como nomear a branch e escrever o commit |
| [3. Pull Request e revisão](03-pull-request.md) | Como o código entra na `main`, quem revisa e quando um item está pronto |
| [4. Código](04-codigo.md) | Idioma, nomes, formatação e lint |
| [5. Segurança e dados pessoais](05-seguranca.md) | Onde ficam as senhas, o que fazer se uma vazar e o checklist antes de publicar |
| [6. Implantação](06-implantacao.md) | O padrão Docker do servidor da Fábrica e a homologação a cada Sprint |
| [7. Passagem de bastão](07-passagem-de-bastao.md) | O que a equipe deixa para a turma seguinte |

A pasta [`configs/`](configs/) tem arquivos prontos para copiar no projeto: `.editorconfig`, `.gitignore`, ESLint e os modelos de issue e de Pull Request.

## Onde ficam as outras coisas

| Assunto | Repositório |
|---|---|
| Processo de Desenvolvimento | [Processo-DesenvolvimentoFSA](https://github.com/Fabrica-de-Software-Academica-IFSP-PEP/Processo-DesenvolvimentoFSA) |
| Processo de Manutenção | [Processo-ManutencaoFSA](https://github.com/Fabrica-de-Software-Academica-IFSP-PEP/Processo-ManutencaoFSA) |
| Processo de Implantação | [Processo-ImplantacaoFSA](https://github.com/Fabrica-de-Software-Academica-IFSP-PEP/Processo-ImplantacaoFSA) |
| Manuais do usuário dos sistemas | [Manuais](https://github.com/Fabrica-de-Software-Academica-IFSP-PEP/Manuais) |

Os processos dizem **o que** a equipe faz em cada etapa. Este guia diz **como** o código e o repositório são organizados.

## Origem

O guia nasceu da [proposta de reestruturação da Fábrica](proposta/), apresentada em 2026. A página da proposta mostra o que foi adotado e o que foi ajustado.

## Como propor uma mudança

Abra um Pull Request neste repositório explicando o problema que a mudança resolve. A coordenação da Fábrica aprova. Regra nova entra quando nasce de um problema real; se ninguém consegue dizer qual problema ela evita, fica de fora.
