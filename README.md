# ISS Intelligence Dashboard

A modern, real-time dashboard for tracking the International Space Station (ISS), monitoring astronauts in space, and reading the latest science news with an integrated AI chatbot.

## Features

- **ISS Live Tracking**: Real-time ISS position on an interactive Leaflet map with speed calculation using the Haversine formula
- **People in Space**: Live count and list of astronauts currently in orbit
- **News Dashboard**: Searchable, sortable science news with 15-minute localStorage caching
- **AI Chatbot**: Hugging Face-powered assistant that answers only from dashboard data
- **Charts**: Recharts-powered speed history line chart and news source distribution pie chart
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Optimized for mobile, tablet, and desktop

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS 4
- React Router DOM
- Axios
- React Leaflet + Leaflet
- Recharts
- Lucide React
- React Hot Toast
- Framer Motion
- date-fns

## Setup

1. Clone the repository and navigate to the project folder.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Add your API keys to `.env`:
   - `VITE_NEWS_API_KEY`: Get a free key from [NewsAPI](https://newsapi.org/)
   - `VITE_AI_TOKEN`: Your Hugging Face API token

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Build for production:
   ```bash
   npm run build
   ```

## Deployment (Vercel)

1. Push your code to GitHub.

2. Import the repository on [Vercel](https://vercel.com/).

3. Add environment variables in Vercel project settings:
   - `VITE_NEWS_API_KEY`
   - `VITE_AI_TOKEN`

4. Deploy. Vercel will automatically run `npm run build`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_NEWS_API_KEY` | NewsAPI.org API key |
| `VITE_AI_TOKEN` | Hugging Face API token |

## Project Structure

```
src/
  api/          # API functions (ISS, Astros, News, Hugging Face)
  components/   # Shared components (Navbar, Layout, Cards, etc.)
  hooks/        # Custom React hooks
  utils/        # Utilities (Haversine, formatters)
  map/          # Leaflet map components
  charts/       # Recharts components
  chatbot/      # AI chatbot components
  store/        # React Context for global state
  pages/        # Page components (Dashboard, News)
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
