import { Injectable } from '@angular/core';
import { WeatherService } from './weather.service';
import { Observable } from 'rxjs';
import { WeatherApi } from '../models/weather-api';
import { environment } from 'src/environment/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WeatherStackApiService implements WeatherService {

  private readonly API_KEY = environment.weatherStackApi.apiKey
  private readonly URL_BASE = environment.weatherStackApi.urlBase

  constructor(
    private http: HttpClient
  ) {}

  getWeatherData(cityName: string): Observable<WeatherApi> {
    return this.http.get<WeatherApi>(`${this.URL_BASE}/current?access_key=${this.API_KEY}&query=${cityName}`, {})
  }
  getWeatherByCoords(lat: number, lon: number): Observable<WeatherApi> {
    throw new Error("funcionalidade ainda nao disponivel.")
  }
}
