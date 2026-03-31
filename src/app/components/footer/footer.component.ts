import { Component } from '@angular/core';
import { IonFooter, IonToolbar, IonNote } from '@ionic/angular/standalone';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  standalone: true,
  imports: [IonFooter, IonToolbar, IonNote]
})
export class FooterComponent {}
