# @orbe/angular

Implementação Angular do Orbe. Componentes standalone, zoneless, Tailwind e Storybook.

```bash
pnpm --filter @orbe/angular storybook
pnpm --filter @orbe/angular test
pnpm --filter @orbe/angular build-storybook
```

Os testes ficam em `src` e rodam com `ng test` (Vitest e TestBed). O comando passa por variante, teclado, formulário, diálogo, tabela e tema.

O guia completo, as capturas e a comparação com React e Vue estão no [README da raiz](../README.md).

Deploy na Vercel: Root Directory `angular`, Node 22.x, build `pnpm build-storybook`, saída `storybook-static`.
