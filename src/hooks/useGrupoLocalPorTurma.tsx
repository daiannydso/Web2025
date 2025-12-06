import { useEffect, useState } from "react";

function carregarGruposDoStorage(): Record<string, number[]> {
  try {
    const dados = localStorage.getItem("gruposLocais");
    return dados ? JSON.parse(dados) : {};
  } catch {
    return {};
  }
}

function salvarGruposNoStorage(grupos: Record<string, number[]>) {
  localStorage.setItem("gruposLocais", JSON.stringify(grupos));
}

export function useGrupoLocalPorTurma(codigoTurma: string) {
  const [grupo, setGrupo] = useState<number[]>([]);

  useEffect(() => {
    const grupos = carregarGruposDoStorage();
    setGrupo(grupos[codigoTurma] ?? []);
  }, [codigoTurma]);

  const adicionarAluno = (idAluno: number) => {
    setGrupo((atual) => {
      if (atual.includes(idAluno)) return atual;
      const novoGrupo = [...atual, idAluno];
      const grupos = carregarGruposDoStorage();
      grupos[codigoTurma] = novoGrupo;
      salvarGruposNoStorage(grupos);
      return novoGrupo;
    });
  };

  const removerAluno = (idAluno: number) => {
    setGrupo((atual) => {
      const novoGrupo = atual.filter((id) => id !== idAluno);
      const grupos = carregarGruposDoStorage();
      grupos[codigoTurma] = novoGrupo;
      salvarGruposNoStorage(grupos);
      return novoGrupo;
    });
  };

  return {
    grupo,
    adicionarAluno,
    removerAluno
  };
}
