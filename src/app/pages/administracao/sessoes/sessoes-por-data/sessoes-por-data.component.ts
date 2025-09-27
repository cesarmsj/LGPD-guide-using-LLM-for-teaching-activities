import { Component, OnInit } from '@angular/core';
import { SessaoProfessorService } from '@lgpd-para-professores/services/sessao-professor.service';
import { catchError, Observable, of, tap } from 'rxjs';
declare var google: any;

@Component({
  selector: 'app-sessoes-por-data',
  templateUrl: './sessoes-por-data.component.html',
  styleUrls: ['./sessoes-por-data.component.css']
})
export class SessoesPorDataComponent implements OnInit {
  sessoesPorData$!: Observable<{ data: string; numeroSessoes: number }[]>;
  carregando: boolean = true;
  erro: string | null = null;

  constructor(private sessaoProfessorService: SessaoProfessorService) {

  }

  ngOnInit(): void {
    this.sessaoProfessorService.listarSessoesAgrupadasPorData()
    .pipe(
      tap((data) => {
        this.sessoesPorData$ = of(data);
        this.carregando = false;
        this.carregarGrafico(data);
      }),
      catchError((error) => {

        console.log(error)
        this.erro = 'Erro ao carregar as sessões.';
        this.carregando = false;
        return of([]);
      })
    )
    .subscribe(() => {

    });
  }

  carregarGrafico(dados: { data: string; numeroSessoes: number }[]): void {
    if (dados.length === 0) {
      return;
    }

    const chartData: [any, any][] = [['Data', 'Sessões']];

    dados.forEach((sessao) => {
      const dataParts = sessao.data.split('/');
      const date = new Date(+dataParts[2], +dataParts[1] - 1, +dataParts[0]);
      chartData.push([date, sessao.numeroSessoes]);
    });

    google.charts.load('current', {
      packages: ['corechart', 'bar'],
    });

    google.charts.setOnLoadCallback(() => {
      const data = google.visualization.arrayToDataTable(chartData);
      const options = {
        title: 'Sessões por Data',
        hAxis: { title: 'Data' },
        vAxis: { title: 'Número de Sessões' },
        chartArea: { width: '80%', height: '70%' },
      };

      const chart = new google.visualization.LineChart(document.getElementById('chart_div')!);
      chart.draw(data, options);
    });
  }
}
