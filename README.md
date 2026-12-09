# Site LuBella Ateliê

Mini site de catálogo e pedidos da LuBella Ateliê. É um site estático (HTML, CSS e JavaScript, sem servidor e sem banco de dados), feito para rodar de graça no Cloudflare Pages ou no GitHub Pages.

## O que tem em cada pasta

```
lubella-site/
├── index.html        → a página (textos fixos: título, "Como funciona")
├── js/config.js      → ⭐ O ARQUIVO QUE VOCÊ EDITA: preços, produtos, fotos, WhatsApp, perguntas
├── js/app.js         → a lógica do site (não precisa mexer)
├── css/style.css     → cores e fontes (as cores ficam no topo, em :root)
└── img/              → fotos e logo
```

## Como trocar preços, produtos e fotos

1. Abra `js/config.js`.
2. Para mudar um preço, troque o número em `preco:` (use ponto: `89.90`).
3. Para trocar uma foto: coloque a foto nova na pasta `img/` (JPG quadrado, cerca de 800 × 800 px, até 300 KB) e troque o nome em `imagem:`.
   - As fotos de papelaria ainda são ilustrações (`img/placeholder-...svg`). Troque assim que tiver fotos reais.
4. Para esconder um produto sem apagar, mude `ativo: true` para `ativo: false`.
5. Para criar um produto novo, copie um bloco inteiro `{ ... },` e mude `id`, `nome`, `descricao`, `imagem` e `opcoes`.
6. Salve. O site publicado atualiza sozinho em 1 a 2 minutos.

Faixa de aviso, ocasiões e sugestões (também em js/config.js)
aviso: o texto da faixa vinho no topo (Natal, Dia das Mães, volta às aulas). Deixe aviso: "" para esconder.
ocasioes: os cartões de "Para que é o seu pedido?". Cada um leva para uma categoria do catálogo.
sugestoes: no pedido, o site sugere um produto que combina. Ex.: "foto-imas": "estrela-natal".

Dica para reduzir o peso das fotos: use o site squoosh.app (grátis) e exporte em JPG com qualidade 75–80.

## Publicar pela primeira vez (GitHub + Cloudflare Pages, grátis)

### 1. Colocar os arquivos no GitHub
1. Crie uma conta em github.com.
2. Clique em **New repository**, dê o nome `lubella-site`, deixe **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Arraste **o conteúdo** da pasta `lubella-site` (index.html, as pastas css, js, img e este README) e clique em **Commit changes**.

### 2. Conectar no Cloudflare Pages
1. Crie uma conta grátis em dash.cloudflare.com.
2. No menu, vá em **Workers & Pages** → **Create** → aba **Pages** → **Connect to Git**.
3. Autorize o GitHub e escolha o repositório `lubella-site`.
4. Em **Project name**, troque para `lubella` (é ele que vira o endereço). Se estiver ocupado, use `atelielubella` ou `lubella-atelie`.
5. Em configurações de build: **Framework preset: None**, **Build command:** deixe vazio, **Build output directory:** `/`.
6. Clique em **Save and Deploy**. Em cerca de 1 minuto o site estará em `https://lubella.pages.dev` (ou no nome que você escolheu).

### 3. (Opcional) Domínio próprio
Registre `atelielubella.com.br` (ou `lubella.com.br`, se estiver livre) no Registro.br, cerca de R$ 40 por ano e, no projeto do Cloudflare Pages, vá em **Custom domains** → **Set up a custom domain**.

### Atualizar depois
No GitHub, abra o arquivo (ex.: `js/config.js`), clique no lápis ✏️, edite e clique em **Commit changes**. O Cloudflare publica sozinho.

### Alternativa: GitHub Pages
No repositório: **Settings** → **Pages** → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)` → **Save**. O endereço fica `https://SEU-USUARIO.github.io/lubella-site/`.

## Limites do plano grátis do Cloudflare Pages
Banda ilimitada, até 500 publicações por mês, até 20.000 arquivos e 25 MB por arquivo — muito mais do que este site precisa.

## Conferir antes de publicar
- Número do WhatsApp em `whatsapp:` (formato 55 + DDD + número).
- Fotos de clientes, principalmente de crianças, só com autorização por escrito.
