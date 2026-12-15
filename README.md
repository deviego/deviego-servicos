# deviego serviços — landing page

> ## ⚠️ TODO(DIEGO): número do WhatsApp ainda é placeholder
>
> Todos os botões de WhatsApp usam o número **`55XXXXXXXXXXX`**, definido em **`index.html`** (perto do topo, dentro do bloco "CONFIGURAÇÃO DO WHATSAPP").
> Enquanto não for trocado, os botões de contato **não abrem uma conversa real**.
> Procure por `TODO(DIEGO)` no `index.html` para achar o lugar exato.

## O que é

Landing page da **deviego serviços** (Diego Domingues), em português, no estilo da barberagencia.com, com base azul-marinho escuro (#0A1628) e modo claro/escuro.

- `index.html` — o site inteiro em **um único arquivo**, com CSS, JavaScript e imagens embutidas. É o que a Vercel publica.
- `src/v2/` — fontes separadas (`body.html`, `style.css`, `script.js`) usadas durante o desenvolvimento.
- `src/assets-otimizados/` — imagens otimizadas para web (fotos do Diego em .webp e logos). As fotos originais em alta resolução não estão no repositório.

## Como trocar o número do WhatsApp

1. Abra `index.html`.
2. Perto do topo (aprox. linha 12), encontre:
   ```js
   window.DEVEGO_WHATSAPP = "55XXXXXXXXXXX";
   ```
3. Troque `55XXXXXXXXXXX` pelo número do WhatsApp Business no formato **55 + DDD + número**, só dígitos (ex.: `5547999998888`).
4. Se quiser, ajuste também a mensagem padrão em `window.DEVEGO_WHATSAPP_MSG`.
5. Salve e faça commit/push na `main` (veja abaixo).

O número só precisa ser alterado **neste lugar**; todos os botões leem essa variável.

## Como funcionam os deploys

- O repositório fica conectado a um projeto na **Vercel** como site estático (sem build; a raiz do repositório é publicada).
- **Todo push na branch `main` gera automaticamente um novo deploy de produção.**
- Pull requests / outras branches geram deploys de preview.
- Para testar localmente, basta abrir `index.html` no navegador.

## Pendências

- [ ] Número do WhatsApp Business (ver TODO acima).
- [ ] Logo da Veadin (hoje é um wordmark em texto).
- [ ] Confirmar se o logo Neoage corresponde à New Age AdTech.
- [ ] Domínio final: `deviegoservicos.com.br` está como placeholder no canonical.
