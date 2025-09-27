import { Injectable } from '@angular/core';
import { Database, equalTo, get, orderByChild, update, push, query, ref } from '@angular/fire/database';
import { Avaliacao } from '@lgpd-para-professores/models/criterioAvaliacao';
import { Observable, from, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QuestaoAvaliacaoService {
  constructor(private db: Database) {}

  // Registrar nova interação
  inserir(...args: (string | number | boolean | string)[]) {

    const [sessaoKey, dataHora, questaoKey, criterio, estrelas] = args;

    const refInteracoes = ref(this.db, 'avaliacoes');

    const objetoParaPush: any = {
      sessaoKey,
      dataHora,
      questaoKey,
      criterio,
      estrelas,
    };

    return push(refInteracoes, objetoParaPush);
  }

  verificarSeRespondeu(
    sessaoKey: string,
    questaoKey: string,
    criterio: string,
  ): Observable<string | null> {
    const avaliacoesRef = ref(this.db, 'avaliacoes');
    const avaliacoesQuery = query(
      avaliacoesRef,
      orderByChild('sessaoKey'),
      equalTo(sessaoKey)
    );

    return from(get(avaliacoesQuery)).pipe(
      map((snapshot) => {
        let avaliacaoKey: string | null = null;
        snapshot.forEach((childSnapshot) => {

          const data = childSnapshot.val();
          if (data.questaoKey === questaoKey && data.criterio === criterio) {
            avaliacaoKey = childSnapshot.key || null;
            return true;
          } else {
            return false;
          }
        });
        return avaliacaoKey;
      })
    );
  }

  atualizar(avaliacaoKey: string, estrelas: number): Observable<void> {
    const respostaRef = ref(this.db, `avaliacoes/${avaliacaoKey}`);
    return from(
      update(respostaRef, {
        estrelas,
        dataHora: new Date().getTime(),
      })
    );
  }

  verificarEstrelas(
  sessaoKey: string,
  questaoKey: string,
  criterio: string,
): Observable<string | number | null> {
  const avaliacoesRef = ref(this.db, 'avaliacoes');
  const avaliacoesQuery = query(
    avaliacoesRef,
    orderByChild('sessaoKey'),
    equalTo(sessaoKey)
  );

  return from(get(avaliacoesQuery)).pipe(
    map((snapshot) => {
      const valores = snapshot.val() as { [key: string]: Avaliacao };
      if (valores) {
        const result = Object.values(valores).find((childSnapshot: any) => {
          return (
            childSnapshot.questaoKey === questaoKey &&
            childSnapshot.criterio === criterio
          );
        });
        return result ? result.estrelas : 0;
      }
      return 0; // Retorna 0 se não houver dados
    })
  );
}
}
