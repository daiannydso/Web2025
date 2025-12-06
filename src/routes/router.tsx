import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AlunosPage from "../pages/AlunosPage";
import CadastrarAlunoPage from "../pages/CadastrarAlunoPage";
import TurmasPage from "../pages/TurmasPage";
import TurmaPage from "../pages/TurmaPage.tsx";
import AlunoPage from "../pages/AlunoPage";
import LoginPage from "../pages/LoginPage";

import Layout from "./Layout";
import PrivateRoutes from "./PrivateRoutes";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "listar-alunos", element: <AlunosPage /> },
      { path: "alunos/:id", element: <AlunoPage /> },
      {
        path: "listar-turmas",
        element: <TurmasPage />,
        children: [{ path: ":id", element: <TurmaPage /> }],
      },
      { path: "login", element: <LoginPage /> },
    ],
  },

  {
    path: "/",
    element: <PrivateRoutes />,
    errorElement: <ErrorPage />,
    children: [{ path: "cadastrar-aluno", element: <CadastrarAlunoPage /> }],
  },
]);
export default router;
