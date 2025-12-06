import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Inscricao } from "../interfaces/Inscricao";
import type { ResultadoPaginado } from "../interfaces/ResultadoPaginado";

const recuperarInscricoesComPaginacao = async (
  id: number,
  pagina: number,
  tamanho: number
): Promise<ResultadoPaginado<Inscricao>> => {
  const params = new URLSearchParams({
    pagina: pagina.toString(),
    tamanho: tamanho.toString(),
  });
  const response = await fetch(
    `http://localhost:8080/turmas/${id}/inscricoes/paginacao?${params}`
  );
  if (!response.ok) {
    throw new Error(
      `Ocorreu um erro ao recuperar as inscrições da turma com id=${id} (status ${response.status})`
    );
  }
  return await response.json();
};

const useRecuperarInscricoesComPaginacao = (
  id: number,
  pagina: number,
  tamanho: number
) => {
  return useQuery({
    queryKey: ["inscricoes", id, "paginacao", pagina, tamanho],
    queryFn: () => recuperarInscricoesComPaginacao(id, pagina, tamanho),
    placeholderData: keepPreviousData,
  });
};

export default useRecuperarInscricoesComPaginacao;
