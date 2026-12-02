# @orbe/vue

Implementação Vue 3 do Orbe. TypeScript, Tailwind e Storybook.

```bash
pnpm --filter @orbe/vue storybook
pnpm --filter @orbe/vue test
pnpm --filter @orbe/vue build-storybook
```

Os testes ficam em `src` e usam Vitest com Testing Library (a suíte antiga, em Vue Test Utils, continua no mesmo comando). Ele passa por variante, teclado, formulário, diálogo, tabela e tema.

O guia completo, as capturas e a comparação com Angular e React estão no [README da raiz](../README.md).

Deploy na Vercel: Root Directory `vue`, Node 22.x, build `pnpm build-storybook`, saída `storybook-static`.
