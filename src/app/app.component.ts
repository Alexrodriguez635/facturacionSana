import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pagina1Component } from "./pagina1/pagina1.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Pagina1Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'facturacionSana';
}
