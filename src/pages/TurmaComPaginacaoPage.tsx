import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useRecuperarTurmaPorId from "../hooks/useRecuperarTurmaPorId";
import useRecuperarInscricoesComPaginacao from "../hooks/useRecuperarInscricoesComPaginacao";
import type { Inscricao } from "../interfaces/Inscricao";
import dayjs from "dayjs";
import Paginacao from "../components/Paginacao";

const TurmaComPaginacaoPage = () => {
  const [pagina, setPagina] = useState(0);
  const tamanho = 5;

  const { id } = useParams();
  const turmaId = Number(id);

  useEffect(() => {
    setPagina(0);
  }, [turmaId]);

  const {
    data: turma,
    isPending: recuperandoTurma,
    error: errorRecuperarTurma,
  } = useRecuperarTurmaPorId(turmaId);

  const {
    data: resultadoPaginado,
    isPending: recuperandoInscricoesComPaginacao,
    error: errorRecuperarInscricoesComPaginacao,
  } = useRecuperarInscricoesComPaginacao(turmaId, pagina, tamanho);

  const tratarPaginacao = (novaPagina: number) => {
    setPagina(novaPagina);
  };

  if (errorRecuperarTurma) throw errorRecuperarTurma;
  if (errorRecuperarInscricoesComPaginacao)
    throw errorRecuperarInscricoesComPaginacao;

  if (recuperandoTurma || recuperandoInscricoesComPaginacao)
    return <p>Recuperando dados...</p>;

  const inscricoes: Inscricao[] = resultadoPaginado.itens ?? [];
  
  const totalDePaginas: number =
    resultadoPaginado.totalDePaginas ?? resultadoPaginado.totalDePaginas ?? 1;

  return (
    <>
      <div className="row">
        <div className="row">
          <div className="row">
            <div className="col-lg-6">
              <div className="row">
                <div className="col-lg-5 col-4 fw-bold mb-1">
                  Código da Turma
                </div>
                <div className="col-lg-7 col-8">{turma.codigo}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">
                  Código da Disciplina
                </div>
                <div className="col-lg-7 col-8">{turma.disciplina.codigo}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">Nome</div>
                <div className="col-lg-7 col-8">{turma.disciplina.nome}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">Ano</div>
                <div className="col-lg-7 col-8">
                  {dayjs(turma.ano).format("YYYY")}
                </div>
                <div className="col-lg-5 col-4 fw-bold mb-1">Período</div>
                <div className="col-lg-7 col-8">{turma.periodo}</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row">
                <div className="col-lg-5 col-4 fw-bold mb-1">Carga Horária</div>
                <div className="col-lg-7 col-8">
                  {turma.disciplina.cargaHoraria}
                </div>
                <div className="col-lg-5 col-4 fw-bold mb-1">Dia da semana</div>
                <div className="col-lg-7 col-8">{turma.diaDaSemana}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">
                  Horário de Início
                </div>
                <div className="col-lg-7 col-8">{turma.horarioInicio}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">
                  Horário de Fim
                </div>
                <div className="col-lg-7 col-8">{turma.horarioFim}</div>
                <div className="col-lg-5 col-4 fw-bold mb-1">Professor</div>
                <div className="col-lg-7 col-8">{turma.professor.nome}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="row mt-4">
          <hr className="mt-1" />
          <div className="mb-1">
            <h6>Inscritos</h6>
          </div>
          <Paginacao
            pagina={pagina}
            totalDePaginas={totalDePaginas}
            tratarPaginacao={tratarPaginacao}
          />
        </div>
      </div>
    </>
  );
};
export default TurmaComPaginacaoPage;
