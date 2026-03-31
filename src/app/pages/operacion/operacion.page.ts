import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { 
  IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardContent, IonCardTitle, 
  IonCardSubtitle, IonIcon 
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { addIcons } from 'ionicons';
import { gridOutline, restaurantOutline } from 'ionicons/icons';

@Component({
  selector: 'app-operacion',
  templateUrl: './operacion.page.html',
  styleUrls: ['./operacion.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonGrid, IonRow, IonCol, 
    IonCard, IonCardContent, IonCardTitle, 
    IonCardSubtitle, IonIcon,
    HeaderComponent, FooterComponent
  ]
})
export class OperacionPage {

  constructor(private router: Router) {
    // Registramos los iconos que usaremos
    addIcons({ gridOutline, restaurantOutline });
  }

  navegar(ruta: string) {
    this.router.navigate([`/${ruta}`]);
  }
}
