import { useNavigate, useParams } from "react-router-dom";
import useRecuperarAlunoPorId from "../hooks/useRecuperarAlunoPorId";
import type { Aluno } from "../interfaces/Aluno";
import useAlunoStore from "../store/AlunoStore";

const AlunoPage = () => {
  const { id } = useParams();
  const alunoId = Number(id);;
  const setAlunoSelecionado = useAlunoStore((s) => s.setAlunoSelecionado);

  const navigate = useNavigate();

  const {
    data: aluno,
    isPending: recuperandoAluno,
    error: errorRecuperarAluno,
  } = useRecuperarAlunoPorId(alunoId);

  if (errorRecuperarAluno) throw errorRecuperarAluno;
  
  if (recuperandoAluno)
    return <p>Recuperando dados...</p>;

  const tratarEdicao = (aluno: Aluno) => {
    setAlunoSelecionado(aluno);
    navigate("/cadastrar-aluno");
  };

  return (
    <>
      <div className="row">
        <div className="row mb-5">
                <div className="col-lg-7 col-8">
                  {aluno.id}
                </div>
          <button onClick={() => tratarEdicao(aluno)}
                  className="btn btn-success btn-sm w-100" type="button">
            Editar
          </button>
        </div>
      </div>
    </>
  );
};
export default AlunoPage;
