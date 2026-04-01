import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { DatabaseService } from '../../services/database'; // Asegura la ruta
import { Router } from '@angular/router'; 
import { addIcons } from 'ionicons';
import { restaurantOutline, people } from 'ionicons/icons';

@Component({
  selector: 'app-mesas',
  templateUrl: './mesas.page.html',
  styleUrls: ['./mesas.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon, HeaderComponent, FooterComponent]
})
export class MesasPage implements OnInit {
  
  listaMesas: any[] = [];

  constructor(private db: DatabaseService, private router: Router) {
    addIcons({ restaurantOutline, people });
  }

  ngOnInit() {
    // 1. Creamos primero el salón con 20 mesas por defecto (todas disponibles)
    this.inicializarSalón();

    // 2. Escuchamos Firebase para actualizar solo las que estén ocupadas
    this.db.obtenerProductos('mesas').subscribe((mesasFirebase: any[]) => {
      if (mesasFirebase && mesasFirebase.length > 0) {
        mesasFirebase.forEach(mesaFB => {
          // Buscamos la mesa correspondiente en nuestra lista local por ID (ej: "Mesa 1")
          const index = this.listaMesas.findIndex(m => m.id === mesaFB.id);
          if (index !== -1) {
            // Si la mesa está en Firebase, actualizamos sus datos (estado, pedido, etc.)
            this.listaMesas[index] = mesaFB;
          }
        });
      }
    });
  }

  inicializarSalón() {
    this.listaMesas = [];
    for (let i = 1; i <= 20; i++) {
      this.listaMesas.push({
        id: `Mesa ${i}`,
        estado: 'disponible',
        pedido: [],
        total: 0
      });
    }
  }

  generarMesasBase() {
    // Esto es solo para la primera vez que abras la app
    for (let i = 1; i <= 20; i++) {
      this.listaMesas.push({ id: `Mesa ${i}`, estado: 'disponible' });
    }
  }

  irAPedidos(mesa: any) {
    // Navegamos a la página de pedidos pasando el ID de la mesa
    // Ejemplo: /pedidos/Mesa 1
    this.router.navigate(['/pedidos', mesa.id]);
  }
}