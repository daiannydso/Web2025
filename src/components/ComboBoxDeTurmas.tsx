import type { ChangeEvent } from "react";
import type { Turma } from "../interfaces/Turma";

interface Props {
  turmas: Turma[];
  turmaSelecionadaId?: number | null;
  aoSelecionarTurma: (id: number) => void;
}

const ComboBoxDeTurmas = ({
  turmas,
  turmaSelecionadaId,
  aoSelecionarTurma,
}: Props) => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const valor = event.target.value;
    if (valor) aoSelecionarTurma(Number(valor));
  };

  return (
    <select
      className="form-select form-select-sm mb-3"
      value={turmaSelecionadaId ?? ""}
      onChange={handleChange}
    >
      <option value="">Selecione uma turma...</option>
      {turmas.map((turma) => (
        <option key={turma.id} value={turma.id}>
          {turma.codigo}
        </option>
      ))}
    </select>
  );
};

export default ComboBoxDeTurmas;
