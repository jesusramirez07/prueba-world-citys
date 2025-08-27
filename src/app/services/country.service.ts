import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CountryInfo } from '../core/Interfaces/country.interface';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private http = inject(HttpClient);

  getByName(name: string): Observable<CountryInfo> {
    const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`

    return this.http.get<any[]>(url).pipe(
      map(([c]) => ({
        population: c.population,
        currencies: Object.values(c.currencies ?? {}).map((v: any) =>
         `${v.name} ${v.symbol ? '(' + v.symbol + ')' : ''}`.trim()
        ),
        languages: Object.values(c.languages ?? {}),
        capital: (c.capital ?? ['—'])[0],
        region: c.region,
        subregion: c.subregion,
      } as CountryInfo))
    );
  }
}
