import { WeatherData } from "../Interfaces/weather.interface";

export const WEATHER_MOCK: Record<string, WeatherData> = {
  cdmx: {
    tempC: 18,
    description: 'Parcialmente nublado',
    icon: '02d',
    humidity: 65,
    windMs: 3,
    feelsLikeC: 17,
  },
  paris: {
    tempC: 15,
    description: 'Lluvia ligera',
    icon: '10d',
    humidity: 80,
    windMs: 4,
    feelsLikeC: 14,
  },
};
