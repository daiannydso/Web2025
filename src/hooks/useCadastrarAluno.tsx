import { useMutation } from "@tanstack/react-query";
import type { Aluno } from "../interfaces/Aluno";
import { queryClient } from "../main";
import isErrorResponse from "../util/isErrorResponse";

const cadastrarAluno = async (aluno: Aluno) => {
  const response = await fetch("http://localhost:8080/alunos", {
    method: "POST",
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
    throw new Error("Erro ao cadastrar aluno. Status code: " + response.status);
  }

  return await response.json();
};

const useCadastrarAluno = () => {
  return useMutation({
    mutationFn: cadastrarAluno,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["alunos"],
        exact: false,
      });
    },
  });
};

export default useCadastrarAluno;
