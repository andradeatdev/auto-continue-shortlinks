# Como contribuir

[English](CONTRIBUTING.md) · **Português (BR)**

Obrigado por ajudar a manter este userscript. Este guia cobre o build local, a atualização da documentação e o fluxo de pull requests.

## Estrutura do projeto

- `src/script.user.js` — fonte principal do userscript (sem linhas `@match`).
- `dist/script.user.js` — userscript gerado com as linhas `@match` (ignorado pelo git).
- `scripts/build.mjs` — gera `dist/script.user.js` a partir de `src/script.user.js`.
- `scripts/update-hosts-docs.mjs` — atualiza as tabelas `## Hosts` em `docs/HOSTS.md` e `docs/HOSTS.pt-BR.md`.
- `docs/` — documentação para usuários em inglês e português (`*.pt-BR.md`).

> [!IMPORTANT]
> Edite sempre `src/script.user.js`, nunca `dist/script.user.js` diretamente. Rode o build (ou deixe o hook de `pre-commit` rodar) para regenerar `dist/script.user.js`.

## Instalação

Instale as dependências (isso também executa `lefthook install` via `prepare` para configurar os hooks do git):

```bash
bun install
```

Também funciona com `npm install`.

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Observa `src/script.user.js`, recompila `dist/script.user.js` e serve `dist/` na porta `8080`. |
| `npm run build` | Gera `dist/script.user.js`. |
| `npm run build:watch` | Recompila `dist/script.user.js` sempre que `src/script.user.js` muda. |
| `npm run build:check` | Falha se `dist/script.user.js` não existir ou estiver desatualizado. |
| `npm run docs:hosts` | Atualiza as tabelas `## Hosts` em `docs/HOSTS.md` e `docs/HOSTS.pt-BR.md`. |
| `npm run docs:hosts:check` | Falha se `docs/HOSTS*.md` estiverem desatualizados. |
| `npx eslint src/script.user.js` | Executa o ESLint no script fonte. |

## Adicionar ou atualizar hosts

`scripts/build.mjs` lê cada chamada `domains.add(...)` em `src/script.user.js` para montar o cabeçalho `@match` em `dist/script.user.js`:

- Por padrão, as entradas vão para a seção `Shortlinks` com caminho `/*`.
- Use `group: "hosts"` para colocar a entrada na seção `Hosts`.
- Use `match: "/path*"` para definir um padrão de caminho diferente.

A propriedade `match` é removida do arquivo final `dist/script.user.js`, enquanto `group` é mantida para uso em runtime.

Depois de adicionar ou remover hosts, atualize a documentação em um commit separado:

```bash
npm run docs:hosts
```

Se a quantidade total de hosts mudar, atualize também o badge em `README.md` e `README.pt-BR.md` nesse mesmo commit de docs.

## Hooks do Git

O [Lefthook](https://github.com/evilmartians/lefthook) roda automaticamente pelo `lefthook.yml`:

- **pre-commit:** executa ESLint nos arquivos JS/MJS/CJS em stage e recompila `dist/script.user.js` quando `src/script.user.js` ou `scripts/build.mjs` está em stage.
- **pre-push:** executa `node scripts/update-hosts-docs.mjs --check` para garantir que `docs/HOSTS.md` e `docs/HOSTS.pt-BR.md` estejam sincronizados com `src/script.user.js`.

Para rodar a checagem de docs manualmente:

```bash
npm run docs:hosts:check
```

## Padrão da documentação

- Mantenha os textos curtos, claros e voltados para quem usa o script.
- Espelhe toda alteração de documentação no arquivo `*.pt-BR.md` correspondente.
- Use links relativos (`docs/HOSTS.pt-BR.md`, `../README.pt-BR.md`) para funcionar em forks e previews locais.

## Mensagens de commit

Use [Conventional Commits](https://www.conventionalcommits.org/) com escopo, descrevendo o comportamento visível para o usuário:

```text
feat(domains): support example.com
fix(example.com): handle continue button
docs(hosts): add example.com
```

Mantenha atualizações de `docs/HOSTS*.md` (`docs(hosts)`) em um commit separado das alterações em `src/script.user.js`.

## Reportar problemas e pedir novos sites

- **Site quebrado:** abra o formulário [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml) (ou use **Report URL issue** no menu do script).
- **Novo site:** comente na [thread Site requests](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10) com pelo menos 3 links e o passo a passo.
