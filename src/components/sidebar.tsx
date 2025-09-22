import { 
  BarChart3, 
  Building2, 
  FileText, 
  Home, 
  Settings, 
  Target, 
  Users,
  Plus,
  Bell,
  PlusCircle
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'setores', label: 'Setores', icon: Building2 },
  { id: 'metricas', label: 'Métricas', icon: Target },
  { id: 'relatorios', label: 'Relatórios', icon: FileText },
  { id: 'usuarios', label: 'Usuários', icon: Users },
];

const acaoRapida = [
  { id: 'nova-metrica', label: 'Nova Métrica', icon: PlusCircle },
  { id: 'gerar-relatorio', label: 'Gerar Relatório', icon: FileText },
  { id: 'configurar-alertas', label: 'Configurar Alertas', icon: Bell },
];

const configuracao = [
  { id: 'configuracoes', label: 'Configurações', icon: Settings },
];

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  return (
    <div className="w-64 bg-[#2563eb] h-screen flex flex-col">
      <div className="p-6 border-b border-[#1d4ed8]">
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-8 w-8 text-white" />
          <h1 className="text-xl text-white">AERA</h1>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-6">
        {/* Menu Principal */}
        <div>
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-white text-[#2563eb]' 
                        : 'text-white hover:bg-[#1d4ed8]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Ações Rápidas */}
        <div>
          <div className="px-4 py-2">
            <h3 className="text-xs font-medium text-blue-200 uppercase tracking-wide">
              Ações Rápidas
            </h3>
          </div>
          <ul className="space-y-2">
            {acaoRapida.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-white text-[#2563eb]' 
                        : 'text-white hover:bg-[#1d4ed8]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Configurações */}
        <div className="mt-auto">
          <ul className="space-y-2">
            {configuracao.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-white text-[#2563eb]' 
                        : 'text-white hover:bg-[#1d4ed8]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
}