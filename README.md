# Weather App

This project is a weather application built with React, TypeScript, and Vite.  
It allows users to search for the current weather conditions of a city by entering a city name and country code.

The application retrieves weather data from the OpenWeather API and displays temperature, humidity, weather conditions, and the local time of the searched location. Recent searches are stored locally so users can quickly repeat previous queries.

## Features

- Search weather by city and country code
- Display temperature, humidity, and weather condition
- Display the local time of the searched location
- Search history stored in local storage
- Re-run or delete previous searches
- Responsive layout for desktop and mobile
- Theme modes: Light, Dark, and Auto
- Auto theme adjusts based on sunrise and sunset of the searched location

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- OpenWeather API
- Firebase Hosting

## Installation

Clone the repository.

```bash
git clone https://github.com/Zacrius/todays-weather-v1.git
```

Navigate to the project folder.

```bash
cd todays-weather-v1
```

Install dependencies.

```bash
npm install
```

Create a `.env` file in the project root and add your OpenWeather API key.

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Run the development server.

```bash
npm run dev
```

## Build

Create a production build.

```bash
npm run build
```

## Deployment

The application is deployed using Firebase Hosting.

To deploy manually:

```bash
firebase deploy
```

## Project Structure

```
src
├── assets
│
├── components
│   ├── SearchBar.tsx
│   ├── WeatherCard.tsx
│   └── HistoryList.tsx
│
├── pages
│   └── WeatherPage.tsx
│
├── services
│   └── weatherApi.ts
│
├── lib
│   ├── storage.ts
│   ├── time.ts
│   ├── theme.ts
│   └── weatherIcon.ts
│
└── App.tsx
```

## Assumptions

- The OpenWeather current weather API is used for retrieving weather data.
- Sunrise and sunset timestamps from the API determine whether a location is currently day or night when the theme is set to Auto.
- Search history is stored locally in the browser using local storage.
