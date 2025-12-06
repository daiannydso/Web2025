import type { ChangeEvent } from "react";

interface Props {
  tratarPesquisa: (nome: string) => void;
  valor: string;
}

const Pesquisa = ({ tratarPesquisa, valor }: Props) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    tratarPesquisa(event.target.value);
  };

  return (
    <input
      placeholder="Pesquisa: informe o código da turma"
      onChange={handleChange}
      value={valor}
      type="text"
      className="form-control form-control-sm mb-3"
    />
  );
};
export default Pesquisa;
