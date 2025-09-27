import { QuestaoAvaliacaoService } from './../../../services/questao-avaliacao.service';
import { GuiaQuestaoService } from 'src/app/services/guia-questao.service';
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  Renderer2,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ChatGptService } from 'src/app/services/chatgpt.service';
import {
  BehaviorSubject,
  Observable,
  filter,
  firstValueFrom,
  from,
  switchMap,
} from 'rxjs';
import { GuiaQuestao } from 'src/app/models/guiaQuestao';
import { CriterioDeAvaliacao } from 'src/app/models/criterioAvaliacao';
import { InteracaoService } from '@lgpd-para-professores/services/interacao.service';
import { SessaoProfessorService } from '@lgpd-para-professores/services/sessao-professor.service';
import { SessaoProfessor } from '@lgpd-para-professores/models/sessaoProfessor';
import { AvaliacaoService } from '@lgpd-para-professores/services/avaliacao.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TAMQuestaoService } from '@lgpd-para-professores/services/tam-questao.service';
import { TAMQuestao } from '@lgpd-para-professores/models/tamQuestao';
import { TAMRespostaService } from '@lgpd-para-professores/services/tam-resposta.service';


@Component({
  selector: 'app-criar-interacao',
  templateUrl: './criar-interacao.component.html',
  styleUrls: ['./criar-interacao.component.css'],
})
export class CriarInteracaoComponent implements OnInit {
  @ViewChild('batePapo') divRolavel!: ElementRef;
  @ViewChild('conviteModal') conviteModal!: TemplateRef<any>;

  index: number = 0;
  questoes$!: Observable<any>;
  questaoGuia: GuiaQuestao | undefined;
  messages: { sender: string; content: string }[] = [];
  userInput: string = '';
  progresso: number = 0;
  sessaoKey: string | null = null;
  loading: boolean = false;
  limiteInteracao$ = new BehaviorSubject<number>(3);
  screenHeight: number;
  screenWidth: number;
  fim: boolean = false;
  numeroDeQuestoes: number = 0;
  sessaoInfo!: SessaoProfessor;
  mostrarInstrucoes: boolean = false;
  mostrarConvite: boolean = false;
  alternativas: { valor: string; texto: string | undefined }[] = [];
  respostaSelecionadaPrimeiraInteracao = {
    alternativa: '',
    alternativaTexto: '',
  };

  // TAM
  readonly tamOptions: { valor: number; resposta: string }[] = [
    { valor: 1, resposta: 'Discordo totalmente' },
    { valor: 2, resposta: 'Discordo' },
    { valor: 3, resposta: 'Não sei dizer' },
    { valor: 4, resposta: 'Concordo' },
    { valor: 5, resposta: 'Concordo totalmente' }
  ];
  opcaoSelecionada: number | null = null;
  questaoTAM!: TAMQuestao | null;

  constructor(
    private chatService: ChatGptService,
    private guiaQuestaoService: GuiaQuestaoService,
    private sessaoService: SessaoProfessorService,
    private interacaoService: InteracaoService,
    private router: Router,
    private renderer: Renderer2,
    private avaliacaoService: AvaliacaoService,
    private modalService: NgbModal,
    private questaoAvaliacaoService: QuestaoAvaliacaoService,
    private tamQuestaoService: TAMQuestaoService,
    private tamRespostaService: TAMRespostaService,
  ) {
    this.screenHeight = window.innerHeight;
    this.screenWidth = window.innerWidth;
    this.limiteInteracao$.pipe(filter((value) => value === 0)).subscribe(() =>
      setTimeout(() => {
        this.openModal();
      }, 10000)
    );
  }

  ngOnInit(): void {

    this.tamQuestaoService.obterPorIndice(this.index).subscribe((questao) => {
      this.questaoTAM = questao;
    });

    this.sessaoService.getSessaoKey().subscribe((key) => {
      this.sessaoKey = key;
      if (!this.sessaoKey) {
        this.router.navigate(['/']);
      }
    });

    this.questoes$ = this.guiaQuestaoService.listar();

    this.questoes$.subscribe((obj) => {
      this.numeroDeQuestoes = Object.keys(obj).length;
      this.atualizarProgresso();
    });



    this.guiaQuestaoService
      .getGuiaQuestaoIndex()
      .subscribe((guiaQuestaoIndex) => {
        this.index = guiaQuestaoIndex;
        if (this.index > 0) {
          this.mostrarInstrucoes = false;
        } else {
          this.mostrarInstrucoes = true;
        }
      });

    this.acessarQuestaoDoGuiaPorindex(this.index);

    this.renderer.listen('document', 'modal-open', () => {
      this.toggleOverlay(true);
    });

    this.renderer.listen('document', 'modal-close', () => {
      this.toggleOverlay(false);
    });
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?: Event): void {
    this.screenHeight = window.innerHeight;
    this.screenWidth = window.innerWidth;
  }

  getSizeForIcon(): number {
    return this.screenHeight > 768 ? 60 : 30;
  }

  getSizeForInformationIcon(): number {
    return this.screenWidth > 438 ? 20 : 18;
  }

  async enviarMensagem() {
    let userMessage: string;
    let primeiraInteracao: boolean;
    let alternativaMarcada: string;
    let marcouAlternativaCorreta: boolean;

    if (this.sessaoKey) {
      const sessao = await firstValueFrom(
        this.sessaoService.obter(this.sessaoKey)
      );

      if (this.limiteInteracao$.getValue() === 3) {
        alternativaMarcada =
          this.respostaSelecionadaPrimeiraInteracao.alternativa;
        userMessage =
          this.respostaSelecionadaPrimeiraInteracao.alternativaTexto;
        primeiraInteracao = true;
        marcouAlternativaCorreta =
          this.questaoGuia?.alternativaCorreta === alternativaMarcada
            ? true
            : false;
        if (marcouAlternativaCorreta) {
          sessao.acertos = sessao.acertos > 0 ? sessao.acertos + 1 : 1;
        }

        this.sessaoKey && this.sessaoService.editar(this.sessaoKey, sessao);
      } else {
        userMessage = this.userInput.trim();
      }

      this.limiteInteracao$.next(this.limiteInteracao$.getValue() - 1);

      if (userMessage) {
        this.messages.push({ sender: 'User', content: userMessage });
        this.userInput = '';
        this.loading = true;

        let mensagem = '';
        if (this.messages.length === 1) {
          mensagem =
            'The context of this conversation is the LGPD. For the question: ' +
            this.questaoGuia?.questaoResumida +
            ', the teacher answered: ' +
            userMessage +
            '. Evaluate the answer according to LGPD guidelines and indicate whether it is compliant or not, with a brief explanation. \
             If it is non‑compliant, cite the specific article of the law that is being violated. \
             Finally, ask a direct question to engage the teacher and offer a clear solution, without assuming advanced knowledge. \
             Always reply in no more than three sentences.';
        } else if (this.messages.length === 5) {
          mensagem =
            'For the message: "' +
            this.messages[3].content +
            '". The teacher answered: "' +
            this.messages[4].content +
            '". \
            What would you say to the teacher now, \
            keeping the focus on LGPD and closing this discussion so there are no remaining doubts about what was discussed? \
            Please respond in English.';
        } else {
          mensagem =
            'Stay focused on LGPD. If the response is unrelated to the context, ask to return to the topic. Evaluate the answer: ' +
            userMessage +
            ' in relation to LGPD, briefly explaining in at most three sentences. \
            Then offer a practical suggestion or ask for more details to continue the analysis. Engage with the teacher. Please respond in English.';
        }

        this.chatService.sendMessage(mensagem).subscribe({
          next: (response: any) => {
            const botReply = response.choices[0].message.content;
            this.messages.push({ sender: 'AI', content: botReply });
            if (this.questaoGuia?.key) {
              const parametros = [
                this.sessaoKey,
                new Date().getTime(),
                this.questaoGuia.key,
                userMessage,
                botReply,
                primeiraInteracao,
                alternativaMarcada,
                marcouAlternativaCorreta,
              ];

              const parametrosFiltrados = parametros.filter(
                (param) => param !== null && param !== undefined
              );
              this.interacaoService.inserir(...parametrosFiltrados);
            }
          },
          error: (erro: any) => {
            //console.error('Error:', erro);
          },
          complete: () => {
            this.loading = false;
          },
        });
      }
    } else {
      this.router.navigate(['/']);
    }
  }

  irParaTopicoAnterior() {
    this.limiteInteracao$.next(3);
    this.messages = [];
    this.index = this.index - 1;
    this.atualizarProgresso();
    this.acessarQuestaoDoGuiaPorindex(this.index);
    this.resetarRespostaSelecionada();
    this.guiaQuestaoService.setGuiaQuestaoIndex(this.index);
    this.tamQuestaoService.obterPorIndice(this.index).subscribe((questao) => {
      this.questaoTAM = questao;
    });
  }

  irParaProximoTopico() {
    this.limiteInteracao$.next(3);
    this.messages = [];
    this.index = this.index + 1;
    this.atualizarProgresso();
    this.acessarQuestaoDoGuiaPorindex(this.index);
    this.resetarRespostaSelecionada();
    this.guiaQuestaoService.setGuiaQuestaoIndex(this.index);
    this.tamQuestaoService.obterPorIndice(this.index).subscribe((questao) => {
      this.questaoTAM = questao;
    });
  }

  atualizarProgresso() {
    this.progresso =
      Math.round(((this.index + 1) / this.numeroDeQuestoes) * 100 * 100) / 100;
  }

  ngAfterViewInit() {
    //if (this.index !== 0) {
    if (this.divRolavel) {
      this.observeDivContentChanges();
    }
    //}
  }

  observeDivContentChanges() {
    const divRolavelElement: HTMLElement = this.divRolavel.nativeElement;

    const observer = new MutationObserver(() => {
      if (divRolavelElement.scrollHeight > divRolavelElement.clientHeight) {
        this.scrollDivToBottom();
      }
    });

    observer.observe(divRolavelElement, { childList: true, subtree: true });
  }

  scrollDivToBottom() {
    const divRolavelElement: HTMLElement = this.divRolavel.nativeElement;
    divRolavelElement.scrollTop = divRolavelElement.scrollHeight;
  }

  resetarRespostaSelecionada(): void {
    this.respostaSelecionadaPrimeiraInteracao = {
      alternativa: '',
      alternativaTexto: '',
    };
  }

  async acessarQuestaoDoGuiaPorindex(index: number) {
    if (this.sessaoKey) {
      try {
        const questoes = await firstValueFrom(this.questoes$);
        if (index < questoes.length) {
          this.questaoGuia = questoes[index];
        } else {
          this.router.navigate(['/resultado']);
        }
      } catch (error) {
        console.error('Erro ao converter Observable em Promessa:', error);
      }
    }
  }

  private toggleOverlay(show: boolean): void {
    const overlay = document.querySelector('.content-overlay');
    if (overlay) {
      if (show) {
        this.renderer.removeClass(overlay, 'content-overlay-hidden');
      } else {
        this.renderer.addClass(overlay, 'content-overlay-hidden');
      }
    }
  }

  openModal(): void {
    const modalRef = this.modalService.open(this.conviteModal, {
      centered: true,
    });
    this.renderer.addClass(document.body, 'modal-open');

    modalRef.result.finally(() => {
      this.renderer.removeClass(document.body, 'modal-open');
    });
  }

  irParaTAM() {
    this.avaliacaoService.setJaFoiParaAvaliacao(true);
    this.router.navigate(['/responder-tam-questao']);
    this.modalService.dismissAll();
  }

  getSizeForLikeIcon(): number {
    return this.screenHeight > 768 ? 16 : 12;
  }

  readonly pontosDeAvaliacao: CriterioDeAvaliacao[] = [
    {
      titulo: 'Clareza',
      descricao: 'O conteúdo da resposta foi claro e fácil de entender?',
      estrelasAtivas: 0,
    },
    {
      titulo: 'Relevância',
      descricao: 'A resposta fornecida foi relevante para a pergunta?',
      estrelasAtivas: 0,
    },
    {
      titulo: 'Utilidade',
      descricao: 'A resposta foi útil para resolver a sua dúvida?',
      estrelasAtivas: 0,
    }
  ];

  atualizarEstrelas(criterio: CriterioDeAvaliacao, estrelas: number) {
    criterio.estrelasAtivas = estrelas;
  }

  resetarEstrelas(criterio: CriterioDeAvaliacao) {
    if (this.sessaoKey && this.questaoGuia?.key) {
      this.questaoAvaliacaoService
        .verificarEstrelas(
          this.sessaoKey,
          this.questaoGuia.key,
          criterio.titulo
        )
        .subscribe({
          next: (estrelas) => {
            console.log(estrelas)
            console.log(typeof estrelas)
            if (typeof estrelas === 'number' && !isNaN(estrelas)) {
              criterio.estrelasAtivas = estrelas;
            } else {
              criterio.estrelasAtivas = 0
            }
          },
          error: (err) => console.error('Erro ao processar avaliação:', err),
        });
    }
  }

  definirEstrelas(criterio: CriterioDeAvaliacao, estrelas: number) {
    criterio.estrelasAtivas = estrelas;

    if (this.sessaoKey && this.questaoGuia?.key) {
      const parametros = [
        this.sessaoKey,
        new Date().getTime(),
        this.questaoGuia.key,
        criterio.titulo,
        estrelas,
      ];

      this.questaoAvaliacaoService
        .verificarSeRespondeu(
          this.sessaoKey,
          this.questaoGuia.key,
          criterio.titulo
        )
        .pipe(
          switchMap((avaliacaoKey) => {
            if (avaliacaoKey) {
              // Se a chave de resposta existir, atualize a resposta
              return this.questaoAvaliacaoService.atualizar(
                avaliacaoKey,
                estrelas
              );
            } else {
              // Caso contrário, insira uma nova resposta
              return from(this.questaoAvaliacaoService.inserir(...parametros));
            }
          })
        )
        .subscribe({
          // Certifique-se de se inscrever para ver os logs
          next: () => console.log('Operação concluída com sucesso.'),
          error: (err) => console.error('Erro ao processar avaliação:', err),
        });
    }
  }

  responderTamQuestao(opcaoSelecionada: number): void {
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
          },
          error: (err) => console.error('Erro:', err),
        });
    }
  }
}
