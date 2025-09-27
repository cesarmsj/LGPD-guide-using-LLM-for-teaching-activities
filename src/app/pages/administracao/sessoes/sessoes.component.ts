import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessaoProfessor } from '@lgpd-para-professores/models/sessaoProfessor';
import { SessaoProfessorService } from '@lgpd-para-professores/services/sessao-professor.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-sessoes',
  templateUrl: './sessoes.component.html',
  styleUrl: './sessoes.component.css'
})
export class SessoesComponent implements OnInit {
  sessoes$: Observable<SessaoProfessor[]>;
  sessoesPrimeiroUso$: Observable<number>;
  sessoesVazias$: Observable<number>;
  sessoesSemInteracoes$: Observable<number>;
  sessoesSemTAM$: Observable<number>;
  dataComMaisSessoes$: Observable<string>;
  metricasPorSessao$: Observable<{media: number, desvioPadrao: number, maximo: number, minimo: number, maximoSessaoKey: string}>;

  constructor(
    private sessaoService: SessaoProfessorService,
    private router: Router
  ) {
    this.sessoes$ = this.sessaoService.listar();
    this.sessoesPrimeiroUso$ = this.sessaoService.contarSessoesPrimeiroUso();
    this.sessoesVazias$ = this.sessaoService.contarSessoesVazias();
    this.sessoesSemInteracoes$ = this.sessaoService.contarSessoesSemInteracoes();
    this.sessoesSemTAM$ = this.sessaoService.contarSessoesSemTamRespostas();
    this.dataComMaisSessoes$ = this.sessaoService.encontrarDataComMaisSessoes();
    this.metricasPorSessao$ = this.sessaoService.calcularMetricasDeInteracoesPorSessao();
  }

  ngOnInit(): void {
  }

  irParaListarInteracoes(sessaoKey: string) {
    this.router.navigate([`listar-interacoes`, sessaoKey]);
  }

  irParaTAMRespostas(sessaoKey: string, sessaoIndex: number) {
    this.router.navigate(['listar-tam-respostas'], {
      state: { sessaoKey, sessaoIndex },
    });
  }

  irParaSessoesPorData() {
    this.router.navigate(['sessoes-por-data']);
  }


}
