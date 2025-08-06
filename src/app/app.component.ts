import { Component } from '@angular/core';
import { AppHeaderComponent } from './app-header/app-header.component';
import { UserComponent } from './user/user.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppHeaderComponent,UserComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],  // fixed here
})
export class AppComponent {}
