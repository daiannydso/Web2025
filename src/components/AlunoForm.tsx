import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import type { Aluno } from "../interfaces/Aluno";
import useCadastrarAluno from "../hooks/useCadastrarAluno";
import useAlterarAluno from "../hooks/useAlterarAluno";
import useAlunoStore from "../store/AlunoStore";
import databaseCancel from "../assets/skin/multiply.png";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

//interface FormAluno {
//  nome: string;
//  dataNascimento: string;
//  dataMatricula: string;
//  curso: string;
//  endereco: string;
//  telefone: string;
//  email: string;
//  cpf: string;
//}

const schema = z.object({
  nome: z.string().nonempty({ message: "O 'nome' deve ser informado." }),
  dataNascimento: z.string(),
  dataMatricula: z.string(),
  curso: z.string().nonempty({ message: "O 'curso' deve ser informado." }),
  endereco: z
    .string()
    .nonempty({ message: "O 'endereco' deve ser informado." }),
  telefone: z
    .string()
    .nonempty({ message: "O 'telefone' deve ser informado." }),
  email: z.string(),
  cpf: z.string().nonempty({ message: "O 'cpf' deve ser informado." }),
});

type FormAluno = z.infer<typeof schema>;

const AlunoForm = () => {
  const navigate = useNavigate();
  const alunoSelecionado = useAlunoStore((s) => s.alunoSelecionado);
  const setMensagem = useAlunoStore((s) => s.setMensagem);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormAluno>({ resolver: zodResolver(schema) });
  const { mutate: cadastrarAluno, error: errorCadastrarAluno } =
    useCadastrarAluno();
  const { mutate: alterarAluno, error: errorAlterarAluno } = useAlterarAluno();

  const inicializaForm = () => {
    if (alunoSelecionado.id) {
      setValue("nome", alunoSelecionado.nome);
      setValue(
        "dataNascimento",
        dayjs(alunoSelecionado.dataNascimento).format("YYYY-MM-DD")
      );
      setValue(
        "dataMatricula",
        dayjs(alunoSelecionado.dataMatricula).format("YYYY-MM-DD")
      );
      setValue("curso", alunoSelecionado.curso);
      setValue("endereco", alunoSelecionado.endereco);
      setValue("telefone", alunoSelecionado.telefone);
      setValue("email", alunoSelecionado.email);
      setValue("cpf", alunoSelecionado.cpf);
    } else {
      reset();
    }
  };

  useEffect(() => {
    inicializaForm();
  }, [alunoSelecionado]);

  const submit = ({
    nome,
    dataNascimento,
    dataMatricula,
    curso,
    endereco,
    telefone,
    email,
    cpf,
  }: FormAluno) => {
    const aluno: Aluno = {
      nome,
      dataNascimento: new Date(dataNascimento),
      dataMatricula: new Date(dataMatricula),
      curso,
      endereco,
      telefone,
      email,
      cpf,
    };

    if (alunoSelecionado.id) {
      aluno.id = alunoSelecionado.id;
      alterarAluno(aluno, {
        onSuccess: (alterado) => {
          setMensagem("Aluno alterado com sucesso!");
          navigate("/alunos/" + alterado.id);
        },
      });
    } else {
      cadastrarAluno(aluno, {
        onSuccess: (cadastrado) => {
          setMensagem("Aluno cadastrado com sucesso!");
          navigate("/alunos/" + cadastrado.id);
        },
      });
    }
  };

  if (errorCadastrarAluno) throw errorCadastrarAluno;
  if (errorAlterarAluno) throw errorAlterarAluno;

  return (
    <form onSubmit={handleSubmit(submit)}>
      {/* Campos do aluno */}
      <div className="row mb-1">
        <label className="col-lg-2">Nome*</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("nome")}
            type="text"
            id="nome"
          />
          {errors.nome && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginTop: "2px",
                marginBottom: "0px",
              }}
            >
              {errors.nome.message}
            </p>
          )}
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Data Nascimento</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("dataNascimento")}
            type="date"
          />
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Data Matrícula</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("dataMatricula")}
            type="date"
          />
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Curso*</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("curso")}
            type="text"
          />
          {errors.nome && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginTop: "2px",
                marginBottom: "0px",
              }}
            >
              {errors.nome.message}
            </p>
          )}
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Endereço*</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("endereco")}
            type="text"
          />
          {errors.nome && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginTop: "2px",
                marginBottom: "0px",
              }}
            >
              {errors.nome.message}
            </p>
          )}
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Telefone*</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("telefone")}
            type="text"
          />
          {errors.nome && (
            <p
              style={{
                color: "red",
                fontSize: "14px",
                marginTop: "2px",
                marginBottom: "0px",
              }}
            >
              {errors.nome.message}
            </p>
          )}
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">Email</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("email")}
            type="email"
          />
        </div>
      </div>

      <div className="row mb-1">
        <label className="col-lg-2">CPF</label>
        <div className="col-lg-3">
          <input
            className="form-control form-control-sm"
            {...register("cpf")}
            type="text"
          />
        </div>
      </div>
      <div className="row col-12 mt-4">
        <button type="submit" className="col-1 btn btn-info btn-sm me-3">
          {alunoSelecionado.id ? "Alterar" : "Cadastrar"}
        </button>
        <button
          onClick={() => inicializaForm()}
          type="button"
          className="col-1 btn btn-secondary btn-sm align-items-center"
        >
          <img src={databaseCancel} className="me-1" /> Cancelar
        </button>
      </div>
    </form>
  );
};

export default AlunoForm;
