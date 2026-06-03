import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../modals/confirm-dialog/confirm-dialog';

@Component({
  selector: 'navbar',
  imports: [ConfirmDialog],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  public authService = inject(AuthService);
  public dialog = inject(MatDialog);

  logout() {
    this.authService.logout();
    window.location.reload();
  }
}
