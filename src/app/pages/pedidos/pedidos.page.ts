import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonItem, IonLabel, IonSelect, IonSelectOption, IonInput, IonList, 
  IonListHeader, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { addIcons } from 'ionicons';
import { pizzaOutline, beerOutline, cafeOutline, sunnyOutline, fastFoodOutline, moonOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, HeaderComponent, FooterComponent,
    IonContent, IonItem, IonLabel, IonSelect, IonSelectOption, 
    IonInput, IonList, IonListHeader, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardContent
  ]
})
export class PedidosPage implements OnInit {
  
  // Datos iniciales
  garzones = ['Brian Brown', 'Juan Perez', 'Maria Garcia'];
  numClientes: number = 1;
  garzonSeleccionado: string = '';

  familias = [
    { nombre: 'Bebidas Frías', icono: 'beer-outline' },
    { nombre: 'Bebidas Calientes', icono: 'cafe-outline' },
    { nombre: 'Desayuno', icono: 'sunny-outline' },
    { nombre: 'Almuerzo', icono: 'fast-food-outline' },
    { nombre: 'Happy Hour', icono: 'pizza-outline' },
    { nombre: 'Cena', icono: 'moon-outline' }
  ];

  constructor() {
    addIcons({ pizzaOutline, beerOutline, cafeOutline, sunnyOutline, fastFoodOutline, moonOutline });
  }

  ngOnInit() {}

  seleccionarFamilia(familia: string) {
    console.log('Seleccionaste:', familia);
    // Aquí luego abriremos el listado de productos de esa familia
  
  }

    validarClientes() {
    // Si el valor es nulo, menor o igual a 0, lo reseteamos a 1
    if (this.numClientes === null || this.numClientes <= 0) {
      this.numClientes = 1;
    }
  }
}
