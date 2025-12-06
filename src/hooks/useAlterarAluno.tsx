import { useMutation } from "@tanstack/react-query";
import type { Aluno } from "../interfaces/Aluno";
import { queryClient } from "../main";
import isErrorResponse from "../util/isErrorResponse";

const alterarAluno = async (aluno: Aluno) => {
  const response = await fetch(`http://localhost:8080/alunos/${aluno.id}`, {
    method: "PUT",
    headers: {
      "Content-type": "Application/json",
    },
    body: JSON.stringify(aluno),
  });

  if (!response.ok) {
    const error: any = await response.json();
    if (isErrorResponse(error)) {
      throw error;
    }
    throw new Error("Erro ao alterar aluno. Status code: " + response.status);
  }

  return await response.json();
};

const useAlterarAluno = () => {
  return useMutation({
    mutationFn: alterarAluno,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["alunos"],
        exact: false,
      });
    },
  });
};

export default useAlterarAluno;
