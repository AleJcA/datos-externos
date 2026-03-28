import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Paises } from './paises/paises';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Paises],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('datos-externos');
}
