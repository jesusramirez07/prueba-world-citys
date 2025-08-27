import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { WEATHER_MOCK } from '../core/datamock/weather.mock';
import { WeatherData } from '../core/Interfaces/weather.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private http = inject(HttpClient);

  constructor() {}

  getByCoords(
    lat: number,
    lon: number,
    fallbackId?: string
  ): Observable<WeatherData> {
    const key = environment.openWeatherApiKey;
    if (!key) {
      return of(WEATHER_MOCK[fallbackId ?? 'cdmx']);
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric&lang=es`;
    return this.http.get<any>(url).pipe(
      map(
        (r) =>
          ({
            tempC: r.main.temp,
            description: r.weather?.[0]?.description ?? '—',
            icon: r.weather?.[0]?.icon,
            humidity: r.main.humidity,
            windMs: r.wind.speed,
            feelsLikeC: r.main.feels_like,
          } as WeatherData)
      ),
      catchError(() => of(WEATHER_MOCK[fallbackId ?? 'cdmx']))
    );
  }
}
