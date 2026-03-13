import { Component, OnDestroy, OnInit } from '@angular/core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';



import { Subject, takeUntil } from 'rxjs';
import { Weather } from 'src/app/models/weather';
import { WeatherService } from 'src/app/services/weather.service';

@Component({
  selector: 'app-weather-home',
  templateUrl: './weather-home.component.html',
})
export class WeatherHomeComponent implements OnInit, OnDestroy {

  private readonly destroy$: Subject<void> = new Subject();
  initialCity = "Brasilia";
  private weather!: Weather;

  searchIcon = faMagnifyingGlass

  constructor(
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const {latitude, longitude, accuracy} = position.coords
        console.log(latitude, longitude, accuracy)
        this.getWeatherByCoords(latitude, longitude)
      },
      (error) => alert(error.message),
      {
        enableHighAccuracy: true
      }
    )
  }

  public onSubmit(): void {
    this.getWeatherData(this.initialCity)
    this.initialCity = ""
  }

  public getWeatherData(cityName: string): void {
    this.weatherService.getWeatherData(cityName)
      .subscribe({
        next: response => {
          if (response) {
            this.weather = response
            console.log(this.weather)
          }
        },
        error: (error: Error) => alert(error.message)
      })
  }

  public getWeatherByCoords(lat: number, lon: number): void {
    this.weatherService.getWeatherByCoords(lat, lon)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: response => {
          console.log(response)
        },
        error: error => alert(error.message)
      })
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
  }
}
