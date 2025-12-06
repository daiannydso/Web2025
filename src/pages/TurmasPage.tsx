import { Outlet, useNavigate, useParams } from "react-router-dom";
import useRecuperarTurmas from "../hooks/useRecuperarTurmas";
import ComboBoxDeTurmas from "../components/ComboBoxDeTurmas";

const TurmasPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: turmas,
    isPending: recuperandoTurmas,
    error: errorRecuperarTurmas,
  } = useRecuperarTurmas();

  if (errorRecuperarTurmas) throw errorRecuperarTurmas;

  const aoSelecionarTurma = (idTurma: number) => {
    navigate(`${idTurma}`);
  };

  return (
    <>
      <h5>Lista de Turmas</h5>
      <hr className="mt-1" />

      <div className="row">
        <h6 className="col-lg-1 pt-1 ps-5">Turma</h6>
        <div className="col-lg-10">
          {recuperandoTurmas && <p>Carregando turmas...</p>}
          {!recuperandoTurmas && (
            <ComboBoxDeTurmas
              turmas={turmas}
              turmaSelecionadaId={id ? Number(id) : null}
              aoSelecionarTurma={aoSelecionarTurma}
            />
          )}
        </div>
      </div>
      <div className="row">
        <div>
          {id ? (
            <Outlet />
          ) : (
            <div className="row">
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TurmasPage;
