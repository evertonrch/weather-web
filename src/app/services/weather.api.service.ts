import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';
import { WeatherService } from './weather.service';
import { WeatherApi } from '../models/weather-api';

@Injectable({
  providedIn: 'root'
})
export class WeatherAPIService implements WeatherService {

  private readonly API_KEY = environment.weatherApi.apiKey
  private readonly URL_BASE = environment.weatherApi.urlBase

  constructor(
    private http: HttpClient
  ) {}

  getWeatherData(cityName: string): Observable<WeatherApi> {
    return this.http.get<WeatherApi>(`${this.URL_BASE}?key=${this.API_KEY}&q=${cityName}`, {})
  }

  getWeatherByCoords(lat: number, lon: number): Observable<WeatherApi> {
    return this.http.get<WeatherApi>(`${this.URL_BASE}?key=${this.API_KEY}&q=${lat},${lon}`, {})
  }
}
