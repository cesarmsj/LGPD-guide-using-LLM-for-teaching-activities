import { Injectable } from '@angular/core';
import { Database, equalTo, get, list, orderByChild, push, query, ref } from '@angular/fire/database';
import { from, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InteracaoService {
  constructor(private db: Database) {}

  // Registrar nova interação
  inserir(
    ...args: (string | number | boolean | undefined)[]
  ) {
    const [sessaoKey, dataHora, questaoKey, mensagemProfessor, respostaLLM, primeiraInteracao, alternativaMarcada, marcouAlternativaCorreta] = args;

    const refInteracoes = ref(this.db, 'interacoes');

    const objetoParaPush: any = {
      sessaoKey,
      dataHora,
      questaoKey,
      mensagemProfessor,
      respostaLLM,
      ...(primeiraInteracao !== undefined && { primeiraInteracao }),
      ...(alternativaMarcada !== undefined && { alternativaMarcada }),
      ...(marcouAlternativaCorreta !== undefined && { marcouAlternativaCorreta }),
    };

    return push(refInteracoes, objetoParaPush);
  }

  // Listar todas interações
  listar() {
    const interacoesRef = ref(this.db, 'interacoes');
    return list(interacoesRef).pipe(
      map((interacoes) => {
        // Para cada snapshot, obtenha a chave e o valor associado
        return interacoes.map((interacao) => {
          const data = interacao.snapshot.val(); // Valor do item
          const key = interacao.snapshot.key; // Chave do item
          return { ...data, key }; // Adiciona a chave ao objeto
        });
      })
    );
  }

  listarPorSessao(sessaoKey: string): Observable<any[]> {
    const interacoesRef = ref(this.db, 'interacoes');
    const interacoesQuery = query(interacoesRef, orderByChild('sessaoKey'), equalTo(sessaoKey));

    return from(get(interacoesQuery)).pipe(
      map((snapshot) => {
        // Aqui, vamos tipar o snapshot como qualquer objeto que contém as interações
        if (snapshot.exists()) {
          const interacoes: { [key: string]: any } = snapshot.val();
          return Object.keys(interacoes).map((key) => ({ ...interacoes[key], key }));
        } else {
          return [];
        }
      })
    );
  }

  contarInteracoesPorSessao(sessaoKey: string): Observable<number> {
    const interacoesRef = ref(this.db, 'interacoes');
    const interacoesQuery = query(interacoesRef, orderByChild('sessaoKey'), equalTo(sessaoKey));

    return from(get(interacoesQuery)).pipe(
      map((snapshot) => {
        if (snapshot.exists()) {
          // Retorna o tamanho do objeto que representa as interações
          return Object.keys(snapshot.val()).length;
        } else {
          return 0;
        }
      })
    );
  }

}
