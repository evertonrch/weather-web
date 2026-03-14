export interface WeatherApi {
  current: {
    humidity: number,
    temp_c: number,
    wind_degree: number
  },

  location: {
    name: string,
    region: string,
    country: string
  }
}
