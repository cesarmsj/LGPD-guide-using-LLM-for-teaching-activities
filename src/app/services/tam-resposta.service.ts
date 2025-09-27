import { Injectable } from '@angular/core';
import { Database, equalTo, get, orderByChild, update, push, query, ref } from '@angular/fire/database';
import { Observable, forkJoin, from, map, of, switchMap } from 'rxjs';
import { TAMQuestaoService } from './tam-questao.service';

@Injectable({
  providedIn: 'root'
})
export class TAMRespostaService {

  constructor(private db:Database, private tamQuestaoService: TAMQuestaoService) { }

  // Registrar nova resposta ao TAM
  async inserir(sessaoKey: string, tamQuestao: string, resposta: number, dataHora: number){

    const refRespostas = ref(this.db, 'tamRespostas');

    return push(refRespostas, {
        sessaoKey,
        tamQuestao,
        resposta,
        dataHora
    })
  }

  listar(sessaoKey: string){
    const questoesRef = ref(this.db, 'tamRespostas');

    const questoesQuery = query(questoesRef, orderByChild('sessaoKey'), equalTo(sessaoKey));

    return from(get(questoesQuery)).pipe(
      switchMap(snapshot => {
        const observables: Observable<any>[] = []; // Array para armazenar observables de busca de questões
        snapshot.forEach(childSnapshot => {
          const data = childSnapshot.val(); // Valor do item
          const key = childSnapshot.key; // Chave do item
          const questaoId = data.tamQuestao; // ID da questão
          // Busca a questão no guia usando o ID e armazena o observable
          observables.push(this.tamQuestaoService.obter(questaoId).pipe(
            map(questao => ({ ...data, questao, key })) // Adiciona a chave e a questão ao objeto
          ));
        });
        // Aguarda todas as chamadas de this.tamQuestaoService.obter(questaoId) e retorna os resultados
        return forkJoin(observables);
      })
    );

  };

  contarRespostasPorQuestao(): Observable<{ [key: string]: { questao: string; resposta: number; count: number; }[] }> {
    const questoesRef = ref(this.db, 'tamRespostas');

    return from(get(questoesRef)).pipe(
      switchMap(snapshot => {
        const counts: { [key: string]: { questao: string; resposta: number; count: number; }[] } = {};
        const questaoObservables: { [key: string]: Observable<string> } = {};

        snapshot.forEach(childSnapshot => {
          const data = childSnapshot.val(); // Valor do item
          const questaoId = data.tamQuestao; // ID da questão
          const resposta = data.resposta; // Resposta associada à questão

          if (!counts[questaoId]) {
            counts[questaoId] = [];
          }

          if (!questaoObservables[questaoId]) {
            questaoObservables[questaoId] = this.tamQuestaoService.obter(questaoId).pipe(
              map(questao => questao.questao)
            );
          }

          // Verifica se já existe a resposta no array de contagem para a questão
          const existingResponse = counts[questaoId].find(item => item.resposta === resposta);
          if (existingResponse) {
            existingResponse.count++;
          } else {
            counts[questaoId].push({ questao: '', resposta, count: 1 });
          }
        });

        // Combina os observables de busca das questões
        const questaoKeys = Object.keys(questaoObservables);
        const questoes$ = forkJoin(questaoKeys.map(key => questaoObservables[key].pipe(
          map(questao => ({ key, questao }))
        )));

        return questoes$.pipe(
          map(questoes => {
            questoes.forEach(({ key, questao }) => {
              counts[key].forEach(item => {
                item.questao = questao;
              });
            });
            return counts;
          })
        );
      })
    );
  }

  verificarSeRespondeu(sessaoKey: string, tamQuestao: string): Observable<string | null> {
  const questoesRef = ref(this.db, 'tamRespostas');
  const questoesQuery = query(questoesRef, orderByChild('sessaoKey'), equalTo(sessaoKey));

  return from(get(questoesQuery)).pipe(
    map(snapshot => {
      let respostaKey: string | null = null;
      snapshot.forEach(childSnapshot => {
        const data = childSnapshot.val();
        if (data.tamQuestao === tamQuestao) {
          respostaKey = childSnapshot.key || null;
          return true; // Interrompe o loop
        } else {
          return false
        }
      });
      return respostaKey; // Retorna a chave encontrada ou null
    })
  );
}

  atualizar(respostaKey: string, novaResposta: number): Observable<void> {
    const respostaRef = ref(this.db, `tamRespostas/${respostaKey}`);
    return from(update(respostaRef, { resposta: novaResposta, dataHora: new Date().getTime() }));
  }
}
