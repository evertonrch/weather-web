import { Component, OnInit } from '@angular/core';
import { Weather } from 'src/app/models/weather';
import { WeatherService } from 'src/app/services/weather.service';

@Component({
  selector: 'app-weather-home',
  templateUrl: './weather-home.component.html',
})
export class WeatherHomeComponent implements OnInit {

  private initialCity = "Brasilia";

  private weather!: Weather;

  constructor(
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    this.getWeatherData(this.initialCity)
  }

  public getWeatherData(cityName: string): void {
    // pegar dinamicamente pela lat e long: &query=40.7831,-73.9712"
    this.weatherService.getWeatherData(cityName)
      .subscribe({
        next: response => {
          if (response) {
            this.weather = response
            console.log(this.weather.location.region)
          }
        },
        error: (error: Error) => alert(error.message)
      })
  }
}
