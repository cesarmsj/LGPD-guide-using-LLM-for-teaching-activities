import { Injectable } from '@angular/core';
import { Database, get, ref, remove, set } from '@angular/fire/database';
import { InteracaoProfessor } from '../models/interacaoProfessor';

@Injectable({
  providedIn: 'root'
})
export class InteracaoProfessorService {

  constructor(private db:Database) { }

  // Registrar nova interação
  inserir(interacaoProfessor: InteracaoProfessor){
    return set(ref(this.db, 'interacoesProfessor'), {
      idInteracaoProfessor: interacaoProfessor.idInteracaoProfessor,
      dataHoraInteracao: interacaoProfessor.dataHoraInteracao,
      mensagem: interacaoProfessor.mensagem
    })
  }

  // Excluir interação
  excluir(idInteracao: number){
    const registroRef = ref(this.db, 'interacoesProfessor/' + idInteracao);
    return remove(registroRef)
  }

  // Listar todas interações
  listar(){
    const questoesRef = ref(this.db, 'interacoesProfessor');
    return get(questoesRef);
  }
}
