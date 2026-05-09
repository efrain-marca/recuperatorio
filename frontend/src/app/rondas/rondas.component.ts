import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParticipanteService, ParticipanteResponse } from '../participante.service';
import { RondaService, RondaResponse } from '../ronda.service';

@Component({
  selector: 'app-rondas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rondas.component.html',
  styleUrls: ['./rondas.component.css'],
})
export class RondasComponent implements OnInit {
  rondas: RondaResponse[] = [];
  participantes: ParticipanteResponse[] = [];
  loading = false;
  saving = false;
  error = '';
  formError = '';
  searchTerm = '';
  formVisible = false;
  selectedRonda: RondaResponse | null = null;
  ronda = '';
  fechaRonda = '';
  montoTotal = 0;
  participanteId = '';

  constructor(
    private rondaService: RondaService,
    private participanteService: ParticipanteService
  ) {}

  ngOnInit() {
    this.loadRondas();
    this.loadParticipantes();
  }

  loadRondas(search = '') {
    this.loading = true;
    this.error = '';
    this.rondaService.getAll(1, 10, search).subscribe({
      next: (response) => {
        this.rondas = response.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las rondas.';
        this.loading = false;
      },
    });
  }

  loadParticipantes() {
    this.participanteService.getAll(1, 1000).subscribe({
      next: (response) => {
        this.participantes = response.data;
      },
      error: () => {
        this.error = 'No se pudieron cargar los participantes para la ronda.';
      },
    });
  }

  onSearchChange() {
    this.loadRondas(this.searchTerm);
  }

  openCreateForm() {
    this.selectedRonda = null;
    this.resetForm();
    this.formVisible = true;
  }

  openEdit(ronda: RondaResponse) {
    this.selectedRonda = ronda;
    this.ronda = ronda.ronda;
    this.fechaRonda = ronda.fechaRonda?.substring(0, 10) ?? '';
    this.montoTotal = ronda.montoTotal;
    this.participanteId = ronda.participante?.id ?? '';
    this.formVisible = true;
    this.formError = '';
  }

  saveRonda() {
    this.saving = true;
    this.formError = '';

    const rondaData = {
      ronda: this.ronda,
      fechaRonda: this.fechaRonda,
      montoTotal: this.montoTotal,
      participanteId: this.participanteId,
    };

    const request = this.selectedRonda
      ? this.rondaService.update(this.selectedRonda.id, rondaData)
      : this.rondaService.create(rondaData);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.formVisible = false;
        this.resetForm();
        this.loadRondas(this.searchTerm);
      },
      error: () => {
        this.saving = false;
        this.formError = 'No se pudo guardar la ronda.';
      },
    });
  }

  deleteRonda(id: string) {
    if (!confirm('¿Eliminar esta ronda?')) {
      return;
    }
    this.loading = true;
    this.rondaService.delete(id).subscribe({
      next: () => this.loadRondas(this.searchTerm),
      error: () => {
        this.loading = false;
        this.error = 'No se pudo eliminar la ronda.';
      },
    });
  }

  cancelForm() {
    this.formVisible = false;
    this.resetForm();
  }

  resetForm() {
    this.selectedRonda = null;
    this.ronda = '';
    this.fechaRonda = '';
    this.montoTotal = 0;
    this.participanteId = '';
    this.formError = '';
  }
}
