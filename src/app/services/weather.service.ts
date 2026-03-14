import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  // criar um contrato weather e classes concretas para apis diferentee

  private readonly API_KEY = environment.weatherApi.apiKey
  private readonly URL_BASE = environment.weatherApi.urlBase

  constructor(
    private http: HttpClient
  ) {}

  public getWeatherData(cityName: string): Observable<any> {
    return this.http.get(`${this.URL_BASE}?key=${this.API_KEY}&q=${cityName}`, {})
  }

  public getWeatherByCoords(lat: number, lon: number): Observable<any> {
    return this.http.get(`${this.URL_BASE}?key=${this.API_KEY}&q=${lat},${lon}`, {})
  }
}
