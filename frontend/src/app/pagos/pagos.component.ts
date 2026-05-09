import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GrupoService } from '../grupo.service';
import { ParticipanteService, ParticipanteResponse } from '../participante.service';
import { PagoService, PagoResponse } from '../pago.service';

@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagos.component.html',
  styleUrls: ['./pagos.component.css'],
})
export class PagosComponent implements OnInit {
  pagos: PagoResponse[] = [];
  participantes: ParticipanteResponse[] = [];
  grupos: any[] = [];
  loading = false;
  saving = false;
  error = '';
  formError = '';
  searchTerm = '';
  formVisible = false;
  selectedPago: PagoResponse | null = null;
  participanteId = '';
  grupoId = '';
  monto = 0;
  fechaPago = '';

  constructor(
    private pagoService: PagoService,
    private participanteService: ParticipanteService,
    private grupoService: GrupoService
  ) {}

  ngOnInit() {
    this.loadPagos();
    this.loadParticipantes();
    this.loadGrupos();
  }

  loadPagos(search = '') {
    this.loading = true;
    this.error = '';
    this.pagoService.getAll(1, 10, search).subscribe({
      next: (response) => {
        this.pagos = response.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los pagos.';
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
        this.error = 'No se pudieron cargar los participantes.';
      },
    });
  }

  loadGrupos() {
    this.grupoService.getAll(1, 1000).subscribe({
      next: (response) => {
        this.grupos = response.data;
      },
      error: () => {
        this.error = 'No se pudieron cargar los grupos.';
      },
    });
  }

  onSearchChange() {
    this.loadPagos(this.searchTerm);
  }

  openCreateForm() {
    this.selectedPago = null;
    this.resetForm();
    this.formVisible = true;
  }

  openEdit(pago: PagoResponse) {
    this.selectedPago = pago;
    this.grupoId = pago.grupo?.id ?? pago.grupoId ?? '';
    this.participanteId = pago.participante?.id ?? pago.participanteId ?? '';
    this.monto = pago.monto;
    this.fechaPago = pago.fechaPago?.substring(0, 10) ?? '';
    this.formVisible = true;
    this.formError = '';
  }

  savePago() {
    this.saving = true;
    this.formError = '';

    const pagoData = {
      grupoId: this.grupoId,
      participanteId: this.participanteId,
      monto: this.monto,
      fechaPago: this.fechaPago,
    };

    const request = this.selectedPago
      ? this.pagoService.update(this.selectedPago.id, pagoData)
      : this.pagoService.create(pagoData);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.formVisible = false;
        this.resetForm();
        this.loadPagos(this.searchTerm);
      },
      error: () => {
        this.saving = false;
        this.formError = 'No se pudo guardar el pago.';
      },
    });
  }

  deletePago(id: string) {
    if (!confirm('¿Eliminar este pago?')) {
      return;
    }
    this.loading = true;
    this.pagoService.delete(id).subscribe({
      next: () => this.loadPagos(this.searchTerm),
      error: () => {
        this.loading = false;
        this.error = 'No se pudo eliminar el pago.';
      },
    });
  }

  cancelForm() {
    this.formVisible = false;
    this.resetForm();
  }

  resetForm() {
    this.selectedPago = null;
    this.participanteId = '';
    this.grupoId = '';
    this.monto = 0;
    this.fechaPago = '';
    this.formError = '';
  }
}
