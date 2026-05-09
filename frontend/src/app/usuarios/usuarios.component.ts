import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css'],
})
export class UsuariosComponent {
  userName = '';
  userId = '';
  userEmail = '';

  constructor(private router: Router) {
    if (typeof window !== 'undefined') {
      this.userName = localStorage.getItem('user_name') ?? '';
      this.userId = localStorage.getItem('user_id') ?? '';
      this.userEmail = localStorage.getItem('user_email') ?? '';
    }
  }

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user_name');
      localStorage.removeItem('user_id');
      localStorage.removeItem('user_email');
    }
    this.router.navigate(['/login']);
  }
}
