# @orbe/react

Implementação React do Orbe. TypeScript, Tailwind e Storybook.

```bash
pnpm --filter @orbe/react storybook
pnpm --filter @orbe/react test
pnpm --filter @orbe/react build-storybook
```

Os testes ficam em `src` e usam Vitest com Testing Library. O comando `test` passa por variante, teclado, formulário, diálogo, tabela e tema.

O guia completo, as capturas e a comparação com Angular e Vue estão no [README da raiz](../README.md).

Deploy na Vercel: Root Directory `react`, Node 22.x, build `pnpm build-storybook`, saída `storybook-static`.
