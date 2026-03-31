import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonGrid, IonRow, IonCol, IonCard, IonCardContent, 
  IonIcon, IonCardTitle, IonCardSubtitle 
} from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import { addIcons } from 'ionicons';
import { settingsOutline, restaurantOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonGrid, IonRow, IonCol, IonCard, IonCardContent, 
    IonIcon, IonCardTitle, IonCardSubtitle, HeaderComponent, FooterComponent  
  ],
})
export class HomePage {
  constructor(private router: Router) {
    addIcons({ settingsOutline, restaurantOutline });
  }

  navegar(ruta: string) {
    this.router.navigate([`/${ruta}`]);
  }
}
