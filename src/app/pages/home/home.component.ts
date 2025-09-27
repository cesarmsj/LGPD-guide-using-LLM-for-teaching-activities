import { SessaoProfessorService } from './../../services/sessao-professor.service';
import { Component, OnInit, HostListener } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  screenWidth: number;

  constructor(
    private router: Router,
    private sessaoProfessorService: SessaoProfessorService
  ) {
    this.screenWidth = window.innerWidth;
  }

  ngOnInit(): void {}

  pdfSrc = '/assets/docs/tcle.pdf';

  sessaoForm = new FormGroup({
    aceiteTermos: new FormControl(false, [Validators.required]),
    primeiroUso: new FormControl(false),
  });

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?: Event): void {
    this.screenWidth = window.innerWidth;
  }

  getSizeForIcon(): number {
    return this.screenWidth > 438 ? 60 : 50;
  }

  criarSessao(): void {
    if (this.sessaoForm.valid) {
      let aceiteTermos = this.sessaoForm.get('aceiteTermos')?.value;
      let primeiroUso = this.sessaoForm.get('primeiroUso')?.value;

      if (aceiteTermos) {
        this.sessaoProfessorService
          .inserir({
            aceiteTermos,
            primeiroUso: primeiroUso == true ? true : false,
            acertos: 0,
            dataHoraInicio: new Date().getTime(),
          })
          .then((data) => {
            this.sessaoProfessorService.setSessaoKey(data['key']);
            this.router.navigate(['/criar-interacao']);
          })
          .catch(() => {
          });
      }
      else {
      }
    }

  }
}
