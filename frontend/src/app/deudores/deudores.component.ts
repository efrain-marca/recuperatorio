import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DeudorService, DeudorResponse } from '../deudor.service';

@Component({
  selector: 'app-deudores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deudores.component.html',
  styleUrls: ['./deudores.component.css'],
})
export class DeudoresComponent implements OnInit {
  deudores: DeudorResponse[] = [];
  loading = false;
  error = '';
  searchTerm = '';

  constructor(private deudorService: DeudorService, private router: Router) {}

  ngOnInit() {
    this.loadDeudores();
  }

  loadDeudores(search = '') {
    this.loading = true;
    this.error = '';
    this.deudorService.getAll(1, 10, search).subscribe({
      next: (response) => {
        this.deudores = response.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los deudores.';
        this.loading = false;
      },
    });
  }

  onSearchChange() {
    this.loadDeudores(this.searchTerm);
  }
}