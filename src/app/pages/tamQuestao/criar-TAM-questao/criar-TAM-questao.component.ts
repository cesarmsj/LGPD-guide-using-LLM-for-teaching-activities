import { TAMQuestaoService } from '../../../services/tam-questao.service';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-criar-tam-questao',
  templateUrl: './criar-TAM-questao.component.html',
  styleUrls: ['./criar-TAM-questao.component.css']
})
export class CriarTAMQuestaoComponent implements OnInit {

  tamQuestaoForm = new FormGroup({
    questao: new FormControl('',[
      Validators.required,
      Validators.minLength(10)]),
    questaoResumida: new FormControl(''),
  });

  constructor(private tamQuestaoService: TAMQuestaoService, private toastr: ToastrService) { }

  ngOnInit(): void {
  }

  async inserir() {

    if(this.tamQuestaoForm.valid){
        this.tamQuestaoService.inserir({
          questao:  this.tamQuestaoForm.get('questao')?.value as string,
        }
      ).then(() => {
        this.toastr.success('Os dados foram gravados com sucesso no banco!', 'Questão criada com sucesso');
      }).catch(() => {
        this.toastr.success('Houve um erro ao tentar salvar as alterações!', 'Erro!');
      });
    }
  }

}
