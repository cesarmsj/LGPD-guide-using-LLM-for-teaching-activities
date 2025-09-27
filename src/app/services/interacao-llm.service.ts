import { Injectable } from '@angular/core';
import { Database, get, ref, remove, set } from '@angular/fire/database';
import { InteracaoLLM } from '../models/interacaoLLM';

@Injectable({
  providedIn: 'root'
})
export class InteracaoLLMService {

  constructor(private db:Database) { }

  // Registrar nova interação
  inserir(interacaoLLM: InteracaoLLM){
    return set(ref(this.db, 'interacoesLLM'), {
      idInteracaoLLM: interacaoLLM.idInteracaoLLM,
      dataHoraInteracao: interacaoLLM.dataHoraInteracao,
      mensagem: interacaoLLM.mensagem
    })
  }

  // Excluir interação
  excluir(idInteracao: number){
    const registroRef = ref(this.db, 'interacoesLLM/' + idInteracao);
    return remove(registroRef)
  }

  // Listar todas interações
  listar(){
    const questoesRef = ref(this.db, 'interacoesLLM');
    return get(questoesRef);
  }
}
