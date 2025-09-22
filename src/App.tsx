import { useState } from "react";
import { Login } from "./components/login";
import { Sidebar } from "./components/sidebar";
import { Header } from "./components/header";
import { Dashboard } from "./components/dashboard";
import { Setores } from "./components/setores";
import { Metricas } from "./components/metricas";
import { Relatorios } from "./components/relatorios";
import { Usuarios } from "./components/usuarios";
import { Configuracoes } from "./components/configuracoes";
import { NovaMetrica } from "./components/nova-metrica";
import { GerarRelatorio } from "./components/gerar-relatorio";
import { ConfigurarAlertas } from "./components/configurar-alertas";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "setores":
        return <Setores />;
      case "metricas":
        return <Metricas />;
      case "relatorios":
        return <Relatorios />;
      case "usuarios":
        return <Usuarios />;
      case "configuracoes":
        return <Configuracoes />;
      case "nova-metrica":
        return <NovaMetrica />;
      case "gerar-relatorio":
        return <GerarRelatorio />;
      case "configurar-alertas":
        return <ConfigurarAlertas />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-gray-50">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
}