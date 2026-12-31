# TEFILOT תפילות — site oficial

Landing page da banda cristã de metal TEFILOT, construída com React, Vite, TypeScript, Tailwind CSS v4, Swiper, React Toastify, React Router e Lucide React.

> Pelo vale, sem medo da morte.

## Stack

- React 19 + Vite 7
- TypeScript / TSX
- Tailwind CSS v4
- React Router
- Swiper
- React Toastify
- Lucide React
- API nativa de áudio

## Desenvolvimento

```bash
npm install
npm run dev -- --force
```

A aplicação abre em:

```text
http://localhost:3000
```

## Validação

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Rotas

- `/` — landing page
- `/faixa/born-again`
- `/faixa/mizmor-23`
- `/faixa/the-call`
- `/faixa/facing-the-giant`
- `/faixa/lies`
- `/faixa/kairos`

Rotas de faixa inválidas exibem uma página 404 temática.

## Estrutura principal

```text
src/
├── components/
│   ├── layout/
│   ├── player/
│   └── sections/
├── context/
│   └── PlayerContext.tsx
├── data/
│   ├── site.ts
│   └── tracks.ts
├── pages/
│   ├── Home.tsx
│   └── TrackPage.tsx
├── App.tsx
└── index.css
```

## Assets públicos

A capa usada pelo Hero, álbum, CD e compartilhamento social fica em:

```text
public/ep-cover.png
```

Os backgrounds ficam em:

```text
public/img/tracks/
```

Áudios esperados:

```text
public/audio/01-born-again.mp3
public/audio/02-mizmor-23.mp3
public/audio/03-the-call.mp3
public/audio/04-facing-the-giant.mp3
public/audio/05-lies.mp3
public/audio/06-kairos.mp3
```

Atualmente existem os arquivos 01, 02 e 06. Os arquivos 03, 04 e 05 ainda são placeholders de caminho; a interface exibe um toast quando eles não estão disponíveis.

O ícone final da aplicação deve ser colocado em `public/img/`. Após o arquivo ser fornecido, ele pode ser referenciado no `index.html` como favicon.

## Funcionalidades

- player global com um único elemento de áudio;
- play/pause, anterior, próxima, progresso, volume e mute;
- CD giratório com pausa preservando a posição;
- background por faixa com zoom durante reprodução;
- tracklist e Swiper integrados ao mesmo player;
- páginas individuais com letras e SEO dinâmico;
- cópia de letra com toast;
- newsletter local em `localStorage`;
- menu mobile com bloqueio de scroll;
- paleta preta, dourado envelhecido e osso;
- suporte a `prefers-reduced-motion`.

## Placeholders / TODO

- links oficiais de Instagram, YouTube e Spotify;
- e-mail oficial de contato;
- API definitiva da newsletter;
- informações verificadas sobre integrantes e trajetória;
- três arquivos MP3 restantes;
- favicon final.

Não há backend, autenticação ou banco de dados neste escopo.
