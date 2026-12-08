# Proposta de reestruturação da Fábrica

O documento [Proposta_Reestruturacao-Fabrica_de_Software.pdf](Proposta_Reestruturacao-Fabrica_de_Software.pdf) deu origem a este guia. Ele propõe templates de repositório, padrão de commits, GitHub Flow com revisão, gestão de credenciais e um guia central.

Nem tudo foi adotado como estava. A tabela mostra o que entrou no guia e por quê.

| Proposta | Situação | No guia |
|---|---|---|
| Templates de issue e de Pull Request | Adotada | Modelos em [`configs/.github/`](../configs/.github/) |
| Conventional Commits | Adotada, em português | [Página 2](../02-branches-e-commits.md). Com squash merge, basta o título do Pull Request seguir o padrão. |
| GitHub Flow com revisão antes do merge | Adotada, com ajuste | [Página 3](../03-pull-request.md). A revisão é feita por outro integrante, não só pelo Scrum Master, para ele não virar gargalo e, em dupla, não revisar o próprio código. |
| Proteção da `main` pelo GitHub Education | Depende da coordenação | No plano gratuito não há proteção de branch em repositório privado. Até lá, a revisão é regra combinada. |
| Linter bloqueando nomes ruins (`s` em vez de `senha`) | Ajustada | [Página 4](../04-codigo.md). O linter pega erros de verdade, mas não avalia nomes: isso fica com a revisão. |
| `.env.example` no repositório e senhas fora dele | Adotada | [Página 5](../05-seguranca.md), com quem guarda cada credencial e o que fazer se uma vazar. |
| Gerenciador de senhas para a turma | Ajustada | Credencial de produção fica com quem administra o servidor; a de homologação, com o orientador. O plano gratuito de organização dos gerenciadores costuma ter poucos usuários. |
| Templates de repositório por tecnologia | Para depois | Começar por um só, da tecnologia mais usada na Fábrica. Um template para cada combinação de bibliotecas não teria quem mantivesse. |
| Guia central | Adotada | Este repositório. |
