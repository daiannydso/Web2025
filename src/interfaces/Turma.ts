import type { Professor } from "./Professor";
import type { Inscricao } from "./Inscricao";
import type { Disciplina } from "./Disciplina";

export interface Turma {
  id: number;
  codigo: string;
  ano: Date;
  periodo: number;
  diaDaSemana: string;
  horarioInicio: string;
  horarioFim: string;
  disciplina: Disciplina;
  professor: Professor;
  inscricoes: Inscricao[];
}
