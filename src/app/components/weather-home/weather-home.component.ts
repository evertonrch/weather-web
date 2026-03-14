import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';


import { Subject, takeUntil } from 'rxjs';
import { WeatherApi } from 'src/app/models/weather-api';
import { WeatherAPIService } from 'src/app/services/weather.api.service';
import { WeatherService } from 'src/app/services/weather.service';

@Component({
  selector: 'app-weather-home',
  templateUrl: './weather-home.component.html',
})
export class WeatherHomeComponent implements OnInit, OnDestroy {

  private readonly destroy$: Subject<void> = new Subject();
  initialCity = "Brasilia";
  weatherData!: WeatherApi;

  searchIcon = faMagnifyingGlass

  weatherService: WeatherService = inject(WeatherAPIService);

  constructor() {}

  ngOnInit(): void {
    this.getWeatherData(this.initialCity)
  }

  public onSubmit(): void {
    this.getWeatherData(this.initialCity)
    this.initialCity = ""
  }

  public getWeatherData(cityName: string): void {

    if (this.hasText(cityName)) {
      alert("insira uma localidade valida")
      return
    }

    if(this.isNumber(cityName)) {
      alert("insira uma localidade valida")
      return
    }

    this.weatherService.getWeatherData(cityName)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: response => {
          if (response) {
            console.log(response)
            this.weatherData = response
          }
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse) {
            switch(error.status) {
              case 400:
                alert(`o local pesquisado esta incorreto, tente novamente.`)
                break;
              case 500:
                alert(`Erro interno: ${error.message}`)
                break;
              default:
                alert(error.message)
            }
          } else if(error instanceof Error) {
            alert(error.message)
          } else {
            alert("error desconhecido")
          }
        }
      })
  }

  public getWeatherByCoords(lat: number, lon: number): void {
    this.weatherService.getWeatherByCoords(lat, lon)
      .subscribe({
        next: response => {
          console.log(response)
        },
        error: error => alert(error.message)
      })
  }

  private hasText(text: string): boolean {
    return !text || text.trim().length === 0;
  }

  private isNumber(text: string): boolean {
    return /^\d+$/.test(text);
  }

  private processCoords(): void {
    if(!navigator.geolocation) {
      alert("o browser nao suporta geolocalizacao")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const {latitude, longitude} = position.coords
        this.getWeatherByCoords(latitude, longitude)
      },
      (error) => alert(error.message),
      {
        enableHighAccuracy: true
      }
    )
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
  }
}
