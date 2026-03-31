import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { FooterComponent } from 'src/app/components/footer/footer.component'; 
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { bookOutline, peopleOutline, barChartOutline } from 'ionicons/icons'; // bookOutline es ideal para el Menú
import { 
  IonContent, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonCardContent, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonIcon 
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.page.html',
  styleUrls: ['./administracion.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonGrid, 
    IonRow, 
    IonCol, 
    IonCard, 
    IonCardContent, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonIcon,
    HeaderComponent, 
    FooterComponent
  ]

})
export class AdministracionPage implements OnInit {

  constructor(private router: Router) {
    // Registramos los iconos administrativos
    addIcons({ bookOutline, peopleOutline, barChartOutline });
  }

  navegar(ruta: string) {
    this.router.navigate([`/${ruta}`]);
  }

  ngOnInit() {
  }

}
