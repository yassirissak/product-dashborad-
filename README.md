# Dynamic Product Dashboard

A React + Vite dashboard that renders product cards dynamically, supports filtering by availability, and uses conditional rendering for empty and out-of-stock states.

## Features

- Iterative rendering of product cards from a data array
- Conditional rendering for:
  - Empty product lists
  - Product availability status
  - Out-of-stock messaging
- Availability filter toggle (`Show In-Stock Only`)
- Styling with CSS Modules and Material UI

## Project Structure

- `src/App.jsx`: Main dashboard container and filter logic
- `src/components/ProductList.jsx`: Product list iteration and conditional states
- `src/components/ProductCard.jsx`: Individual card display
- `src/styles/ProductCard.module.css`: Card styles and out-of-stock styling
- `src/setupTests.js`: Jest/RTL setup

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

## Build

```bash
npm run build
```
