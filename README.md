# Pokemon Tracker

A simple React app built with Vite that allows you to compare Pokemon types and track battle statistics. Load random Pokemon and see who has the type advantage based on PokeAPI data.

## Features

- Load random Pokemon from the PokeAPI.
- Compare two Pokemon for type advantages (e.g., Fire beats Grass).
- Track statistics: type matches, wins, and total comparisons with percentages.
- Responsive UI with loading states and error handling.

## Prerequisites

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [Visual Studio Code](https://code.visualstudio.com/) with the recommended extensions (optional but recommended).

## Getting Started

### 1. Open the Project in VS Code

1. Download or clone the repository.
2. Open VS Code.
3. Go to **File > Open Folder** and select the `PokemonTracker` folder (the one containing `package.json`).

### 2. Install Dependencies

In the VS Code terminal (or your system's terminal), run:

```bash
npm install
```

This will install all necessary dependencies from `package.json`.

### 3. Start the Development Server

Run the following command in the VS Code terminal:

```bash
npm run dev
```

- The app will start on `http://localhost:5173` (or another port if 5173 is busy).
- Open the URL in your browser to view the app.
- The server supports Hot Module Replacement (HMR) for instant updates during development.

### 4. Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder. You can preview it with:

```bash
npm run preview
```

### 5. Linting

To check for code quality issues:

```bash
npm run lint
```

## How to Use the App

1. Click "Load Random Pokemon" to fetch a new Pokemon.
2. The app compares the new Pokemon with the previous one and shows the result (e.g., "NEW POKÉMON WINS!").
3. View stats at the bottom, including percentages of wins.
4. Repeat to build up statistics.

## Project Structure

- `src/App.jsx`: Main component with state and logic.
- `src/components/PokemonCard/`: Displays Pokemon details.
- `src/Services/`: API calls and comparison logic.
- `src/constants.js`: App constants.
- `public/`: Static assets.
- `vite.config.js`: Vite configuration.

## Technologies Used

- **React 19**: For building the UI.
- **Vite**: For fast development and building.
- **PokeAPI**: External API for Pokemon data.
- **ESLint**: For code linting.

## Troubleshooting

- If `npm install` fails, ensure Node.js is installed and up to date.
- If the dev server doesn't start, check if port 5173 is free or change it in `vite.config.js`.
- For API errors, check your internet connection (PokeAPI requires online access).

## Contributing

Feel free to fork and improve! Add tests or new features.

## License

This project is for educational purposes. PokeAPI data is © Nintendo/Creatures Inc./GAME FREAK inc.
