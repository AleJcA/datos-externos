import { Component, OnInit } from '@angular/core';
import { Paisesapi } from '../paisesapi';
import { Country } from './IPaises';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-paises',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paises.html',
  styleUrl: './paises.css',
})
export class Paises implements OnInit {

   countries: Country[] = [];

  constructor(private paisesapi: Paisesapi) {}

  limit: number = 10;

  ngOnInit(): void {
    this.paisesapi.getCountries().subscribe(data => {
      this.countries = data.slice(0, this.limit);
    });
  }

}
