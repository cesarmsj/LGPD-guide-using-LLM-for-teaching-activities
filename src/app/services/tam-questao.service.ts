import { Injectable } from '@angular/core';
import { TAMQuestao } from '../models/tamQuestao';
import { Database, get, list, push, ref, remove, set } from '@angular/fire/database';
import { from, map, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TAMQuestaoService {

  constructor(private db:Database) { }

  obter(key: string){
    const recordRef = ref(this.db, `tamQuestoes/${key}`);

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

  inserir(tamQuestao: TAMQuestao){

    const refTAMQuestoes = ref(this.db, 'tamQuestoes');

    return push(refTAMQuestoes, {
        questao: tamQuestao.questao,
    })

  }

  excluir(key: string){
    const itemRef = ref(this.db, `tamQuestoes/${key}`);
    return remove(itemRef)
  }

   listar(){
    const questoesRef = ref(this.db, 'tamQuestoes');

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

  editar(key: string, tamQuestao: TAMQuestao){
    const questoesRef = ref(this.db, 'tamQuestoes/' + key);
    return set(questoesRef, tamQuestao);
  }

  obterPorIndice(indice: number) {
    const questoesRef = ref(this.db, 'tamQuestoes');

    return list(questoesRef).pipe(
      map(questoes => {
        const questoesArray = questoes.map((questao) => {
          const data = questao.snapshot.val();
          const key = questao.snapshot.key;
          return { ...data, key };
        });
        if (indice >= 0 && indice < questoesArray.length) {
          return questoesArray[indice];
        } else {
          throw new Error('Índice fora do intervalo');
        }
      })
    );
  }


}
