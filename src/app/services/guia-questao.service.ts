import { GuiaQuestao } from './../models/guiaQuestao';
import { Injectable } from '@angular/core';
import { Database, ref, remove, get, push, list, set } from '@angular/fire/database';
import { BehaviorSubject, from, map, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GuiaQuestaoService {

  private questaoGuiaIndexSubject = new BehaviorSubject<number>(0);

  setGuiaQuestaoIndex(index: number) {
    this.questaoGuiaIndexSubject.next(index);
  }

  getGuiaQuestaoIndex() {
    return this.questaoGuiaIndexSubject.asObservable();
  }

  constructor(private db:Database) {
  }

  // Obter uma questão do guia
  obter(key: string){
     // Cria uma referência para o caminho desejado
     const recordRef = ref(this.db, `guiaQuestoes/${key}`);

     // Retorna um Observable que emite o valor do registro
     return from(get(recordRef)).pipe(
       switchMap(snapshot => {
         if (snapshot.exists()) {
           return [
            snapshot.val()
          ];
         } else {
           throw new Error('Registro não encontrado');
         }
       })
     );
  }

  // Registrar nova questão do guia
  async inserir(guiaQuestao: GuiaQuestao) {
    const refGuiaQuestoes = ref(this.db, 'guiaQuestoes');
    return push(refGuiaQuestoes, {
      questao: guiaQuestao.questao,
      questaoResumida: guiaQuestao.questaoResumida,
      alternativaA: guiaQuestao.alternativaA,
      alternativaB: guiaQuestao.alternativaB,
      alternativaC: guiaQuestao.alternativaC,
      alternativaD: guiaQuestao.alternativaD,
      alternativaCorreta: guiaQuestao.alternativaCorreta,
      imagem: guiaQuestao.imagem
    });
  }

  // Excluir questão do guia
  excluir(key: string){
    const itemRef = ref(this.db, `guiaQuestoes/${key}`);
    return remove(itemRef)
  }

  listar(){
    const questoesRef = ref(this.db, 'guiaQuestoes');

    return list(questoesRef).pipe(
      map((questoes) => {
        return questoes.map((questao) => {
          const data = questao.snapshot.val();
          const key = questao.snapshot.key;
          return { ...data, key };
        });
      })
    );

  };

  // Editar nova questão do guia
  editar(key: string, guiaQuestao: GuiaQuestao){
    const questoesRef = ref(this.db, 'guiaQuestoes/' + key);
    return set(questoesRef, guiaQuestao);
  }
}
