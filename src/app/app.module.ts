import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { getDatabase, provideDatabase } from '@angular/fire/database';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { ListarTAMQuestoesComponent } from './pages/tamQuestao/listar-TAM-questoes/listar-TAM-questoes.component';
import { ListarGuiaQuestoesComponent } from './pages/guiaQuestao/listar-guia-questoes/listar-guia-questoes.component';
import { CriarGuiaQuestaoComponent } from './pages/guiaQuestao/criar-guia-questao/criar-guia-questao.component';
import { CriarInteracaoComponent } from './pages/interacao/criar-interacao/criar-interacao.component';
import { CabecalhoComponent } from './components/cabecalho/cabecalho.component';
import { AdministracaoComponent } from './pages/administracao/administracao.component';
import { HomeComponent } from './pages/home/home.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgIconsModule } from '@ng-icons/core';
import { ProgressBarModule } from 'primeng/progressbar';
import {
  HeroArrowLeftSolid,
  HeroArrowRightCircleSolid,
  HeroArrowRightSolid,
  HeroHandThumbUpSolid,
  HeroInformationCircleSolid,
  HeroPencilSolid,
  HeroPlusCircleSolid,
  HeroTrashSolid,
  HeroArrowLeftCircleSolid,
  HeroArrowLeftOnRectangleSolid
} from '@ng-icons/heroicons/solid';
import { CriarTAMQuestaoComponent } from './pages/tamQuestao/criar-TAM-questao/criar-TAM-questao.component';
import { LoginComponent } from './pages/administracao/login/login.component';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { EditarGuiaQuestaoComponent } from './pages/guiaQuestao/editar-guia-questao/editar-guia-questao.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { EditarTamQuestaoComponent } from './pages/tamQuestao/editar-tam-questao/editar-tam-questao.component';
import { ResponderTamQuestaoComponent } from './pages/interacao/responder-tam-questao/responder-tam-questao.component';
import { ListarInteracoesComponent } from './pages/administracao/interacoes/listar-interacoes.component';
import localePt from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';
import { Nl2brPipe } from '@lgpd-para-professores/pipes/nl2br.pipe';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { InstrucoesModalComponent } from './components/instrucoes-modal/instrucoes-modal.component';
import { ListarTamRespostasComponent } from './pages/tamResposta/listar-tam-respostas/listar-tam-respostas.component';
import { ResumoTamRespostasComponent } from './pages/tamResposta/resumo-tam-respostas/resumo-tam-respostas.component';
import { ResultadoComponent } from './pages/interacao/resultado/resultado.component';
import { SessoesComponent } from './pages/administracao/sessoes/sessoes.component';
import { SessoesPorDataComponent } from './pages/administracao/sessoes/sessoes-por-data/sessoes-por-data.component';
import { NumberFormatPipe } from "./pipes/number-format.pipe";

registerLocaleData(localePt);

@NgModule({
  declarations: [
    AppComponent,
    CriarTAMQuestaoComponent,
    ListarTAMQuestoesComponent,
    ListarTamRespostasComponent,
    ListarGuiaQuestoesComponent,
    CriarGuiaQuestaoComponent,
    CriarInteracaoComponent,
    CabecalhoComponent,
    AdministracaoComponent,
    HomeComponent,
    LoginComponent,
    EditarGuiaQuestaoComponent,
    EditarTamQuestaoComponent,
    ResponderTamQuestaoComponent,
    ListarInteracoesComponent,
    ResumoTamRespostasComponent,
    InstrucoesModalComponent,
    ResultadoComponent,
    SessoesComponent,
    SessoesPorDataComponent,
    Nl2brPipe,
  ],
  imports: [
    NgbModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    PdfViewerModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    ProgressBarModule,
    ToastrModule.forRoot({
        timeOut: 3000,
        positionClass: 'toast-top-center',
        preventDuplicates: true,
    }),
    NgIconsModule.withIcons({
        HeroArrowRightCircleSolid,
        HeroArrowRightSolid,
        HeroArrowLeftCircleSolid,
        HeroArrowLeftSolid,
        HeroArrowLeftOnRectangleSolid,
        HeroPencilSolid,
        HeroTrashSolid,
        HeroPlusCircleSolid,
        HeroInformationCircleSolid,
        HeroHandThumbUpSolid,
    }),
    NumberFormatPipe
],
  providers: [
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideDatabase(() => getDatabase()),
    provideAuth(() => getAuth()),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
