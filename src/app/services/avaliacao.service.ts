import { Injectable } from '@angular/core';
import { Database, equalTo, get, list, orderByChild, query, ref } from '@angular/fire/database';
import { from, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AvaliacaoService {

  private jaFoiParaAvaliacao = false;

  constructor(private db:Database) {}

  getJaFoiParaAvaliacao(): boolean {
    return this.jaFoiParaAvaliacao;
  }

  setJaFoiParaAvaliacao(valor: boolean): void {
    this.jaFoiParaAvaliacao = valor;
  }

  listarPorSessao(sessaoKey: string): Observable<any[]> {
    const avaliacoesRef = ref(this.db, 'avaliacoes');
    const avaliacoesQuery = query(avaliacoesRef, orderByChild('sessaoKey'), equalTo(sessaoKey));

    // Converte a Promise para um Observable
    return from(get(avaliacoesQuery)).pipe(
      map((snapshot) => {
        if (snapshot.exists()) {
          const avaliacoes: any[] = [];
          snapshot.forEach((childSnapshot) => {
            avaliacoes.push({ key: childSnapshot.key, ...childSnapshot.val() });
          });
          return avaliacoes;
        }
        return [];
      })
    );
  }
}
