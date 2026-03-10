# Weather App (React + Vite)

This app fetches live weather data from OpenWeatherMap using Axios.

## Create OpenWeather API Key

1. Go to [OpenWeather](https://openweathermap.org/).
2. Sign up or log in.
3. Open your account dashboard and go to **API keys**.
4. Create a new key and copy it.

Note: New API keys can take a few minutes to become active.

## Project Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root:

```env
VITE_OPENWEATHER_API_KEY=your_actual_openweather_api_key
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local Vite URL shown in the terminal.

## Environment Example

You can copy from `.env.example`:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
```
