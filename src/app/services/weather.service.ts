import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';
import { Weather } from '../models/weather';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private readonly API_KEY = environment.apiKey
  private readonly URL_BASE = environment.urlBase

  constructor(
    private http: HttpClient
  ) {}

  public getWeatherData(cityName: string): Observable<any> {
    return this.http.get(`${this.URL_BASE}/current?access_key=${this.API_KEY}&query=${cityName}`, {})
  }

  public getWeatherByCoords(lat: number, lon: number): Observable<Weather> {
    return this.http.get<Weather>(`${this.URL_BASE}/current?access_key=${this.API_KEY}&query=${lat},${lon}`, {})
  }
}
