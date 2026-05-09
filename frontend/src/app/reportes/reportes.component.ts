import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { GrupoService } from '../grupo.service';
import { ParticipanteService } from '../participante.service';
import { PagoService } from '../pago.service';
import { RondaService } from '../ronda.service';
import { DeudorService } from '../deudor.service';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css'],
})
export class ReportesComponent implements OnInit {
  summary = {
    grupos: 0,
    participantes: 0,
    pagos: 0,
    rondas: 0,
    deudores: 0,
    totalRecaudado: 0,
  };
  loading = false;
  error = '';

  constructor(
    private grupoService: GrupoService,
    private participanteService: ParticipanteService,
    private pagoService: PagoService,
    private rondaService: RondaService,
    private deudorService: DeudorService
  ) {}

  ngOnInit() {
    this.loadSummary();
  }

  loadSummary() {
    this.loading = true;
    this.error = '';

    forkJoin({
      participantes: this.participanteService.getAll(1, 1000),
      grupos: this.grupoService.getAll(1, 1000),
      pagos: this.pagoService.getAll(1, 1000),
      rondas: this.rondaService.getAll(1, 1000),
      deudores: this.deudorService.getAll(1, 1000),
    }).subscribe({
      next: (results) => {
        this.summary.participantes = results.participantes.total;
        this.summary.grupos = results.grupos.total;
        this.summary.pagos = results.pagos.total;
        this.summary.rondas = results.rondas.total;
        this.summary.deudores = results.deudores.total;
        this.summary.totalRecaudado = results.pagos.data.reduce((sum: number, pago: any) => sum + pago.monto, 0);
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar los reportes.';
        this.loading = false;
      },
    });
  }
}
