import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonList, IonItem, IonLabel, IonIcon, 
  IonButton, IonButtons, IonFab, IonFabButton, IonBadge, 
  IonModal, IonHeader, IonToolbar, IonTitle, IonInput,
  IonToggle, AlertController 
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { DatabaseService } from '../../services/database';
import { addIcons } from 'ionicons';
import { addOutline, pencilOutline, trashOutline, cafeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cena',
  templateUrl: './cena.page.html',
  styleUrls: ['./cena.page.scss'],
  standalone: true,
  imports: [
      CommonModule, FormsModule, IonContent, IonList, IonItem, IonLabel, 
      IonIcon, IonButton, IonButtons, IonFab, IonFabButton, IonBadge,
      IonModal, IonHeader, IonToolbar, IonTitle, IonInput, IonToggle,
      HeaderComponent, FooterComponent
    ]
})
export class CenaPage implements OnInit {

   productos: any[] = [];
      isModalOpen = false;
      editando = false;
      productoIdActual: string | null = null;
      nuevoProducto = { nombre: '', precio: 0, disponible: true };
    
      constructor(
        private alertCtrl: AlertController,
        private db: DatabaseService
      ) {
        addIcons({ addOutline, pencilOutline, trashOutline, cafeOutline });
      }
    
      ngOnInit() {
        // Escuchamos la rama de bebidas calientes
        this.db.obtenerProductos('cena').subscribe((res: any[]) => {
          this.productos = res;
        });
      }
    
      abrirModal() {
        this.editando = false;
        this.nuevoProducto = { nombre: '', precio: 0, disponible: true };
        this.isModalOpen = true;
      }
    
      cerrarModal() { this.isModalOpen = false; }
    
      async guardarProducto() {
        if (this.nuevoProducto.nombre && this.nuevoProducto.precio > 0) {
          if (this.editando && this.productoIdActual) {
            await this.db.actualizarProducto('cena', this.productoIdActual, this.nuevoProducto);
          } else {
            await this.db.agregarProducto('cena', this.nuevoProducto);
          }
          this.cerrarModal();
        }
      }
    
      async actualizarPrecioRapido(prod: any) {
        prod.editandoPrecio = false;
        if (prod.precio > 0) {
          await this.db.actualizarProducto('cena', prod.id, { precio: prod.precio });
        }
      }
    
      editar(prod: any) {
        this.editando = true;
        this.productoIdActual = prod.id;
        this.nuevoProducto = { nombre: prod.nombre, precio: prod.precio, disponible: prod.disponible };
        this.isModalOpen = true;
      }
    
      async eliminar(prod: any) {
        const alert = await this.alertCtrl.create({
          header: 'Confirmar',
          message: `¿Eliminar ${prod.nombre}?`,
          buttons: [
            { text: 'Cancelar', role: 'cancel' },
            { text: 'Eliminar', handler: () => this.db.eliminarProducto('bebidascalientes', prod.id) }
          ]
        });
        await alert.present();
      }

}
