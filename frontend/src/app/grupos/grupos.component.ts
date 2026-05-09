import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GrupoService, GrupoResponse } from '../grupo.service';
import { ParticipanteService, ParticipanteResponse } from '../participante.service';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupos.component.html',
  styleUrls: ['./grupos.component.css'],
})
export class GruposComponent implements OnInit {
  grupos: GrupoResponse[] = [];
  participantes: ParticipanteResponse[] = [];
  loading = false;
  error = '';
  searchTerm = '';
  showForm = false;
  showAddParticipantModal = false;
  selectedGrupoForParticipant: GrupoResponse | null = null;
  selectedParticipantId = '';
  editingGrupo: GrupoResponse | null = null;

  nombre = '';
  cantidadParticipantes = 0;
  montoAporte = 0;
  fechaInicio = '';
  fechaFin = '';

  constructor(private grupoService: GrupoService, private participanteService: ParticipanteService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadGrupos();
    this.loadParticipantes();
  }

  loadGrupos(search = '') {
    this.loading = true;
    this.error = '';
    this.grupoService.getAll(1, 10, search).subscribe({
      next: (response) => {
        this.grupos = response?.data || [];
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'No se pudieron cargar los grupos.';
        this.grupos = [];
        this.loading = false;
        this.cdr.markForCheck();
        console.error('Error loading grupos:', err);
      },
    });
  }

  loadParticipantes() {
    this.participanteService.getAll(1, 1000).subscribe({
      next: (response) => {
        this.participantes = response?.data || [];
      },
      error: () => {
        console.error('Error loading participantes');
      },
    });
  }

  onSearchChange() {
    this.loadGrupos(this.searchTerm);
  }

  openAddParticipantModal(grupo: GrupoResponse) {
    this.selectedGrupoForParticipant = grupo;
    this.selectedParticipantId = '';
    this.showAddParticipantModal = true;
  }

  addParticipantToGrupo() {
    if (!this.selectedGrupoForParticipant || !this.selectedParticipantId) {
      return;
    }
    this.grupoService.addParticipant(this.selectedGrupoForParticipant.id, this.selectedParticipantId).subscribe({
      next: () => {
        this.showAddParticipantModal = false;
        this.loadGrupos();
        this.selectedGrupoForParticipant = null;
        this.selectedParticipantId = '';
      },
      error: () => {
        this.error = 'Error al agregar participante al grupo.';
      },
    });
  }

  closeAddParticipantModal() {
    this.showAddParticipantModal = false;
    this.selectedGrupoForParticipant = null;
    this.selectedParticipantId = '';
  }

  addGrupo() {
    this.showForm = true;
    this.editingGrupo = null;
    this.resetForm();
  }

  editGrupo(grupo: GrupoResponse) {
    this.showForm = true;
    this.editingGrupo = grupo;
    this.nombre = grupo.nombre;
    this.cantidadParticipantes = grupo.cantidadParticipantes;
    this.montoAporte = grupo.montoAporte;
    this.fechaInicio = grupo.fechaInicio;
    this.fechaFin = grupo.fechaFin;
  }

  saveGrupo() {
    const grupoData = {
      nombre: this.nombre,
      cantidadParticipantes: this.cantidadParticipantes,
      montoAporte: this.montoAporte,
      fechaInicio: this.fechaInicio,
      fechaFin: this.fechaFin,
    };

    if (this.editingGrupo) {
      this.grupoService.update(this.editingGrupo.id, grupoData).subscribe({
        next: () => {
          this.loadGrupos();
          this.cancelForm();
        },
        error: (err) => {
          this.error = 'Error al actualizar el grupo.';
          console.error('Error updating grupo:', err);
        },
      });
    } else {
      this.grupoService.create(grupoData).subscribe({
        next: () => {
          this.loadGrupos();
          this.cancelForm();
        },
        error: (err) => {
          this.error = 'Error al crear el grupo.';
          console.error('Error creating grupo:', err);
        },
      });
    }
  }

  deleteGrupo(id: string) {
    if (confirm('¿Estás seguro de eliminar este grupo?')) {
      this.grupoService.delete(id).subscribe({
        next: () => {
          this.loadGrupos();
        },
        error: () => {
          this.error = 'Error al eliminar el grupo.';
        },
      });
    }
  }

  cancelForm() {
    this.showForm = false;
    this.resetForm();
  }

  private resetForm() {
    this.nombre = '';
    this.cantidadParticipantes = 0;
    this.montoAporte = 0;
    this.fechaInicio = '';
    this.fechaFin = '';
  }
}