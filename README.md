# deviego serviços — landing de posicionamento

Página única em português para **deviego serviços**, empresa de especialização tecnológica para empresas, fundada por **Diego**.

A página posiciona a oferta: modernizar e automatizar empresas com inteligência artificial, sistemas de ponta, sites e produtos White Label, e gravação com drone para o posicionamento visual.

Não há métricas, depoimentos, e-mails ou telefones inventados.

## Stack

React + Vite + TypeScript + Tailwind CSS + GSAP + Framer Motion + hls.js.

O app Vite fica na raiz do repositório. `npm run build` gera `dist/`.

## Desenvolvimento

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Vercel

O projeto na Vercel deve publicar o resultado do build, não o `index.html` fonte.

O arquivo `vercel.json` define:

- framework: Vite
- comando de build: `npm run build`
- pasta de saída: `dist`

Se o painel da Vercel estiver com preset “Other” e sem comando de build, ajuste o Framework Preset para **Vite** antes do deploy de produção. Um push na `main` continua gerando o deploy de produção; este repositório não faz merge sozinho.

## WhatsApp

O botão principal de contato aponta para um link configurável em `src/lib/site.ts`:

```ts
export const WHATSAPP_NUMBER = "55XXXXXXXXXXX";
```

`55XXXXXXXXXXX` é um **placeholder**. Troque pelo número real do Diego antes de usar a página em prospecção.

Formato: `55` + DDD + número, somente dígitos.

A landing anterior deste repositório usava o número `5521983120628`. Se esse continuar sendo o WhatsApp, substitua o placeholder por ele.

A mensagem padrão é:

> Olá Diego, quero falar sobre automação e sistemas para minha empresa.

O link gerado segue o padrão:

`https://wa.me/55XXXXXXXXXXX?text=Ol%C3%A1%20Diego%2C%20quero%20falar%20sobre%20automa%C3%A7%C3%A3o%20e%20sistemas%20para%20minha%20empresa.`

## Projetos com link real

- Site White Label · Imobiliária: https://whitelabel-imobiliaria-deviego.vercel.app
- Vitrine Interativa 3D · Casa Exclusiva: https://whitelabel-casa-deviego.vercel.app

## Imagens

As fotografias editoriais estão em `public/images/`. Foram baixadas de Unsplash e Pexels depois de confirmar HTTP 200, para a página não depender de hotlink.

## GitHub

Rodapé: https://github.com/deviego
