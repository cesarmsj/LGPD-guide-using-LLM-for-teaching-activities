import { GuiaQuestaoService } from 'src/app/services/guia-questao.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InteracaoService } from '@lgpd-para-professores/services/interacao.service';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { AvaliacaoService } from '@lgpd-para-professores/services/avaliacao.service';
import { Interacao } from '@lgpd-para-professores/models/interacao';

interface GrupoInteracoes {
  titulo: string;
  questao: string;
  questaoResumida: string;
  interacoes: Interacao[];
  avaliacoes: Record<string, number>;
}

@Component({
  selector: 'app-listar-interacoes',
  templateUrl: './listar-interacoes.component.html',
  styleUrls: ['./listar-interacoes.component.css'],
})
export class ListarInteracoesComponent implements OnInit {
  interacoesAgrupadas$: Observable<GrupoInteracoes[]> = new Observable();
  sessaoKey!: string;

  constructor(
    private interacaoService: InteracaoService,
    private guiaQuestaoService: GuiaQuestaoService,
    private avaliacaoService: AvaliacaoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.paramMap.subscribe(params => {
      this.sessaoKey = params.get('sessaoKey')!;
      if (this.sessaoKey) {
        this.interacoesAgrupadas$ = this.interacaoService.listarPorSessao(this.sessaoKey).pipe(
          switchMap((interacoes) => {
            const interacoesComGuias$ = interacoes.map((interacao) => {
              return this.guiaQuestaoService.obter(interacao.questaoKey).pipe(
                map((guiaQuestao) => ({
                  ...interacao,
                  guiaQuestao,
                }))
              );
            });

            return forkJoin(interacoesComGuias$);
          }),
          switchMap((interacoesComGuias) => {
            return this.avaliacaoService.listarPorSessao(this.sessaoKey).pipe(
              map((avaliacoes) => {
                const avaliacoesPorQuestao: Record<string, Record<string, number>> = avaliacoes.reduce((map, avaliacao) => {
                  const { questaoKey, criterio, estrelas } = avaliacao;
                  if (!map[questaoKey]) {
                    map[questaoKey] = {};
                  }
                  if (!map[questaoKey][criterio]) {
                    map[questaoKey][criterio] = [];
                  }
                  map[questaoKey][criterio].push(estrelas);
                  return map;
                }, {});

                return interacoesComGuias.map((interacao) => ({
                  ...interacao,
                  avaliacoes: avaliacoesPorQuestao[interacao.questaoKey] || {},
                }));
              })
            );
          }),
          map((interacoesComAvaliacoes) => {
            return interacoesComAvaliacoes.reduce((agrupado, interacao) => {
              const questaoKey = interacao.questaoKey;
              if (!agrupado[questaoKey]) {
                agrupado[questaoKey] = {
                  questao: interacao.guiaQuestao.questao,
                  questaoResumida: interacao.guiaQuestao.questaoResumida,
                  interacoes: [],
                  avaliacoes: interacao.avaliacoes,
                };
              }
              agrupado[questaoKey].interacoes.push(interacao);
              return agrupado;
            }, {});
          }),
          map((agrupado) => Object.values(agrupado))
        );
      }
    });
  }

  ngOnInit(): void {}

  irParaTAMRespostas(sessaoKey: string) {
    this.router.navigate(['listar-tam-respostas'], {
      state: { sessaoKey},
    });
  }
}
