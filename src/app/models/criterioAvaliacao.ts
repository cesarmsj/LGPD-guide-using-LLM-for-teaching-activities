export interface CriterioDeAvaliacao {
  titulo: string;
  descricao: string;
  estrelasAtivas: number;
}

export interface Avaliacao {
  sessaoKey: string;
  questaoKey: string;
  criterio: string;
  estrelas: number;

}
