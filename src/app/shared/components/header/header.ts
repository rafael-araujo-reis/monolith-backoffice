import { Component } from '@angular/core';
import { AuthService } from 'app/services/auth/auth';
import { MaterialModule } from 'app/shared/material.module';

@Component({
  selector: 'app-header',
  imports: [MaterialModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  constructor(private authService: AuthService) { }

  logout() {
    this.authService.logout();
  }
}
