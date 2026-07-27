# Amoy da Terra

Site fictício de uma marca de velas artesanais personalizadas, desenvolvido como projeto de estudo e prática de front-end.

## Sobre o projeto

Amoy da Terra é uma marca fictícia com uma pequena história por trás dela, criada para dar contexto e identidade ao site. A proposta do projeto foi ir além de um layout genérico, explorando:

- Uma **paleta de cores divertidas**, fugindo um pouco do conforto;
- **Formas e símbolos lúdicos**, com uma pegada mais próxima do universo infantil;
- Uma estética que mistura o artesanal com o imaginário, remetendo a criatividade e leveza.

O objetivo principal foi treinar HTML, CSS e responsividade construindo algo com identidade visual própria, ao invés de seguir um template pronto.

## Páginas

- **Home** — Apresentação da marca, seção de benefícios, avaliações de clientes fictícios e clube de assinatura.
- **Produtos** — Catálogo de velas, painel de fotos e detalhes do clube de assinatura "Clube Amoy da Terra".

## Tecnologias utilizadas

- **HTML5**
- **CSS3** (Flexbox, Grid, Media Queries, `clamp()`)
- **React** (com Vite)
- **React Router** (navegação entre páginas)
- **ESLint**

## Responsividade

O site foi desenvolvido com abordagem *desktop-first* e adaptado para mobile através de media queries. Alguns pontos de quebra variam entre seções conforme a necessidade visual de cada bloco, ao invés de um único valor fixo em todo o site.

### Como rodar o projeto localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/rbcmds/Amoy-da-Terra.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd Amoy-da-Terra
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Rode o projeto em ambiente de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`) no navegador.

## Estrutura de pastas

amoy-da-terra-react/
├── public/
│   ├── fonts/
│   │   ├── Lexend/
│   │   └── Loveya/
│   └── imgs/
│       ├── png/
│       └── svg/
├── src/
│   ├── assets/
│   ├── components/
│   └── pages/
├── index.html
├── package.json
└── README.md
```

## Status

Projeto em desenvolvimento contínuo, com ajustes de responsividade sendo feitos como parte do aprendizado.

---

Desenvolvido por Rebeca como projeto de estudo front-end.
