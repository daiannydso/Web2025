import { useQuery } from "@tanstack/react-query";

const recuperarInscricoes = async (id: number) => {
  const response = await fetch(
    "http://localhost:8080/turmas/" + id + "/inscricoes"
  );
  if (!response.ok) {
    throw new Error(
      "Ocorreu um erro ao recuperar as inscricoes da turma com id = " +
        id +
        ". Status code: " +
        response.status
    );
  }
  return await response.json();
};

const useRecuperarInscricoes = (id: number) => {
  return useQuery({
    queryKey: ["inscricoes", id],
    queryFn: () => recuperarInscricoes(id),
    staleTime: 10_000,
  });
};
export default useRecuperarInscricoes;
