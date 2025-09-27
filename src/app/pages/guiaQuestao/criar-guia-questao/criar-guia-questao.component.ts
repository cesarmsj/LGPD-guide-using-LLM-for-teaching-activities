import { GuiaQuestaoService } from './../../../services/guia-questao.service';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-criar-guia-questao',
  templateUrl: './criar-guia-questao.component.html',
  styleUrls: ['./criar-guia-questao.component.css']
})
export class CriarGuiaQuestaoComponent implements OnInit {
  guiaQuestaoForm: FormGroup;
  imagemBase64: string | ArrayBuffer | null = null;

  constructor(private guiaQuestaoService: GuiaQuestaoService, private toastr: ToastrService) {
    this.guiaQuestaoForm = new FormGroup({
      questao: new FormControl('', [Validators.required, Validators.minLength(10)]),
      questaoResumida: new FormControl('',  [Validators.required]),
      alternativaA: new FormControl('',  [Validators.required]),
      alternativaB: new FormControl('',  [Validators.required]),
      alternativaC: new FormControl('',  [Validators.required]),
      alternativaD: new FormControl('',  [Validators.required]),
      alternativaCorreta: new FormControl('', [Validators.required]),
      imagem: new FormControl('')
    });
  }

  ngOnInit(): void {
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

  async inserir() {
    if (this.guiaQuestaoForm.valid) {
      const questao = this.guiaQuestaoForm.get('questao')?.value as string;
      const questaoResumida = this.guiaQuestaoForm.get('questaoResumida')?.value as string;
      const alternativaA = this.guiaQuestaoForm.get('alternativaA')?.value as string;
      const alternativaB = this.guiaQuestaoForm.get('alternativaB')?.value as string;
      const alternativaC = this.guiaQuestaoForm.get('alternativaC')?.value as string;
      const alternativaD = this.guiaQuestaoForm.get('alternativaD')?.value as string;
      const alternativaCorreta = this.guiaQuestaoForm.get('alternativaCorreta')?.value as 'A' | 'B' | 'C' | 'D';

      try {
        await this.guiaQuestaoService.inserir({
          questao,
          questaoResumida,
          alternativaA,
          alternativaB,
          alternativaC,
          alternativaD,
          alternativaCorreta,
          imagem: this.imagemBase64
        });
        this.toastr.success('Os dados foram gravados com sucesso no banco!', 'Questão criada com sucesso');
      } catch (error) {
        this.toastr.error('Houve um erro ao tentar salvar as alterações: ' + error, 'Erro!');
      }
    }
  }

}
