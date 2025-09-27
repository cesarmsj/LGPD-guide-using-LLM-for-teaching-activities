import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { TAMQuestaoService } from 'src/app/services/tam-questao.service';

@Component({
  selector: 'app-listar-tam-questoes',
  templateUrl: './listar-TAM-questoes.component.html',
  styleUrls: ['./listar-TAM-questoes.component.css']
})
export class ListarTAMQuestoesComponent implements OnInit {

  questoes$: Observable<any>

  constructor(private tamQuestaoService: TAMQuestaoService, private toastr: ToastrService, private router: Router) {
    this.questoes$ = this.tamQuestaoService.listar();
  }

  ngOnInit(): void {
  }

  irParaEdicao(questaoKey: string){
    this.router.navigate(['/editar-tam-questao'], {state: {questaoKey}});
  }

  excluirQuestao(key: string) {
    this.tamQuestaoService.excluir(key).then(() => {
      this.toastr.success('A questão foi removida do banco!', 'Questão excluída com sucesso');
    }).catch(() => {
      this.toastr.success('Houve um erro ao tentar excluir a questão!', 'Erro!');
    });;
  }

}
