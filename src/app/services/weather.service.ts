import { Observable } from "rxjs";
import { WeatherApi } from "../models/weather-api";

export interface WeatherService {

  getWeatherData(cityName: string): Observable<WeatherApi>;
  getWeatherByCoords(lat: number, lon: number): Observable<WeatherApi>;
}


