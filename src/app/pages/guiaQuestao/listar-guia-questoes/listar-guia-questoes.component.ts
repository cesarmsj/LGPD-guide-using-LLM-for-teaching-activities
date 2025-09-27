import { Observable } from 'rxjs';
import { GuiaQuestaoService } from './../../../services/guia-questao.service';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-guia-questoes',
  templateUrl: './listar-guia-questoes.component.html',
  styleUrls: ['./listar-guia-questoes.component.css']
})
export class ListarGuiaQuestoesComponent implements OnInit {

  questoes$: Observable<any>

  constructor(private guiaQuestaoService: GuiaQuestaoService, private toastr: ToastrService, private router: Router) {
    this.questoes$ = this.guiaQuestaoService.listar();
  }

  ngOnInit(): void {
  }

  irParaEdicao(questaoKey: string){
    this.router.navigate(['/editar-guia-questao'], {state: {questaoKey}});
  }

  excluirQuestao(key: string) {
    this.guiaQuestaoService.excluir(key).then(() => {
        this.toastr.success('A questão foi removida do banco!', 'Questão excluída com sucesso');
      }).catch(() => {
        this.toastr.success('Houve um erro ao tentar excluir a questão!', 'Erro!');
      });
  }

}
