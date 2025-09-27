import { ResponderTamQuestaoComponent } from './pages/interacao/responder-tam-questao/responder-tam-questao.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdministracaoComponent } from './pages/administracao/administracao.component';
import { CriarInteracaoComponent } from './pages/interacao/criar-interacao/criar-interacao.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/administracao/login/login.component';
import { ListarTAMQuestoesComponent } from './pages/tamQuestao/listar-TAM-questoes/listar-TAM-questoes.component';
import { ListarGuiaQuestoesComponent } from './pages/guiaQuestao/listar-guia-questoes/listar-guia-questoes.component';
import { CriarGuiaQuestaoComponent } from './pages/guiaQuestao/criar-guia-questao/criar-guia-questao.component';
import { EditarGuiaQuestaoComponent } from './pages/guiaQuestao/editar-guia-questao/editar-guia-questao.component';
import { CriarTAMQuestaoComponent } from './pages/tamQuestao/criar-TAM-questao/criar-TAM-questao.component';
import { EditarTamQuestaoComponent } from './pages/tamQuestao/editar-tam-questao/editar-tam-questao.component';
import { ListarInteracoesComponent } from './pages/administracao/interacoes/listar-interacoes.component';
import { ListarTamRespostasComponent } from './pages/tamResposta/listar-tam-respostas/listar-tam-respostas.component';
import { ResumoTamRespostasComponent } from './pages/tamResposta/resumo-tam-respostas/resumo-tam-respostas.component';
import { ResultadoComponent } from './pages/interacao/resultado/resultado.component';
import { SessoesComponent } from './pages/administracao/sessoes/sessoes.component';
import { SessoesPorDataComponent } from './pages/administracao/sessoes/sessoes-por-data/sessoes-por-data.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'criar-interacao', component: CriarInteracaoComponent },
  { path: 'admin', component: AdministracaoComponent },
  { path: 'login', component: LoginComponent },
  { path: 'criar-tam-questao', component: CriarTAMQuestaoComponent },
  { path: 'listar-tam-questoes', component: ListarTAMQuestoesComponent },
  { path: 'editar-tam-questao', component: EditarTamQuestaoComponent },
  { path: 'listar-guia-questoes', component: ListarGuiaQuestoesComponent },
  { path: 'criar-guia-questao', component: CriarGuiaQuestaoComponent },
  { path: 'editar-guia-questao', component: EditarGuiaQuestaoComponent },
  { path: 'responder-tam-questao', component: ResponderTamQuestaoComponent },
  { path: 'listar-interacoes', component: ListarInteracoesComponent },
  { path: 'listar-tam-respostas', component: ListarTamRespostasComponent },
  { path: 'resumo-tam-respostas', component: ResumoTamRespostasComponent },
  { path: 'resultado', component: ResultadoComponent},
  { path: 'sessoes', component: SessoesComponent},
  { path: 'sessoes-por-data', component: SessoesPorDataComponent},
  { path: 'listar-interacoes/:sessaoKey', component: ListarInteracoesComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
