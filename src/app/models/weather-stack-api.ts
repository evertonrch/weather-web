export interface WeatherStackApi {
  current: {
    humidity: number,
    is_day: string,
    pressure: number,
    temperature: number,
    visibility: number,
    weather_descriptions: string[],
    wind_speed: number
  },

  location: {
    country: string,
    name: string,
    lat: string,
    lon: string,
    region: string
  }
}
