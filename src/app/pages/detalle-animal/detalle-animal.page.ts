import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detalle-animal',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    RouterLink
  ],
  templateUrl: './detalle-animal.page.html',
  styleUrls: ['./detalle-animal.page.scss']
})
export class DetalleAnimalPage {
  animal = {
    nombre: 'León',
    descripcionLarga: 'El león es un felino grande y fuerte que habita en las sabanas africanas...',
    habitat: 'Sabana africana',
    dieta: 'Carnívoro',
    img: 'assets/img/leon.jpg'
  };
}


