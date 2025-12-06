import type { Aluno } from "./Aluno";
import type { Turma } from "./Turma";

export interface Inscricao {
  id: number;
  dataCadastro: Date;
  aluno: Aluno;
  turma: Turma;
  notaFinal: number;
  notaVS: number;
  presencaSuficiente: boolean;
}
