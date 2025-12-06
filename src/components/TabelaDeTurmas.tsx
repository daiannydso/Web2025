import type { Turma } from "../interfaces/Turma";
import { NavLink } from "react-router-dom";

interface Props {
  turmas: Turma[];
}

const TabelaDeTurmas = ({ turmas }: Props) => {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover table-sm">
        <tbody>
          {turmas.map((turma) => (
            <tr key={turma.id}>
              <td className="text-center align-middle">
                <NavLink
                  to={turma.id.toString()}
                  className={({ isActive }) =>
                    `nav-link fw-bold navlink-turma ${isActive ? "active" : ""}`
                  }
                >
                  {turma.codigo}
                </NavLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default TabelaDeTurmas;
