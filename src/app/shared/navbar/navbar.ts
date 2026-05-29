import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  token: any;

  constructor(
    private authService: AuthService
  ) {
    this.token = authService.getToken();
  }

  OnInit() {
    this.authService.getCurrentUser()
      .subscribe(user => {

        console.log(user);
      });
  }

  authenticated: boolean = false;
}
