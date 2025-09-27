export interface Interacao {
  key: string;
  sessaoKey: string | null;
  questaoKey: string;
  dataHora: number;
  marcouAlternativaCorreta: boolean;
  primeiraInteracao: boolean;
  mensagemProfessor: string;
  respostaLLM: string;
  [key: string]: any;
}
