# ✈️ Fickle Flight

A modern, fully responsive flight booking web app built with React. Fickle Flight lets users explore destinations, search flights, and browse hotels through a clean tab-based interface.

## Features

- **Explore tab** — landing view for discovering trips and offers
- **Flights tab** — flight search and results view
- **Hotels tab** — hotel browsing view
- **Floating quick tab switcher** — switch between Explore, Flights, and Hotels from anywhere in the app
- **Fully responsive UI** — designed to work across mobile, tablet, and desktop screen sizes

## Tech Stack

- [React 19](https://react.dev/) with Create React App (`react-scripts` 5)
- [React Router DOM 7](https://reactrouter.com/) for routing
- [Axios](https://axios-http.com/) for HTTP requests
- Plain CSS for component styling
- Jest + React Testing Library for tests

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

```bash
git clone https://github.com/rabiussaim/Fickle-Flight.git
cd Fickle-Flight
npm install
```

### Run locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser. The page reloads automatically when you make changes.

### Run tests

```bash
npm test
```

### Production build

```bash
npm run build
```

This builds the app for production into the `build` folder, with React bundled in production mode and the build minified for the best performance.

## Project Structure

```
src/
├── App.js                  # Root component with tab navigation (Explore / Flights / Hotels)
├── index.js                # App entry point
├── index.css               # Global styles
└── component/
    └── Project/
        ├── Page1/          # Explore / landing page
        └── Page2/
            └── MainPage/   # Flights and hotels main page
```

## Author

**Hafiz Rabi Us Saim** — MERN Stack Developer

- GitHub: [@rabiussaim](https://github.com/rabiussaim)
- LinkedIn: [hafiz-rabi-us-saim](https://www.linkedin.com/in/hafiz-rabi-us-saim-637244397)
