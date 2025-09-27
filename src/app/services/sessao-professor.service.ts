import { Injectable } from '@angular/core';
import { Database, get, list, push, ref, remove, set } from '@angular/fire/database';
import { BehaviorSubject, catchError, forkJoin, from, map, Observable, of, switchMap, throwError } from 'rxjs';
import { SessaoProfessor } from '../models/sessaoProfessor';
import { InteracaoService } from './interacao.service';
import * as math from 'mathjs';

@Injectable({
  providedIn: 'root'
})
export class SessaoProfessorService {

  constructor(private db:Database, private interacaoService: InteracaoService) { }

  private sessaoKeySubject = new BehaviorSubject<string | null>(null);

  setSessaoKey(key: string | null) {
    this.sessaoKeySubject.next(key);
  }

  getSessaoKey() {
    return this.sessaoKeySubject.asObservable();
  }

  obter(key: string): Observable<SessaoProfessor> {
    const recordRef = ref(this.db, `sessoesProfessores/${key}`);

    return from(get(recordRef)).pipe(
      map(snapshot => {
        if (snapshot.exists()) {
          return snapshot.val() as SessaoProfessor;
        } else {
          throw new Error('Registro não encontrado');
        }
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  inserir(sessao: SessaoProfessor){

    const refSessaoProfessor = ref(this.db, 'sessoesProfessores');

    return push(refSessaoProfessor, {
        aceiteTermos: sessao.aceiteTermos,
        primeiroUso: sessao.primeiroUso,
        acertos: sessao.acertos,
        dataHoraInicio: sessao.dataHoraInicio
    })

  }

  // Excluir uma sessão
  excluir(key: string){
    const itemRef = ref(this.db, `sessoesProfessores/${key}`); // Referência ao item pela chave
    return remove(itemRef)
  }

   // Listar todas as sessões realizadas
   listar(){
    const sessaoRef = ref(this.db, 'sessoesProfessores');

    return list(sessaoRef).pipe(
      map((sessoes) => {
        // Para cada snapshot, obtenha a chave e o valor associado
        return sessoes.map((sessao) => {
          const data = sessao.snapshot.val(); // Valor do item
          const key = sessao.snapshot.key; // Chave do item
          return { ...data, key }; // Adiciona a chave ao objeto
        });
      })
    );

  };

  // Editar uma sessao
  editar(key: string, sessao: SessaoProfessor){
    const sessaoRef = ref(this.db, 'sessoesProfessores/' + key);
    return set(sessaoRef, sessao);
  }

  contarSessoesSemInteracoes(): Observable<number> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');
    const interacoesRef = ref(this.db, 'interacoes');

    return list(sessoesRef).pipe(
      // Obtenha todas as sessões
      map(sessoes =>
        sessoes.map(sessao => ({
          key: sessao.snapshot.key,
          data: sessao.snapshot.val()
        }))
      ),
      switchMap(sessoes =>
        list(interacoesRef).pipe(
          // Obtenha todas as interações
          map(interacoes =>
            interacoes.map(interacao => interacao.snapshot.val().sessaoKey)
          ),
          map(interacoesKeys => {
            // Filtre as sessões que não possuem interações
            const sessoesSemInteracoes = sessoes.filter(
              sessao => !interacoesKeys.includes(sessao.key)
            );
            return sessoesSemInteracoes.length; // Retorna o número de sessões sem interações
          })
        )
      )
    );
  }

  contarSessoesSemTamRespostas(): Observable<number> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');
    const tamRespostasRef = ref(this.db, 'tamRespostas');

    return list(sessoesRef).pipe(
      // Obtenha todas as sessões
      map(sessoes =>
        sessoes.map(sessao => ({
          key: sessao.snapshot.key, // Pega a chave de cada sessão
          data: sessao.snapshot.val()
        }))
      ),
      switchMap(sessoes =>
        list(tamRespostasRef).pipe(
          // Obtenha todas as respostas TAM
          map(tamRespostas =>
            tamRespostas.map(resposta => resposta.snapshot.val().sessaoKey)
          ),
          map(tamRespostasKeys => {
            // Filtre as sessões que não possuem respostas TAM
            const sessoesSemTamRespostas = sessoes.filter(
              sessao => !tamRespostasKeys.includes(sessao.key)
            );
            return sessoesSemTamRespostas.length; // Retorna o número de sessões sem respostas TAM
          })
        )
      )
    );
  }

  encontrarDataComMaisSessoes(): Observable<string> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');

    return list(sessoesRef).pipe(
      map(sessoes =>
        sessoes.map(sessao => {
          const dataHoraInicio = sessao.snapshot.val().dataHoraInicio;
          const date = new Date(dataHoraInicio);
          const apenasData = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
          return apenasData;
        })
      ),
      map(dates => {
        // Cria um mapa de contagem de ocorrências de cada data
        const contagemDatas = dates.reduce((acc, date) => {
          acc[date] = (acc[date] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        // Encontra a data com mais sessões
        const dataMaisFrequente = Object.keys(contagemDatas).reduce((a, b) =>
          contagemDatas[a] > contagemDatas[b] ? a : b
        );

        return dataMaisFrequente; // Retorna a data mais frequente
      })
    );
  }

  contarSessoesVazias(): Observable<number> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');
    const interacoesRef = ref(this.db, 'interacoes');
    const tamRespostasRef = ref(this.db, 'tamRespostas');
    const avaliacoesRef = ref(this.db, 'avaliacoes');

    return list(sessoesRef).pipe(
      map(sessoes =>
        sessoes.map(sessao => sessao.snapshot.key) // Obter todas as chaves de sessões
      ),
      switchMap(sessaoKeys =>
        list(interacoesRef).pipe(
          map(interacoes =>
            interacoes.map(interacao => interacao.snapshot.val().sessaoKey) // Obter chaves de sessões de interações
          ),
          switchMap(interacoesKeys =>
            list(tamRespostasRef).pipe(
              map(tamRespostas =>
                tamRespostas.map(resposta => resposta.snapshot.key) // Obter chaves de sessões de TAM respostas
              ),
              switchMap(tamRespostasKeys =>
                list(avaliacoesRef).pipe(
                  map(avaliacoes =>
                    avaliacoes.map(avaliacao => avaliacao.snapshot.key) // Obter chaves de sessões de avaliações
                  ),
                  map(avaliacoesKeys => {
                    // Filtrar as sessões que não possuem interações, TAM respostas nem avaliações
                    const sessoesVazias = sessaoKeys.filter(
                      key =>
                        !interacoesKeys.includes(key) &&
                        !tamRespostasKeys.includes(key) &&
                        !avaliacoesKeys.includes(key)
                    );
                    return sessoesVazias.length;
                  })
                )
              )
            )
          )
        )
      )
    );
  }

  contarSessoesPrimeiroUso(): Observable<number> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');

    return from(get(sessoesRef)).pipe(
      map(snapshot => {
        if (snapshot.exists()) {
          const sessoes = snapshot.val();
          const numeroSessoesPrimeiroUso = Object.values(sessoes)
            .filter(sessao => {
              return (sessao as SessaoProfessor).primeiroUso === true;
            })
            .length;
          return numeroSessoesPrimeiroUso;
        } else {
          return 0;
        }
      })
    );
  }

  listarSessoesAgrupadasPorData(): Observable<{ data: string; numeroSessoes: number }[]> {
    const sessoesRef = ref(this.db, 'sessoesProfessores');

    return list(sessoesRef).pipe(
      map((sessoes) =>
        sessoes.map((sessao) => {
          const data = sessao.snapshot.val();
          const dataHoraInicio = data.dataHoraInicio;
          const date = new Date(dataHoraInicio);
          const apenasData = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1)
            .toString()
            .padStart(2, '0')}/${date.getFullYear()}`;
          return apenasData;
        })
      ),
      map((datas) => {
        const agrupadoPorData = datas.reduce((acc, data) => {
          acc[data] = (acc[data] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        return Object.keys(agrupadoPorData).map((data) => ({
          data,
          numeroSessoes: agrupadoPorData[data]
        }));
      })
    );
  }

  calcularMetricasDeInteracoesPorSessao(): Observable<{ media: number, desvioPadrao: number, maximo: number, minimo: number, maximoSessaoKey: string}> {
    return this.listar().pipe(
      switchMap(sessoes => {
        return forkJoin(
          sessoes.map(sessao => {
            if (!sessao.key) {
              console.error('Sessão sem chave:', sessao);
              return of({ key: sessao.key, contagem: 0 }); // Retorna um Observable com a contagem 0 e chave nula
            }
            return this.interacaoService.contarInteracoesPorSessao(sessao.key)
              .pipe(
                map(contagem => ({ key: sessao.key, contagem }))
              );
          })
        );
      }),
      map(contagens => {
        const totalInteracoes = contagens.reduce((total, item) => total + item.contagem, 0);
        const totalSessoes = contagens.length;

        const media = totalInteracoes / totalSessoes;
        const desvioPadraoMath = math.std(contagens.map(item => item.contagem)); // Calcula o desvio padrão
        const maximo = Math.max(...contagens.map(item => item.contagem));
        const minimo = Math.min(...contagens.map(item => item.contagem));

        const sessaoMaximaObj = contagens.find(item => item.contagem === maximo) || null;
        const maximoSessaoKey = sessaoMaximaObj ? sessaoMaximaObj.key : null;

        let desvioPadrao = 0;

        if (typeof desvioPadraoMath === 'bigint') {
          desvioPadrao = Number(desvioPadraoMath); // Converte para number
        } else if (Array.isArray(desvioPadraoMath)) {
          desvioPadrao = Number(desvioPadraoMath[0]);
        } else {
          desvioPadrao = desvioPadraoMath;
        }

        return { media, desvioPadrao, maximo, minimo, maximoSessaoKey };
      })
    );
  }


}
