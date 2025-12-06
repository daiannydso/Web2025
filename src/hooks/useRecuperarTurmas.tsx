import { useQuery } from "@tanstack/react-query";

const recuperarTurmas = async (queryString: QueryString = {}) => {
  const params = new URLSearchParams();

  if (queryString.codigo) {
    params.append("codigo", queryString.codigo);
  }

  const response = await fetch(
    "http://localhost:8080/turmas" + (params.toString() ? `?${params}` : "")
  );
  if (!response.ok) {
    throw new Error(
      "Ocorreu um erro ao recuperar turmas. Status code: " + response.status
    );
  }
  return await response.json();
};

interface QueryString {
  codigo?: string;
}

const useRecuperarTurmas = (queryString?: QueryString) => {
  return useQuery({
    queryKey: ["turmas", queryString],
    queryFn: () => recuperarTurmas(queryString),
    staleTime: 10_000,
  });
};
export default useRecuperarTurmas;
