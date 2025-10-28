import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-animales',
  standalone: true,
  imports: [
    CommonModule, // <-- necesario para *ngFor
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    RouterLink
  ],
  templateUrl: './lista-animales.page.html',
  styleUrls: ['./lista-animales.page.scss']
})
export class ListaAnimalesPage {
  animales = [
    { nombre: 'León', descripcionCorta: 'Rey de la selva', img: 'assets/img/leon.jpg' },
    { nombre: 'Elefante', descripcionCorta: 'El gigante gentil', img: 'assets/img/elefante.jpg' },
    { nombre: 'Tigre', descripcionCorta: 'Feroz y ágil', img: 'assets/img/tigre.jpg' },
  ];
}
