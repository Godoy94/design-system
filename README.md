# Orbe

Sistema de design implementado três vezes no mesmo monorepo: Angular, React e Vue. Os três pacotes consomem os mesmos tokens e as mesmas classes Tailwind, então a biblioteca fica visualmente igual nos três Storybooks.

Autor: [Gustavo Godoy](https://www.linkedin.com/in/gustavogodoy1994/), desenvolvedor front-end.

## O que é

O Orbe é uma biblioteca de componentes acessíveis para formulário, feedback e dados. Cada framework tem a sua própria implementação, com a API equivalente em espírito: variantes, tamanhos, estado de carregamento, rótulo, erro, foco preso no diálogo e navegação por teclado.

Componentes: Button, Input, Textarea, Select, Checkbox, Radio, Switch, Badge, Card, Alert, Toast, Modal, Tabs, Tooltip, Dropdown, Table (ordenação e paginação), Avatar, Spinner e Skeleton.

## Capturas

A história **Overview / Biblioteca** de cada Storybook monta a mesma página.

![Storybook React, visão geral](docs/screenshots/storybook-react.png)

![Storybook Vue, visão geral](docs/screenshots/storybook-vue.png)

![Storybook Angular, visão geral](docs/screenshots/storybook-angular.png)

O seletor **Claro / Escuro** da barra do Storybook aplica a classe `dark` no `<html>`. O tema escuro abaixo é o mesmo canvas do React.

![Storybook React no tema escuro](docs/screenshots/storybook-react-dark.png)

![Storybook React com a barra lateral e o controle de tema](docs/screenshots/storybook-react-shell.png)

## Como executar

Requisitos: Node.js 22 e pnpm 10.

```bash
pnpm install
pnpm test
pnpm storybook:react      # http://localhost:6006
pnpm storybook:vue        # http://localhost:6007
pnpm storybook:angular    # http://localhost:6008
pnpm build-storybook      # gera storybook-static em cada pacote
```

`pnpm test` roda os testes do pacote de tokens e os testes de componente dos três frameworks. O que cada suíte cobre está na seção [Testes](#testes).

## Testes

Na raiz, `pnpm test` constrói os tokens e roda a suíte dos três frameworks. Dá para rodar um pacote de cada vez:

```bash
pnpm --filter @orbe/react test
pnpm --filter @orbe/vue test
pnpm --filter @orbe/angular test
pnpm --filter @orbe/tokens test
```

A suíte entra em cada componente. Ela confere variante e tamanho, o rótulo ligado ao campo, a mensagem de erro com `aria-invalid`, o estado desabilitado e o foco, a abertura e o fechamento do diálogo (Escape, botão de fechar, clique fora e o foco que volta para quem abriu), as setas nas abas e no menu, a validação do formulário, a ordenação e a paginação da tabela, e a troca do tema claro para o escuro pela classe `dark` no `<html>`.

React e Vue usam Vitest com Testing Library. O Vue ainda guarda a suíte original em Vue Test Utils. O Angular usa o builder `ng test`, que roda Vitest com o TestBed. O workflow do GitHub Actions repete a instalação, esses testes e o build de cada pacote, inclusive o `build-storybook`.

## Como os tokens são compartilhados

O workspace do pnpm publica o pacote `@orbe/tokens`.

- `tokens/src/theme.css` é a fonte visual: cores semânticas, tipografia (Figtree e Fraunces), raio, sombra, escala de espaço de `0.25rem` e os temas claro e escuro. As cores claras ficam em `:root`. A classe `.dark` troca as mesmas variáveis.
- `@theme inline` faz os utilitários Tailwind (`bg-primary`, `text-muted`, `rounded-md`) apontarem para essas variáveis em tempo de execução, em vez de gravar o valor claro no build.
- `tokens/src/classes.ts` exporta as strings de classe. Button, campo, alerta, diálogo, tabela e o restante usam essas strings nos três frameworks, então o Tailwind gera o mesmo CSS.
- Cada app importa o tema e aponta o scanner com `@source "../../tokens/src"`.

O pacote também concentra comportamento compartilhado: ordenação, paginação, armadilha de foco e o índice do menu.

## Deploy na Vercel

Cada Storybook é um projeto Vercel. Crie três projetos a partir deste repositório e use a pasta do framework como Root Directory. Os `vercel.json` já definem instalação, build e pasta de saída. O `engines.node` de cada pacote é `22.x`.

| Projeto | Root Directory | Instalação | Build | Saída | Node |
| --- | --- | --- | --- | --- | --- |
| Angular | `angular` | `cd .. && pnpm install --frozen-lockfile` | `pnpm build-storybook` | `storybook-static` | 22.x |
| React | `react` | `cd .. && pnpm install --frozen-lockfile` | `pnpm build-storybook` | `storybook-static` | 22.x |
| Vue | `vue` | `cd .. && pnpm install --frozen-lockfile` | `pnpm build-storybook` | `storybook-static` | 22.x |

Ative a opção de incluir arquivos fora do Root Directory. O build precisa do `pnpm-lock.yaml`, do `pnpm-workspace.yaml` e da pasta `tokens/`.

## Angular, React e Vue

| | Angular | React | Vue |
| --- | --- | --- | --- |
| Versão | Angular 22, componentes standalone e zoneless | React 19 + TypeScript | Vue 3 + TypeScript, `<script setup>` |
| Declaração | Classe com `@Component` | Função que retorna JSX | SFC com `<script setup lang="ts">` |
| Entradas | `input()` e `model()` | Props | `defineProps` e `withDefaults` |
| Eventos | `output()` e o output do `model()`, como `valueChange` e `openChange` | Callbacks `onClick` e `onChange` | `defineEmits`, como `click` e `update:modelValue` |
| Conteúdo | `ng-content` e subcomponentes (`ob-card-title`, `[obModalFooter]`) | `children` e composição (`CardTitle`, prop `footer`) | `<slot>` e slots nomeados (`#title`, `#footer`) |
| Toasts | `ToastService` com `providedIn: 'root'` | `ToastProvider` e `useToast` | `useToast` com um `ref` de módulo |
| Testes | Vitest pelo builder `@angular/build:unit-test` e TestBed | Vitest e Testing Library | Vitest, Testing Library e Vue Test Utils |
| Estilo | Classes Tailwind vindas de `@orbe/tokens` | As mesmas classes | As mesmas classes |

O elemento hospedeiro do Angular envolve o controle. Folhas como `ob-button` e `ob-badge` usam `display: contents`, então o botão ou o selo nativo é que recebe as classes. React e Vue renderizam o elemento nativo como raiz do componente.

Acessibilidade: rótulos ligados ao campo, `aria-invalid` e `aria-describedby` no erro, `role="switch"`, `role="dialog"` com foco preso e Escape para fechar, abas com setas, menu com setas e Escape, `aria-sort` na tabela e anel de foco visível.
