import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { faDroplet, faTemperatureHigh, faTemperatureLow, faWind } from '@fortawesome/free-solid-svg-icons';
import { WeatherApi } from 'src/app/models/weather-api';

@Component({
  selector: 'app-weather-card',
  templateUrl: './weather-card.component.html',
  styleUrls: []
})
export class WeatherCardComponent implements OnChanges {

  @Input("weatherDataIn") weatherData!: WeatherApi;

  minTemperatureIcon = faTemperatureLow;
  maxTemperatureIcon = faTemperatureHigh;
  humidityIcon = faDroplet;
  windIcon = faWind;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['weatherDataIn']) {
      console.log("ATUALIZANDO COMPONENTE: WEATHER CARD", this.weatherData)
    }
  }
}
