import { useParams } from "react-router-dom";
import useRecuperarInscricoes from "../hooks/useRecuperarInscricoes";
import useRecuperarTurmaPorId from "../hooks/useRecuperarTurmaPorId";

const TurmaPage = () => {
  const { id } = useParams();
  const turmaId = Number(id);

  const {
    data: turma,
    isPending: recuperandoTurma,
    error: errorRecuperarTurma,
  } = useRecuperarTurmaPorId(turmaId);

  const {
    data: inscricoes,
    isPending: recuperandoInscricoes,
    error: errorRecuperarInscricoes,
  } = useRecuperarInscricoes(turmaId);

  if (errorRecuperarTurma) throw errorRecuperarTurma;
  if (errorRecuperarInscricoes) throw errorRecuperarInscricoes;

  if (recuperandoTurma || recuperandoInscricoes)
    return <p>Recuperando dados...</p>;

  return (
    <>
      <div className="row">
        <div className="row mb-5">
          Tabela de Inscrições
        </div>
      </div>
    </>
  );
};
export default TurmaPage;
