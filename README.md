# Jeito Digital

Site do estúdio **Jeito Digital**, feito para pequenos negócios que precisam de presença online clara: site, identidade, conteúdo e um caminho simples para pedir orçamento.

O visitante pode percorrer os serviços e os trabalhos, responder um diagnóstico de presença digital e montar uma estimativa de projeto. Os pedidos de contato ficam registrados no próprio navegador.

**Acesso:** [https://bkarln.github.io/Jeito-Digital/](https://bkarln.github.io/Jeito-Digital/)

## Como executar

É necessário Node.js 22 ou superior.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em [http://localhost:3000](http://localhost:3000).

Para conferir a versão de produção:

```bash
npm run build
npm run preview
```

Para gerar os arquivos estáticos usados na publicação:

```bash
npm run generate
```

A geração estática grava os arquivos em `.output/public`.

## Stack

- [Nuxt 4](https://nuxt.com/) com Vue 3 e TypeScript
- Geração estática (`nuxt generate`)
- CSS próprio, sem biblioteca de componentes
- Publicação no GitHub Pages

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação do estúdio |
| `/servicos` | Serviços e faixas de investimento |
| `/trabalhos` | Portfólio com filtro por tipo |
| `/trabalhos/[caso]` | Detalhe de cada trabalho |
| `/diagnostico` | Questionário com pontuação e recomendação |
| `/orcamento` | Estimativa de prazo e investimento |
| `/sobre` | Jeito de trabalhar |
| `/contato` | Formulário e histórico local de pedidos |

Não há área de login. O diagnóstico, a estimativa e o contato funcionam no navegador, sem servidor próprio.
