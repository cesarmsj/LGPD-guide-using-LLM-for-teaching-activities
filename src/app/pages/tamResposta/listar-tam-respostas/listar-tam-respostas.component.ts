import { Component, OnInit } from '@angular/core';
import { TAMRespostaService } from '@lgpd-para-professores/services/tam-resposta.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-listar-tam-respostas',
  templateUrl: './listar-tam-respostas.component.html',
  styleUrl: './listar-tam-respostas.component.css'
})

export class ListarTamRespostasComponent implements OnInit {
  respostas$: Observable<any>
  sessaoKey!: string;
  sessaoIndex!: number;

  constructor(private tamRespostaService: TAMRespostaService) {
    this.sessaoKey = history.state.sessaoKey;
    this.sessaoIndex = history.state.sessaoIndex;
    this.respostas$ = this.tamRespostaService.listar(this.sessaoKey);
  }

  ngOnInit(): void {
  }

  formatarDataHora(timestamp: number): string {
    const data = new Date(timestamp);
    const options: Intl.DateTimeFormatOptions = { timeZone: 'America/Sao_Paulo' };
    return data.toLocaleString('pt-BR', options);
  }

  traduzirResposta(valor: number): string {
    const respostas = [
      { valor: 1, resposta: 'Discordo totalmente' },
      { valor: 2, resposta: 'Discordo' },
      { valor: 3, resposta: 'Não sei dizer' },
      { valor: 4, resposta: 'Concordo' },
      { valor: 5, resposta: 'Concordo totalmente' }
    ];

    const respostaEncontrada = respostas.find(r => r.valor === valor);
    return respostaEncontrada ? respostaEncontrada.resposta : 'Resposta desconhecida';
  }

}
