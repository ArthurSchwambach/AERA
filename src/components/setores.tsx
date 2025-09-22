import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Plus, Edit, Trash2, Building2 } from 'lucide-react';

const setoresData = [
  {
    id: 1,
    nome: 'Vendas',
    responsavel: 'João Silva',
    metricas: 8,
    status: 'ativo',
    performance: 95
  },
  {
    id: 2,
    nome: 'Marketing',
    responsavel: 'Maria Santos',
    metricas: 6,
    status: 'ativo',
    performance: 87
  },
  {
    id: 3,
    nome: 'Suporte',
    responsavel: 'Pedro Costa',
    metricas: 5,
    status: 'ativo',
    performance: 92
  },
  {
    id: 4,
    nome: 'Desenvolvimento',
    responsavel: 'Ana Lima',
    metricas: 12,
    status: 'ativo',
    performance: 89
  },
  {
    id: 5,
    nome: 'Recursos Humanos',
    responsavel: 'Carlos Mendes',
    metricas: 4,
    status: 'inativo',
    performance: 85
  }
];

function getStatusBadge(status: string) {
  return status === 'ativo' 
    ? <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
    : <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inativo</Badge>;
}

function getPerformanceColor(performance: number) {
  if (performance >= 90) return 'text-green-600';
  if (performance >= 80) return 'text-yellow-600';
  return 'text-red-600';
}

export function Setores() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [novoSetor, setNovoSetor] = useState({
    nome: '',
    responsavel: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui seria a lógica para adicionar o setor
    console.log('Novo setor:', novoSetor);
    setIsDialogOpen(false);
    setNovoSetor({ nome: '', responsavel: '' });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Gestão de Setores</h1>
          <p className="text-gray-600">Gerencie os setores da sua organização</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Setor
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Setor</DialogTitle>
              <DialogDescription>
                Adicione um novo setor à sua organização
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Setor</Label>
                <Input
                  id="nome"
                  value={novoSetor.nome}
                  onChange={(e) => setNovoSetor({ ...novoSetor, nome: e.target.value })}
                  placeholder="Ex: Vendas"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsavel">Responsável</Label>
                <Input
                  id="responsavel"
                  value={novoSetor.responsavel}
                  onChange={(e) => setNovoSetor({ ...novoSetor, responsavel: e.target.value })}
                  placeholder="Nome do responsável"
                  required
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                  Criar Setor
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Setores
            </CardTitle>
            <Building2 className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">5</div>
            <p className="text-xs text-gray-500">4 ativos, 1 inativo</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Métricas Totais
            </CardTitle>
            <Building2 className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">35</div>
            <p className="text-xs text-gray-500">Distribuídas entre setores</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Performance Média
            </CardTitle>
            <Building2 className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">89.6%</div>
            <p className="text-xs text-gray-500">Todos os setores</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Setores */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Lista de Setores</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Responsável</TableHead>
                <TableHead>Métricas</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {setoresData.map((setor) => (
                <TableRow key={setor.id}>
                  <TableCell className="font-medium">{setor.nome}</TableCell>
                  <TableCell>{setor.responsavel}</TableCell>
                  <TableCell>{setor.metricas}</TableCell>
                  <TableCell>{getStatusBadge(setor.status)}</TableCell>
                  <TableCell className={getPerformanceColor(setor.performance)}>
                    {setor.performance}%
                  </TableCell>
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