import { Bell, User, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';

const notificacoes = [
  {
    id: 1,
    titulo: 'Meta atingida!',
    descricao: 'Setor de Vendas superou a meta em 15%',
    tempo: '2 min atrás',
    tipo: 'sucesso',
    lida: false
  },
  {
    id: 2,
    titulo: 'Alerta de Performance',
    descricao: 'Tempo de resposta do Suporte acima do limite',
    tempo: '15 min atrás',
    tipo: 'alerta',
    lida: false
  },
  {
    id: 3,
    titulo: 'Novo usuário cadastrado',
    descricao: 'Ana Silva foi adicionada ao sistema',
    tempo: '1 hora atrás',
    tipo: 'info',
    lida: true
  },
  {
    id: 4,
    titulo: 'Relatório disponível',
    descricao: 'Relatório mensal de Marketing foi gerado',
    tempo: '2 horas atrás',
    tipo: 'info',
    lida: true
  }
];

function getTipoIcon(tipo: string) {
  switch (tipo) {
    case 'sucesso':
      return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
    case 'alerta':
      return <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>;
    case 'erro':
      return <div className="w-2 h-2 bg-red-500 rounded-full"></div>;
    default:
      return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>;
  }
}

export function Header() {
  const notificacaosPendentes = notificacoes.filter(n => !n.lida).length;

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Área de busca */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar métricas, setores, relatórios..."
              className="pl-10 bg-gray-50 border-gray-200 rounded-lg"
            />
          </div>
        </div>

        {/* Área de notificações e perfil */}
        <div className="flex items-center space-x-4">
          {/* Notificações */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                {notificacaosPendentes > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 text-xs bg-red-500 hover:bg-red-500 p-0 flex items-center justify-center">
                    {notificacaosPendentes}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="p-4 border-b">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Notificações</h3>
                  {notificacaosPendentes > 0 && (
                    <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                      {notificacaosPendentes} novas
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="max-h-80 overflow-y-auto">
                {notificacoes.map((notificacao) => (
                  <div 
                    key={notificacao.id}
                    className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
                      !notificacao.lida ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {getTipoIcon(notificacao.tipo)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {notificacao.titulo}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {notificacao.descricao}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {notificacao.tempo}
                        </p>
                      </div>
                      {!notificacao.lida && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-3 border-t">
                <Button variant="ghost" size="sm" className="w-full text-[#2563eb]">
                  Ver todas as notificações
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Perfil do usuário */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-[#2563eb] text-white text-xs">
                    JS
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline text-sm">João Silva</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56" align="end">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-[#2563eb] text-white text-sm">
                      JS
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">João Silva</p>
                    <p className="text-xs text-gray-500">Administrador</p>
                  </div>
                </div>
                <hr />
                <div className="space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Meu Perfil
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Sair
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}