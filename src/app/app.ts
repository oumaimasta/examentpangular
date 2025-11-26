import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 👉 IMPORTS ANGULAR MATERIAL
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule
  ]
})
export class App {
  protected readonly title = signal('oumaimaDSI22');
}
