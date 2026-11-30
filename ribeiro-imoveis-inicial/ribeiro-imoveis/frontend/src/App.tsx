import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

const modules = [
  { path: "imoveis", title: "Imóveis", description: "Cadastro, disponibilidade, proprietários e documentação." },
  { path: "clientes", title: "Clientes", description: "Cadastro e relacionamento com proprietários, locatários e pretendentes." },
  { path: "contratos", title: "Contratos", description: "Gestão de contratos, vigências, reajustes e documentos." },
  { path: "agendamentos", title: "Agendamentos", description: "Agenda de visitas, responsáveis e disponibilidade." },
  { path: "financeiro", title: "Financeiro", description: "Receitas, despesas, vencimentos e conciliação interna." },
  { path: "relatorios", title: "Relatórios", description: "Indicadores administrativos e relatórios gerenciais." },
  { path: "processos", title: "Processos de locação", description: "Acompanhamento das fases, tarefas, prazos e ocorrências." },
  { path: "usuarios", title: "Usuários e permissões", description: "Contas individuais, departamentos e controle de acesso." },
  { path: "configuracoes", title: "Configurações", description: "Parâmetros operacionais, calendário e preferências do sistema." },
  { path: "ribeiro-ia", title: "Ribeiro IA", description: "Assistente interno com acesso controlado aos dados da imobiliária." },
];

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        {modules.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<ModulePage title={item.title} description={item.description} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
