# Weather App

This project is a simple weather application built with React, TypeScript, and Vite. It allows users to search for the current weather conditions of a city by providing the city name and country code.

The application retrieves weather data from the OpenWeather API and displays the temperature, humidity, weather condition, and the time of the request. It also stores recent searches locally so users can quickly repeat previous queries.

## Features

- Search weather by city and country
- Display current temperature, humidity, and weather condition
- Store recent searches in local storage
- Responsive layout for desktop and mobile
- Light and dark theme support

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- OpenWeather API
- Firebase Hosting

## Installation

Clone the repository.

git clone https://github.com/Zacrius/todays-weather-v1.git

cd weather-app

Install dependencies.

npm install

Create a `.env` file in the project root and add your OpenWeather API key.
VITE_OPENWEATHER_API_KEY=your_api_key_here

Run the development server.

npm run dev

## Build

To create a production build.

npm run build

## Deployment

The application is deployed using Firebase Hosting.
To deploy manually.
firebase deploy
