import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { 
  IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardContent, IonCardTitle, IonIcon 
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { addIcons } from 'ionicons';
// Los imports están correctos
import { pizzaOutline, beerOutline, cafeOutline, sunnyOutline, fastFoodOutline, moonOutline } from 'ionicons/icons';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonContent, IonGrid, IonRow, IonCol, 
    IonCard, IonCardContent, IonCardTitle, IonIcon,
    HeaderComponent, FooterComponent
  ]
})
export class MenuPage implements OnInit {

  familias = [
    { nombre: 'Bebidas Frías', icono: 'beer-outline', ruta: 'bebidasfrias' },
    { nombre: 'Bebidas Calientes', icono: 'cafe-outline', ruta: 'bebidascalientes' },
    { nombre: 'Desayunos', icono: 'sunny-outline', ruta: 'desayunos' }, 
    { nombre: 'Almuerzos', icono: 'fast-food-outline', ruta: 'almuerzos' }, // <-- Agregamos la ruta
    { nombre: 'Happy Hour', icono: 'pizza-outline', ruta: 'happy' }, 
    { nombre: 'Cena', icono: 'moon-outline', ruta: 'cena' }
  ];

  constructor(private router: Router) {
    // El registro de iconos está perfecto
    addIcons({ 
      beerOutline, cafeOutline, sunnyOutline, 
      fastFoodOutline, pizzaOutline, moonOutline 
    });
  }

  ngOnInit() {}

  irAFamilia(ruta: string | undefined) {
    if (ruta) {
      this.router.navigate([`/${ruta}`]);
    } else {
      console.warn('Esta categoría no tiene una ruta definida');
    }
  }
}