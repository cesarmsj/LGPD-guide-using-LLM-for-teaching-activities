import { ActivatedRoute, Router } from '@angular/router';
import { TAMRespostaService } from './../../../services/tam-resposta.service';
import { Component, OnInit } from '@angular/core';
import { TAMQuestao } from '@lgpd-para-professores/models/tamQuestao';
import { TAMQuestaoService } from '@lgpd-para-professores/services/tam-questao.service';
import { Observable, firstValueFrom, from, switchMap } from 'rxjs';
import { SessaoProfessorService } from '@lgpd-para-professores/services/sessao-professor.service';

@Component({
  selector: 'app-responder-tam-questao',
  templateUrl: './responder-tam-questao.component.html',
  styleUrls: ['./responder-tam-questao.component.css'],
})
export class ResponderTamQuestaoComponent implements OnInit {
  readonly options: { valor: number; resposta: string }[] = [
    { valor: 1, resposta: 'Strongly disagree' },
    { valor: 2, resposta: 'Disagree' },
    { valor: 3, resposta: 'Neither agree nor disagree' },
    { valor: 4, resposta: 'Agree' },
    { valor: 5, resposta: 'Strongly agree' },
    { valor: 0, resposta: 'Prefer not to answer' }
  ];

  index: number = 0;

  opcaoSelecionada: number | null = null;
  questoes$!: Observable<any>;
  questaoTAM!: TAMQuestao | null;
  sessaoKey: string | null = null;
  mostrarAgradecimento: boolean = false;
  progresso: number = 0;
  numeroDeQuestoes: number = 0;

  constructor(
    private tamQuestaoService: TAMQuestaoService,
    private tamRespostaService: TAMRespostaService,
    private sessaoService: SessaoProfessorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sessaoService.getSessaoKey().subscribe((key) => {
      this.sessaoKey = key;
      // Se não tiver a key da sessao, volta para home
      if (!this.sessaoKey) {
        this.router.navigate(['/']);
      }
    });
    this.questoes$ = this.tamQuestaoService.listar();
    this.questoes$.subscribe((obj) => {
      this.numeroDeQuestoes = Object.keys(obj).length;
      this.atualizarProgresso();
    });
    this.acessarQuestaoDoTAMPorindex(this.index);
  }

  irParaProximaQuestao(opcaoSelecionada: number): void {
    if (this.sessaoKey) {
      const questaoKey = this.questaoTAM?.key
        ? this.questaoTAM.key
        : 'Não informada';

      this.tamRespostaService
        .verificarSeRespondeu(this.sessaoKey, questaoKey)
        .pipe(
          switchMap((tamRespostaKey) => {
            if (tamRespostaKey) {
              // Se a chave de resposta existir, atualize a resposta
              return this.tamRespostaService.atualizar(
                tamRespostaKey,
                opcaoSelecionada
              );
            } else {
              // Caso contrário, insira uma nova resposta
              return from(
                this.tamRespostaService.inserir(
                  this.sessaoKey!,
                  questaoKey,
                  opcaoSelecionada,
                  new Date().getTime()
                )
              );
            }
          })
        )
        .subscribe({
          next: () => {
            this.opcaoSelecionada = null;
            this.index = this.index + 1;
            this.atualizarProgresso();
            this.acessarQuestaoDoTAMPorindex(this.index);
          },
          error: (err) => console.error('Erro:', err),
        });
    }
  }

  irParaQuestaoAnterior(opcaoSelecionada: number): void {
    if (this.sessaoKey) {
      const questaoKey = this.questaoTAM?.key
        ? this.questaoTAM.key
        : 'Não informada';

      this.tamRespostaService
        .verificarSeRespondeu(this.sessaoKey, questaoKey)
        .pipe(
          switchMap((tamRespostaKey) => {
            if (tamRespostaKey) {
              // Se a chave de resposta existir, atualize a resposta
              return this.tamRespostaService.atualizar(
                tamRespostaKey,
                opcaoSelecionada
              );
            } else {
              // Caso contrário, insira uma nova resposta
              return from(
                this.tamRespostaService.inserir(
                  this.sessaoKey!,
                  questaoKey,
                  opcaoSelecionada,
                  new Date().getTime()
                )
              );
            }
          })
        )
        .subscribe({
          next: () => {
            this.opcaoSelecionada = null;
            this.index = this.index - 1;
            this.atualizarProgresso();
            this.acessarQuestaoDoTAMPorindex(this.index);
          },
          error: (err) => console.error('Erro:', err),
        });
    }
  }

  async acessarQuestaoDoTAMPorindex(index: number) {
    try {
      const questoes = await firstValueFrom(this.questoes$); // Convertendo Observable para array
      if (index < questoes.length) {
        this.questaoTAM = questoes[index];
      } else {
        this.questaoTAM = null;
        this.mostrarAgradecimento = true;
      }
    } catch (error) {
      console.error('Erro ao converter Observable em Promessa:', error);
      this.questaoTAM = null;
    }
  }

  atualizarProgresso() {
    this.progresso =
      Math.round(((this.index + 1) / this.numeroDeQuestoes) * 100 * 100) / 100;
  }

  voltarParaInteracoes() {}
}
