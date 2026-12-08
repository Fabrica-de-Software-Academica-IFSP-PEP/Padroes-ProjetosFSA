# 3. Pull Request e revisão

Todo código entra na `main` por Pull Request, revisado por **outro integrante da equipe**.

## Quem revisa

- Quem abriu o Pull Request não aprova o próprio.
- Em dupla, um revisa o outro. Em equipe maior, revezem: o Scrum Master não precisa revisar tudo, e não deve virar o gargalo da equipe.
- O orientador pode ser marcado como revisor em mudanças grandes ou sensíveis (login, permissões, banco).

## O que o autor coloca no Pull Request

O modelo em [`configs/.github/pull_request_template.md`](configs/.github/pull_request_template.md) já traz estes campos:

- **O que muda**, em duas ou três frases, e o item do Product Backlog.
- **Como testar**: os passos para o revisor ver funcionando.
- **Prints** quando muda alguma tela.
- **Checklist** da Definição de Pronto, abaixo.
- **Uso de IA**: se usou, em quê.

Pull Request pequeno é revisado de verdade. Acima de umas 400 linhas, a revisão vira carimbo: quebre em partes.

## O que o revisor confere

1. Rodou na própria máquina e funciona como o Pull Request diz.
2. Quem não tem permissão é barrado **pelo servidor**, não só escondido na tela.
3. Erros são tratados: nenhum `catch` vazio, nenhuma falha silenciosa.
4. Nada de senha, dado pessoal real ou código de depuração esquecido.
5. Os nomes fazem sentido para quem não escreveu o código.

Pedir mudança não é crítica pessoal. Comente no trecho, explique o motivo e, se possível, sugira a alternativa.

## Definição de Pronto

Um item só está pronto quando cumpre todos os critérios. O Plano de Engenharia da equipe pode acrescentar critérios, nunca tirar.

| Critério | Como se comprova |
|---|---|
| Compila e passa no lint sem erros | Saída do build ou selo do CI no Pull Request |
| Testes automatizados passam | Saída dos testes ou selo do CI |
| Revisado em Pull Request por outro integrante | Link do Pull Request com a revisão |
| Quem não tem permissão é barrado pelo servidor | Teste ou print da recusa |
| Mudança no banco acompanha script de migração | Arquivo de migração no repositório |
| Funciona em homologação, a partir da Sprint em que ela estiver no ar | Commit publicado, no Relatório da Sprint |
| Código feito com IA é explicado por quem o entregou | Uso de IA declarado no Relatório da Sprint |

## Uso de inteligência artificial

Usar IA é permitido. As regras:

- **Quem entrega responde pelo código.** Na banca, qualquer integrante pode ser chamado a explicar um Pull Request seu: a regra de negócio, a verificação de permissão e o teste.
- **Nenhum dado pessoal real vai para a ferramenta**: nem planilha de alunos, nem dump do banco, nem print com nome e prontuário.
- **Nenhuma senha ou chave vai para a ferramenta.**
- **Declare no Pull Request e no Relatório da Sprint** em que a IA foi usada e quem revisou o resultado.

## Testes automáticos no Pull Request

O GitHub Actions pode rodar build, lint e testes a cada Pull Request e mostrar o resultado na própria página do Pull Request. Rode só em `pull_request`, não a cada `push`: no plano gratuito, os 2.000 minutos mensais para repositórios privados são **da organização inteira**, divididos entre todos os projetos.

## Proteção da `main`

No plano gratuito do GitHub, repositórios privados não têm proteção de branch: não dá para impedir tecnicamente um push direto na `main`. Por isso, aqui, a revisão é **regra combinada**, conferida pelo orientador no histórico do repositório.

Se a organização passar a ter o GitHub Team (pelo programa GitHub Education, por exemplo), ative em *Settings → Branches* uma regra para a `main` exigindo Pull Request com uma aprovação e os testes passando.
