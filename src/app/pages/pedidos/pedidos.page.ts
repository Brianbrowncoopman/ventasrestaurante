import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router'; // <--- Importamos para capturar el ID y navegar
import { 
  IonContent, IonItem, IonLabel, IonSelect, IonSelectOption, 
  IonInput, IonList, IonListHeader, IonIcon, IonGrid, IonRow, 
  IonCol, IonCard, IonCardContent, IonBadge, IonButton
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { DatabaseService } from '../../services/database'; 
import { addIcons } from 'ionicons';
import { 
  pizzaOutline, beerOutline, cafeOutline, 
  sunnyOutline, fastFoodOutline, moonOutline, addCircleOutline, trashOutline, sendOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, HeaderComponent, FooterComponent,
    IonContent, IonItem, IonLabel, IonSelect, IonSelectOption, 
    IonInput, IonList, IonListHeader, IonIcon, IonGrid, IonRow, 
    IonCol, IonCard, IonCardContent, IonBadge, IonButton
  ]
})
export class PedidosPage implements OnInit {
  
  idMesa: string = ''; // Guardará "Mesa 1", "Mesa 2", etc.
  garzones = ['Brian Brown', 'Juan Perez', 'Maria Garcia'];
  numClientes: number = 1;
  garzonSeleccionado: string = '';

  productosAMostrar: any[] = [];
  familiaSeleccionada: string = '';
  comandaActual: any[] = [];
  totalComanda: number = 0;

  familias = [
    { nombre: 'Bebidas Frías', icono: 'beer-outline', id: 'bebidasfrias' },
    { nombre: 'Bebidas Calientes', icono: 'cafe-outline', id: 'bebidascalientes' },
    { nombre: 'Desayuno', icono: 'sunny-outline', id: 'desayunos' },
    { nombre: 'Almuerzo', icono: 'fast-food-outline', id: 'almuerzos' },
    { nombre: 'Happy Hour', icono: 'pizza-outline', id: 'happyhour' },
    { nombre: 'Cena', icono: 'moon-outline', id: 'cena' }
  ];

  constructor(
    private db: DatabaseService,
    private route: ActivatedRoute, // Para leer el ID de la URL
    private router: Router         // Para volver a la sala
  ) {
    addIcons({ 
      pizzaOutline, beerOutline, cafeOutline, 
      sunnyOutline, fastFoodOutline, moonOutline, addCircleOutline, trashOutline, sendOutline 
    });
  }

  ngOnInit() {
    // 1. Obtenemos el ID de la mesa desde la URL
    this.idMesa = this.route.snapshot.paramMap.get('id') || '';

    // 2. Si hay una mesa seleccionada, buscamos si ya tiene un pedido activo
    if (this.idMesa) {
      this.db.obtenerProductos('mesas').subscribe(mesas => {
        const mesaData = mesas.find(m => m.id === this.idMesa);
        if (mesaData && mesaData.estado === 'ocupada') {
          // Si está ocupada, cargamos sus datos actuales
          this.comandaActual = mesaData.pedido || [];
          this.garzonSeleccionado = mesaData.garzon || '';
          this.numClientes = mesaData.numClientes || 1;
          this.calcularTotal();
        }
      });
    }
  }

  seleccionarFamilia(idFamilia: string) {
    this.familiaSeleccionada = idFamilia;
    this.db.obtenerProductosDisponibles(idFamilia).subscribe((res: any[]) => {
      this.productosAMostrar = res;
    });
  }

  validarClientes() {
    if (this.numClientes === null || this.numClientes <= 0) {
      this.numClientes = 1;
    }
  }

  agregarAComanda(producto: any) {
    this.comandaActual.push({...producto}); // Usamos spread para evitar problemas de referencia
    this.calcularTotal();
  }

  quitarDeComanda(index: number) {
    this.comandaActual.splice(index, 1);
    this.calcularTotal();
  }

  calcularTotal() {
    this.totalComanda = this.comandaActual.reduce((acc, p) => acc + p.precio, 0);
  }

  async enviarPedido() {
    if (!this.garzonSeleccionado) {
      alert('Por favor, selecciona un garzón');
      return;
    }

    const pedidoParaGuardar = {
      id: this.idMesa,
      estado: 'ocupada',
      garzon: this.garzonSeleccionado,
      numClientes: this.numClientes,
      pedido: this.comandaActual,
      total: this.totalComanda,
      fecha: new Date().toISOString()
    };

    try {
      // Guardamos en el nodo 'mesas' usando el ID de la mesa como llave
      await this.db.actualizarProducto('mesas', this.idMesa, pedidoParaGuardar);
      alert(`Pedido de la ${this.idMesa} enviado correctamente`);
      this.router.navigate(['/mesas']); // Volvemos al salón
    } catch (error) {
      console.error("Error al guardar pedido:", error);
      alert('Hubo un error al conectar con Firebase');
    }
  }
}