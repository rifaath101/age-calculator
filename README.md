# Age Calculator

A responsive web app that calculates your exact age in **years**, **months**, and **days** from your date of birth. Enter your birth date and the result updates instantly — no submit button required.

## Features

- **Live age calculation** — results update as you type a valid date
- **Detailed breakdown** — shows years, months, and days since your last birthday
- **Input validation** — checks that day (1–31), month (1–12), and year (1960–2026) are valid
- **Accessible UI** — labeled inputs, error messages, and screen-reader-friendly results
- **Responsive design** — works on desktop and mobile, with light and dark mode support

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for development and builds
- Plain CSS (no UI framework)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## How It Works

The app takes three separate inputs — day, month, and year — and validates each one independently. When all fields contain a valid date, `calculateAge()` computes:

1. **Years** — full years since birth, accounting for whether this year's birthday has passed
2. **Months** — remaining months since the most recent birthday
3. **Days** — remaining days since the start of the current month segment

Age is derived during render from the input state rather than stored in a separate effect, keeping the logic simple and in sync with the UI.

## Project Structure

```
src/
├── App.tsx       # Main component — form inputs, validation, age logic
├── App.css       # Component styles
├── index.css     # Global styles, theme variables, layout
└── main.tsx      # App entry point
```
