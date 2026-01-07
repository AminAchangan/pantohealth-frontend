# PANTO Traffic - Train Stations App

A modern, responsive frontend application visualizing German train stations on an interactive map.

## Technologies

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Map Library**: Leaflet + React Leaflet
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library

## Features

- **Interactive Map**: Displays train stations across Germany with custom clustered view.
- **Search & Filter**: Real-time filtering by city or station name.
- **Responsive Design**: Full sidebar navigation on desktop, collapsible menu on mobile.
- **Smooth Animations**: List transitions and map fly-to effects.
- **Robust Error Handling**: Graceful loading and error states.

## Setup & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Run Tests**:
   ```bash
   npm test
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Deployment

This project is optimized for deployment on Vercel or Netlify. Simply connect your repository and use the default Vite build settings.

## Design Decisions

- **Map Tiles**: Used CartoDB Voyager tiles for a clean, modern aesthetic that fits the PantoHealth brand options.
- **Tailwind v4**: Utilized the latest Tailwind version for optimal performance and simplified configuration.
- **Component Structure**: Separated Feature components (Map, List) from UI components (Card, Input) for maintainability.
