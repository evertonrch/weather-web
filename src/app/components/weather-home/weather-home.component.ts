import { Component, OnDestroy, OnInit } from '@angular/core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';


import { Subject, takeUntil } from 'rxjs';
import { WeatherApi } from 'src/app/models/weather-api';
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

  constructor(
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    this.getWeatherData(this.initialCity)
  }

  public onSubmit(): void {
    this.getWeatherData(this.initialCity)
    this.initialCity = ""
  }

  public getWeatherData(cityName: string): void {
    this.weatherService.getWeatherData(cityName)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: response => {
          if (response) {
            console.log(response)
            this.weatherData = response
          }
        },
        error: (error: Error) => alert(error.message)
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

  private processCoords(): void {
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
