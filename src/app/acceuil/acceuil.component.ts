import { Component } from '@angular/core';


import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-acceuil',
  standalone: true,
  templateUrl: './acceuil.component.html',
  styleUrl: './acceuil.component.scss',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatTabsModule
  ]
})
export class AcceuilComponent {

}

