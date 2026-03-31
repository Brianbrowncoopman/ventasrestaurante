import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../../services/database';
import { 
  IonContent, IonList, IonItem, IonLabel, IonIcon, 
  IonButton, IonButtons, IonFab, IonFabButton, IonBadge, 
  IonModal, IonHeader, IonToolbar, IonTitle, IonInput,
  IonToggle, AlertController 
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { addIcons } from 'ionicons';
import { addOutline, pencilOutline, trashOutline, beerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bebidas-frias',
  templateUrl: './bebidasfrias.page.html',
  styleUrls: ['./bebidasfrias.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonIcon, 
    IonButton, 
    IonButtons, 
    IonFab, 
    IonFabButton, 
    IonBadge,
    IonModal, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonInput,
    IonToggle,
    HeaderComponent, 
    FooterComponent
  ]
})
export class BebidasFriasPage implements OnInit {

  // Lista de productos inicial (Luego vendrá de Firebase)
  productos: any[] = [];

  // Control del Modal y Estado
  isModalOpen = false;
  editando = false;
  productoIdActual: string | null = null;

  // Objeto para el formulario (Ahora con 'disponible' incluido)
  nuevoProducto = { 
    nombre: '', 
    precio: 0,
    disponible: true 
  };

  constructor(
    private alertCtrl: AlertController,
    private db: DatabaseService // Inyectamos el servicio
  ) {
    addIcons({ addOutline, pencilOutline, trashOutline, beerOutline });
  }

  ngOnInit() {
    // Escuchar cambios en Firebase automáticamente
    this.db.obtenerProductos('bebidasfrias').subscribe(res => {
      this.productos = res;
    });
  }

  // Abrir modal para NUEVO producto
  abrirModal() { 
    this.editando = false;
    this.productoIdActual = null;
    this.nuevoProducto = { nombre: '', precio: 0, disponible: true };
    this.isModalOpen = true; 
  }

  cerrarModal() { 
    this.isModalOpen = false; 
  }

  // Lógica para Guardar o Actualizar
  async guardarProducto() {
    if (this.nuevoProducto.nombre && this.nuevoProducto.precio > 0) {
      if (this.editando && this.productoIdActual) {
        // ACTUALIZAR EN FIREBASE
        await this.db.actualizarProducto('bebidasfrias', this.productoIdActual, this.nuevoProducto);
      } else {
        // GUARDAR NUEVO EN FIREBASE
        await this.db.agregarProducto('bebidasfrias', this.nuevoProducto);
      }
      this.cerrarModal();
    }
  }

  // Cargar datos en el modal para EDITAR
  editar(prod: any) {
    this.editando = true;
    this.productoIdActual = prod.id;
    this.nuevoProducto = { 
      nombre: prod.nombre, 
      precio: prod.precio,
      disponible: prod.disponible 
    };
    this.isModalOpen = true;
  }

  // Eliminar con confirmación
  async eliminar(prod: any) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Eliminación',
      message: `¿Estás seguro de eliminar "${prod.nombre}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.productos = this.productos.filter(p => p.id !== prod.id);
          }
        }
      ]
    });
    await alert.present();
  }
}