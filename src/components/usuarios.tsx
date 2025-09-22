import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Plus, Users, Shield, UserCheck, Edit, Trash2 } from 'lucide-react';

const usuariosData = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'joao@empresa.com',
    perfil: 'administrador',
    setor: 'TI',
    status: 'ativo',
    ultimoAcesso: '2024-01-30'
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@empresa.com',
    perfil: 'gestor',
    setor: 'Marketing',
    status: 'ativo',
    ultimoAcesso: '2024-01-29'
  },
  {
    id: 3,
    nome: 'Pedro Costa',
    email: 'pedro@empresa.com',
    perfil: 'equipe',
    setor: 'Suporte',
    status: 'ativo',
    ultimoAcesso: '2024-01-30'
  },
  {
    id: 4,
    nome: 'Ana Lima',
    email: 'ana@empresa.com',
    perfil: 'gestor',
    setor: 'Desenvolvimento',
    status: 'ativo',
    ultimoAcesso: '2024-01-28'
  },
  {
    id: 5,
    nome: 'Carlos Mendes',
    email: 'carlos@empresa.com',
    perfil: 'equipe',
    setor: 'RH',
    status: 'inativo',
    ultimoAcesso: '2024-01-15'
  }
];

const perfis = [
  { value: 'administrador', label: 'Administrador', description: 'Acesso total ao sistema' },
  { value: 'gestor', label: 'Gestor', description: 'Gerencia setor específico' },
  { value: 'equipe', label: 'Equipe', description: 'Acesso limitado às métricas' }
];

function getPerfilBadge(perfil: string) {
  switch (perfil) {
    case 'administrador':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Administrador</Badge>;
    case 'gestor':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Gestor</Badge>;
    case 'equipe':
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Equipe</Badge>;
    default:
      return <Badge>Usuário</Badge>;
  }
}

function getStatusBadge(status: string) {
  return status === 'ativo' 
    ? <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
    : <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inativo</Badge>;
}

function getInitials(nome: string) {
  return nome.split(' ').map(n => n[0]).join('').toUpperCase();
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-BR');
}

export function Usuarios() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [novoUsuario, setNovoUsuario] = useState({
    nome: '',
    email: '',
    perfil: '',
    setor: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Novo usuário:', novoUsuario);
    setIsDialogOpen(false);
    setNovoUsuario({ nome: '', email: '', perfil: '', setor: '' });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Usuários e Permissões</h1>
          <p className="text-gray-600">Gerencie usuários e suas permissões no sistema</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
              <Plus className="h-4 w-4 mr-2" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Usuário</DialogTitle>
              <DialogDescription>
                Adicione um novo usuário ao sistema
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={novoUsuario.nome}
                  onChange={(e) => setNovoUsuario({ ...novoUsuario, nome: e.target.value })}
                  placeholder="Nome do usuário"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={novoUsuario.email}
                  onChange={(e) => setNovoUsuario({ ...novoUsuario, email: e.target.value })}
                  placeholder="usuario@empresa.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="perfil">Perfil de Acesso</Label>
                <Select onValueChange={(value) => setNovoUsuario({ ...novoUsuario, perfil: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um perfil" />
                  </SelectTrigger>
                  <SelectContent>
                    {perfis.map((perfil) => (
                      <SelectItem key={perfil.value} value={perfil.value}>
                        <div>
                          <div>{perfil.label}</div>
                          <div className="text-xs text-gray-500">{perfil.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="setor">Setor</Label>
                <Select onValueChange={(value) => setNovoUsuario({ ...novoUsuario, setor: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um setor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vendas">Vendas</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="suporte">Suporte</SelectItem>
                    <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                    <SelectItem value="rh">RH</SelectItem>
                    <SelectItem value="ti">TI</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                  Criar Usuário
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Usuários
            </CardTitle>
            <Users className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">5</div>
            <p className="text-xs text-gray-500">4 ativos, 1 inativo</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Administradores
            </CardTitle>
            <Shield className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">1</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Gestores
            </CardTitle>
            <UserCheck className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">2</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Equipe
            </CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">2</div>
          </CardContent>
        </Card>
      </div>

      {/* Permissões por Perfil */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Níveis de Permissão</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {perfis.map((perfil) => (
              <div key={perfil.value} className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  {getPerfilBadge(perfil.value)}
                </div>
                <h3 className="font-medium text-gray-900 mb-2">{perfil.label}</h3>
                <p className="text-sm text-gray-600 mb-3">{perfil.description}</p>
                <div className="space-y-2 text-sm">
                  {perfil.value === 'administrador' && (
                    <>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Acesso total ao sistema
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Gerenciar usuários
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Configurações do sistema
                      </div>
                    </>
                  )}
                  {perfil.value === 'gestor' && (
                    <>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Gerenciar setor
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Visualizar relatórios
                      </div>
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        Sem acesso de admin
                      </div>
                    </>
                  )}
                  {perfil.value === 'equipe' && (
                    <>
                      <div className="flex items-center gap-2 text-green-600">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        Visualizar métricas
                      </div>
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        Sem permissão de edição
                      </div>
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        Acesso somente leitura
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Usuários */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Lista de Usuários</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Último Acesso</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usuariosData.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-[#2563eb] text-white text-xs">
                          {getInitials(usuario.nome)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{usuario.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell>{usuario.email}</TableCell>
                  <TableCell>{getPerfilBadge(usuario.perfil)}</TableCell>
                  <TableCell>{usuario.setor}</TableCell>
                  <TableCell>{getStatusBadge(usuario.status)}</TableCell>
                  <TableCell>{formatDate(usuario.ultimoAcesso)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}