import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from './paises/IPaises';

@Injectable({
  providedIn: 'root',
})
export class Paisesapi {
  private apiUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,population,flags';

  constructor(private http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(this.apiUrl);
  }
}
