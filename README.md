# CryptoPlace

CryptoPlace is a small, modern React app built with Vite that displays cryptocurrency market data and charts. It demonstrates a clean component structure, context-based state, and integration with the CoinGecko public API and `react-google-charts` for visualization.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Environment Variables](#environment-variables)
  - [Run Locally](#run-locally)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Data Source & API Notes](#data-source--api-notes)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

This project fetches market data for cryptocurrencies (prices, market caps, price change, etc.) and presents it in list and chart form. It uses a context provider (`CoinContext`) to store global state (currency, coin list) and components for pages and charts.

## Features

- Live market data from CoinGecko (via the public REST API)
- Line chart visualizations using `react-google-charts`
- Routing between a home page and a coin detail page (`react-router-dom`)
- Centralized state using React Context (`src/context/CoinContext.jsx`)
- Simple, responsive layout components: `NavBar`, `Footer`, and reusable `LineChart`

## Tech Stack

- React 19
- Vite (development + build tooling)
- react-router-dom (routing)
- react-google-charts (charts)
- CoinGecko public API (market data)
- ESLint for linting

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm (comes with Node.js)

### Install

Open a terminal in the project root (`c:\React\Website\cryptoplace`) and run:

```powershell
npm install
```

### Environment Variables

This project expects a CoinGecko API key injected via Vite environment variables. Create a `.env` file in the project root (or `.env.local`) and add:

```env
VITE_COINGECKO_API_KEY=your_coingecko_api_key_here
```

Notes:

- The app sends the API key in the `x-cg-demo-api-key` header (see `src/context/CoinContext.jsx`).
- If you don't provide a key the API may still work for public endpoints, but you could hit stricter rate limits or see demo key behavior.

### Run Locally

Start the dev server:

```powershell
npm run dev
```

Then open `http://localhost:5173` (or the port printed by Vite) in your browser.

### Build for Production

```powershell
npm run build

# preview the production build locally
npm run preview
```

## Available Scripts

- `npm run dev` — start development server (Vite)
- `npm run build` — build production assets
- `npm run preview` — locally preview the production build
- `npm run lint` — run ESLint against the project

## Project Structure

Key files and directories (top-level `src/`):

- `src/main.jsx` — application entry
- `src/App.jsx` — root app + routes
- `src/index.css` — global styles
- `src/context/CoinContext.jsx` — central context for currency & coin data (fetches CoinGecko)
- `src/components/NavBar/` — navigation UI (`NavBar.jsx`, `NavBar.css`)
- `src/components/Footer/` — footer UI (`Footer.jsx`, `Footer.css`)
- `src/components/LineChart/` — chart component using `react-google-charts`
- `src/pages/Home/` — home page (`Home.jsx`, `Home.css`)
- `src/pages/Coin/` — coin detail page (`Coin.jsx`, `Coin.css`)

You can explore these files for component-level implementation details.

## Key Components

- `CoinContext` (`src/context/CoinContext.jsx`):
  - Fetches market data from CoinGecko and exposes `allCoin`, `currency`, and `setCurrency`.
  - Uses the `VITE_COINGECKO_API_KEY` environment variable in the `x-cg-demo-api-key` header.
- `NavBar` (`src/components/NavBar/NavBar.jsx`): app navigation and currency selector.
- `LineChart` (`src/components/LineChart/LineChart.jsx`): renders price history using `react-google-charts`.
- `Home` (`src/pages/Home/Home.jsx`): lists coins with quick stats.
- `Coin` (`src/pages/Coin/Coin.jsx`): shows details and a chart for a single coin.

## Data Source & API Notes

- The app fetches data from the CoinGecko Markets endpoint:
  `https://api.coingecko.com/api/v3/coins/markets?vs_currency=<currency>`
- The project currently includes an API header `x-cg-demo-api-key` set from `VITE_COINGECKO_API_KEY`.
- CoinGecko enforces rate limits; if you make many requests while developing, consider caching responses or using fewer refreshes.

## Troubleshooting

- Blank data / empty lists:
  - Ensure `VITE_COINGECKO_API_KEY` is set (if you rely on a demo key) or remove the header to test public endpoints.
  - Check browser console for network errors and CORS issues.
- Dev server won't start / port conflicts:
  - Vite defaults to port 5173; if it's in use either stop the other process or set `PORT` environment variable.
- ESLint errors:
  - Run `npm run lint` and address reported issues; ESLint configuration lives at the project root.

## Contributing

Contributions are welcome.

- Create an issue describing the change or bug.
- Open a PR with focused commits and a description of the change.

Please run the linter before opening a PR:

```powershell
npm run lint
```

## License
MIT




