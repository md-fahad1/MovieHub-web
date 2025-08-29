import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/header/header/header.component";
import { FooterComponent } from "./components/footer/footer/footer.component";
import { LayoutComponent } from "./components/layout/layout/layout.component";
import { HomeComponent } from './pages/public/home/home.component';

@Component({
  selector: 'app-root',
  imports: [LayoutComponent, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'MovieHub-web';
}
