import { Component, signal } from '@angular/core';
import { TarjetaCreditoComponent } from './components/tarjeta-credito/tarjeta-credito';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarjetaCreditoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('FFTarjetaCredito');
}