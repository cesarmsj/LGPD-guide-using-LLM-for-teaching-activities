import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { TAMQuestaoService } from 'src/app/services/tam-questao.service';

@Component({
  selector: 'app-editar-tam-questao',
  templateUrl: './editar-tam-questao.component.html',
  styleUrls: ['./editar-tam-questao.component.css']
})
export class EditarTamQuestaoComponent implements OnInit {
  key: string | null = null;
  guiaQuestao$!: any;
  subscription: Subscription = new Subscription();

  tamQuestaoForm = new FormGroup({
    questao: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
    ]),
  });

  constructor(
    private route: ActivatedRoute,
    private tamQuestaoService: TAMQuestaoService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.key = history.state.questaoKey;

    if (this.key) {
      this.tamQuestaoService.obter(this.key).subscribe((data) => {
        this.tamQuestaoForm.setValue({ // Define valores para o FormGroup)
          questao: data['questao'],
        });
      });
    }
  }

  async editar(key: string) {
    if (this.tamQuestaoForm.valid) {
      this.tamQuestaoService.editar(key, {
        questao: this.tamQuestaoForm.get('questao')?.value as string,
      }).then(() => {
        this.toastr.success('Questão editada com sucesso', 'Os dados foram gravados com sucesso no banco!');
      }).catch(() => {
        this.toastr.success('Erro!', 'Houve um erro ao tentar salvar as alterações!');
      });

    }
  }

}
