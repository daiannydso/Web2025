import dayjs from "dayjs";
import type { Aluno } from "../interfaces/Aluno";
import { Link } from "react-router-dom";

interface Props {
  alunos: Aluno[];
}

const TabelaDeAlunos = ({ alunos }: Props) => {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped table-hover table-sm">
        <thead>
          <tr>
            <th className="text-center align-middle">Id</th>
            <th className="text-center align-middle">Nome</th>
            <th className="text-center align-middle">Data de Nascimento</th>
            <th className="text-center align-middle">Data de Matrícula</th>
            <th className="text-center align-middle">Curso</th>
            <th className="text-center align-middle">Endereço</th>
            <th className="text-center align-middle">Telefone</th>
            <th className="text-center align-middle">Email</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id}>
              <td className="text-center align-middle">
                <Link
                  className="fw-bold"
                  style={{ textDecoration: "none", color: "#0b0f86fa" }}
                  to={"/alunos/" + aluno.id}
                >
                  {aluno.id}
                </Link>
              </td>
              <td className="text-center align-middle">{aluno.nome}</td>
              <td className="text-center align-middle">
                {dayjs(aluno.dataNascimento).format("DD/MM/YYYY")}
              </td>
              <td className="text-center align-middle">
                {dayjs(aluno.dataMatricula).format("DD/MM/YYYY")}
              </td>
              <td className="text-center align-middle">{aluno.curso}</td>
              <td className="text-center align-middle">{aluno.endereco}</td>
              <td className="text-center align-middle">{aluno.telefone}</td>
              <td className="text-center align-middle">{aluno.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default TabelaDeAlunos;
