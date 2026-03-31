import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para el *ngFor
import { IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { addIcons } from 'ionicons';
import { restaurantOutline, people } from 'ionicons/icons';

@Component({
  selector: 'app-mesas',
  templateUrl: './mesas.page.html',
  styleUrls: ['./mesas.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon, HeaderComponent, FooterComponent]
})
export class MesasPage {
  // Lista de prueba para el planning
  listaMesas = [
    { id: 'Mesa 1', estado: 'disponible' },
    { id: 'Mesa 2', estado: 'ocupada' },
    { id: 'Mesa 3', estado: 'disponible' },
    { id: 'Mesa 4', estado: 'disponible' },
    { id: 'Mesa 5', estado: 'disponible' },
    { id: 'Mesa 6', estado: 'ocupada' },
    { id: 'Mesa 7', estado: 'disponible' },
    { id: 'Mesa 8', estado: 'disponible' },
    { id: 'Mesa 9', estado: 'ocupada' },
    { id: 'Mesa 10', estado: 'disponible' },
    { id: 'Mesa 11', estado: 'disponible' },
    { id: 'Mesa 12', estado: 'ocupada' },
    { id: 'Mesa 13', estado: 'disponible' },
    { id: 'Mesa 14', estado: 'disponible' },
    { id: 'Mesa 15', estado: 'ocupada' },
    { id: 'Mesa 16', estado: 'disponible' },
    { id: 'Mesa 17', estado: 'disponible' },
    { id: 'Mesa 18', estado: 'ocupada' },
    { id: 'Mesa 19', estado: 'disponible' },
    { id: 'Mesa 20', estado: 'disponible' },

  ];

  constructor() {
    addIcons({ restaurantOutline, people });
  }
}
