import { Component, OnInit } from '@angular/core';
import { TAMRespostaService } from '@lgpd-para-professores/services/tam-resposta.service';

@Component({
  selector: 'app-resumo-tam-respostas',
  templateUrl: './resumo-tam-respostas.component.html',
  styleUrl: './resumo-tam-respostas.component.css'
})

export class ResumoTamRespostasComponent implements OnInit {

  respostaCountsPorQuestao: { [key: string]: { questao: string; resposta: number; count: number }[] } = {};
  questoesKeys: string[] = [];

  constructor(private tamRespostaService: TAMRespostaService) { }

  ngOnInit(): void {
    this.tamRespostaService.contarRespostasPorQuestao().subscribe({
      next: (respostaCounts) => {
        this.respostaCountsPorQuestao = respostaCounts;
        this.questoesKeys = Object.keys(respostaCounts);
        // Aqui você pode realizar qualquer outra lógica necessária com os dados retornados
      },
      error: (error) => {
        // Trate o erro conforme necessário
      }
    });
  }

  getRespostas(questaoKey: string): { questao: string; resposta: number; count: number }[] {
    return this.respostaCountsPorQuestao[questaoKey] || [];
  }

  getCount(questaoKey: string, respostaValor: number): number {
    const respostas = this.getRespostas(questaoKey);
    const respostaEncontrada = respostas.find(r => r.resposta === respostaValor);
    return respostaEncontrada ? respostaEncontrada.count : 0;
  }

  exportToCSV() {
    const uniqueHeaders = new Set<string>();
    this.questoesKeys.forEach(questaoKey => {
      const respostas = this.getRespostas(questaoKey);
      respostas.forEach(resposta => uniqueHeaders.add(resposta.resposta.toString()));
    });

    const headers = ['Questão', ...Array.from(uniqueHeaders)];
    const csvRows = [headers.join(',')];

    this.questoesKeys.forEach(questaoKey => {
      const respostas = this.getRespostas(questaoKey);
      const row: string[] = [`"${respostas[0]?.questao.replace(/"/g, '""')}"`]; // Adiciona a questão, escapando aspas duplas

      headers.slice(1).forEach(header => {
        const respostaItem = respostas.find(resposta => resposta.resposta.toString() === header);
        row.push(respostaItem ? `${respostaItem.count}` : '0');
      });

      csvRows.push(row.join(','));
    });

    const csvString = csvRows.join('\n');
    this.downloadCSV(csvString);
  }

  private downloadCSV(csvString: string) {
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'respostas.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

