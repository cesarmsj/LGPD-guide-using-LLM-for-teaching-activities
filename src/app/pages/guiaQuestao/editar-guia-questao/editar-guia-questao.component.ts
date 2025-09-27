import { Subscription } from 'rxjs';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GuiaQuestaoService } from 'src/app/services/guia-questao.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-editar-guia-questao',
  templateUrl: './editar-guia-questao.component.html',
  styleUrls: ['./editar-guia-questao.component.css'],
})
export class EditarGuiaQuestaoComponent implements OnInit {
  key: string | null = null;
  guiaQuestao$!: any;
  subscription: Subscription = new Subscription();
  imagemBase64: string | ArrayBuffer | null = null;

  guiaQuestaoForm = new FormGroup({
    questao: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
    ]),
    questaoResumida: new FormControl(''),
    alternativaA: new FormControl('',  [Validators.required]),
    alternativaB: new FormControl('',  [Validators.required]),
    alternativaC: new FormControl('',  [Validators.required]),
    alternativaD: new FormControl('',  [Validators.required]),
    alternativaCorreta: new FormControl('',  [Validators.required]),
  });

  constructor(
    private guiaQuestaoService: GuiaQuestaoService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.key = history.state.questaoKey;

    if (this.key) {
      this.guiaQuestaoService.obter(this.key).subscribe((data) => {
        this.guiaQuestaoForm.patchValue({
          questao: data['questao'],
          questaoResumida: data['questaoResumida'],
          alternativaA: data['alternativaA'],
          alternativaB: data['alternativaB'],
          alternativaC: data['alternativaC'],
          alternativaD: data['alternativaD'],
          alternativaCorreta: data['alternativaCorreta']
        });
        this.imagemBase64 = data['imagem'];
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = () => {
        this.imagemBase64 = reader.result;
      };

      reader.readAsDataURL(file);
    }
  }

  async editar(key: string) {
    if (this.guiaQuestaoForm.valid) {
      const dados = {
        questao: this.guiaQuestaoForm.get('questao')?.value as string,
        questaoResumida: this.guiaQuestaoForm.get('questaoResumida')?.value as string,
        alternativaA: this.guiaQuestaoForm.get('alternativaA')?.value as string,
        alternativaB: this.guiaQuestaoForm.get('alternativaB')?.value as string,
        alternativaC: this.guiaQuestaoForm.get('alternativaC')?.value as string,
        alternativaD: this.guiaQuestaoForm.get('alternativaD')?.value as string,
        alternativaCorreta: this.guiaQuestaoForm.get('alternativaCorreta')?.value as 'A' | 'B' | 'C' | 'D',
        imagem: this.imagemBase64
      };

      try {
        await this.guiaQuestaoService.editar(key, dados);
        this.toastr.success('Os dados foram gravados com sucesso no banco!', 'Questão editada com sucesso');
      } catch (error) {
        this.toastr.error('Houve um erro ao tentar salvar as alterações: ' + error, 'Erro!');
      }
    }
  }
}
