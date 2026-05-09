import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParticipanteService, ParticipanteResponse } from '../participante.service';

@Component({
  selector: 'app-participantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './participantes.component.html',
  styleUrls: ['./participantes.component.css'],
})
export class ParticipantesComponent implements OnInit {
  participantes: ParticipanteResponse[] = [];
  loading = false;
  saving = false;
  error = '';
  formError = '';
  searchTerm = '';
  formVisible = false;
  selectedParticipante: ParticipanteResponse | null = null;
  nombre = '';
  apellido = '';
  email = '';
  estado = true;

  constructor(private participanteService: ParticipanteService) {}

  ngOnInit() {
    this.loadParticipantes();
  }

  loadParticipantes(search = '') {
    this.loading = true;
    this.error = '';
    this.participanteService.getAll(1, 10, search).subscribe({
      next: (response) => {
        this.participantes = response.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los participantes.';
        this.loading = false;
      },
    });
  }

  onSearchChange() {
    this.loadParticipantes(this.searchTerm);
  }

  openCreateForm() {
    this.selectedParticipante = null;
    this.resetForm();
    this.formVisible = true;
  }

  openEdit(participante: ParticipanteResponse) {
    this.selectedParticipante = participante;
    this.nombre = participante.nombre;
    this.apellido = participante.apellido;
    this.email = participante.email ?? '';
    this.estado = participante.estado === 'true' || participante.estado === true;
    this.formVisible = true;
    this.formError = '';
  }

  saveParticipante() {
    this.saving = true;
    this.formError = '';

    const participanteData = {
      nombre: this.nombre,
      apellido: this.apellido,
      email: this.email,
      estado: this.estado,
    };

    const request = this.selectedParticipante
      ? this.participanteService.update(this.selectedParticipante.id, participanteData)
      : this.participanteService.create(participanteData);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.formVisible = false;
        this.resetForm();
        this.loadParticipantes(this.searchTerm);
      },
      error: () => {
        this.saving = false;
        this.formError = 'No se pudo guardar el participante.';
      },
    });
  }

  deleteParticipante(id: string) {
    if (!confirm('¿Eliminar este participante?')) {
      return;
    }
    this.loading = true;
    this.participanteService.delete(id).subscribe({
      next: () => this.loadParticipantes(this.searchTerm),
      error: () => {
        this.loading = false;
        this.error = 'No se pudo eliminar el participante.';
      },
    });
  }

  cancelForm() {
    this.formVisible = false;
    this.resetForm();
  }

  resetForm() {
    this.selectedParticipante = null;
    this.nombre = '';
    this.apellido = '';
    this.email = '';
    this.estado = true;
    this.formError = '';
  }
}
