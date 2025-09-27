export interface GuiaQuestao {
  key?: string;
  idGuiaQuestao?: number;
  questao: string;
  questaoResumida: string;
  alternativaA: string;
  alternativaB: string;
  alternativaC: string;
  alternativaD: string;
  alternativaCorreta: 'A' | 'B' | 'C' | 'D';
  imagem?: string | ArrayBuffer | null;
}
