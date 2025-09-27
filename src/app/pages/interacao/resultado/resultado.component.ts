import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessaoProfessor } from '@lgpd-para-professores/models/sessaoProfessor';
import { SessaoProfessorService } from '@lgpd-para-professores/services/sessao-professor.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-resultado',
  templateUrl: './resultado.component.html',
  styleUrl: './resultado.component.css',
})
export class ResultadoComponent implements OnInit {
  sessaoKey: string | null = null;
  sessaoInfo!: SessaoProfessor;
  screenHeight: number;
  screenWidth: number;

  constructor(
    private sessaoService: SessaoProfessorService,
    private router: Router
  ) {
    this.screenHeight = window.innerHeight;
    this.screenWidth = window.innerWidth;
  }

  ngOnInit(): void {
    this.sessaoService.getSessaoKey().subscribe((key) => {
      this.sessaoKey = key;
      if (!this.sessaoKey) {
        this.router.navigate(['/']);
      }
    });
    this.obterInformacoesDaSessao();
  }

  async obterInformacoesDaSessao() {
    if (this.sessaoKey) {
      await firstValueFrom(this.sessaoService.obter(this.sessaoKey)).then(
        (sessao) => {
          this.sessaoInfo = sessao;
        }
      );
    }
  }

  irParaTAM() {
    this.router.navigate(['/responder-tam-questao']);
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?: Event): void {
    this.screenHeight = window.innerHeight;
    this.screenWidth = window.innerWidth;
  }

  getSizeForIcon(): number {
    return this.screenHeight > 768 ? 60 : 30;
  }
}
