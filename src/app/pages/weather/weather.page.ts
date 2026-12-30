import { Component, input } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-weather',
  templateUrl: 'weather.page.html',
  styleUrls: ['weather.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar],
})
export class WeatherPage {
  /** Día de la ruta /weather/:date. Sin valor, la página muestra hoy. */
  readonly date = input<string>();
}
