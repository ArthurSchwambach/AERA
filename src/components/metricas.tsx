import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Plus, Target, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

const metricasData = [
  {
    id: 1,
    nome: 'Taxa de Conversão',
    setor: 'Vendas',
    meta: 15,
    valorAtual: 18.5,
    unidade: '%',
    status: 'ok'
  },
  {
    id: 2,
    nome: 'Tempo de Resposta',
    setor: 'Suporte',
    meta: 30,
    valorAtual: 45,
    unidade: 'min',
    status: 'atencao'
  },
  {
    id: 3,
    nome: 'CTR Campanhas',
    setor: 'Marketing',
    meta: 2.5,
    valorAtual: 3.2,
    unidade: '%',
    status: 'ok'
  },
  {
    id: 4,
    nome: 'Bugs Resolvidos',
    setor: 'Desenvolvimento',
    meta: 50,
    valorAtual: 42,
    unidade: 'un',
    status: 'atencao'
  },
  {
    id: 5,
    nome: 'Satisfação Cliente',
    setor: 'Suporte',
    meta: 4.5,
    valorAtual: 2.8,
    unidade: '/5',
    status: 'critico'
  }
];

const setores = ['Vendas', 'Marketing', 'Suporte', 'Desenvolvimento', 'RH'];

function getStatusBadge(status: string) {
  switch (status) {
    case 'ok':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">OK</Badge>;
    case 'atencao':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Atenção</Badge>;
    case 'critico':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Crítico</Badge>;
    default:
      return <Badge>Normal</Badge>;
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'ok':
      return <TrendingUp className="h-4 w-4 text-green-600" />;
    case 'atencao':
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    case 'critico':
      return <TrendingDown className="h-4 w-4 text-red-600" />;
    default:
      return <Target className="h-4 w-4 text-gray-600" />;
  }
}

function calculateProgress(valor: number, meta: number, status: string) {
  if (status === 'critico') return (valor / meta) * 100;
  return Math.min((valor / meta) * 100, 100);
}

export function Metricas() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [novaMetrica, setNovaMetrica] = useState({
    nome: '',
    setor: '',
    meta: '',
    valorAtual: '',
    unidade: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Nova métrica:', novaMetrica);
    setIsDialogOpen(false);
    setNovaMetrica({ nome: '', setor: '', meta: '', valorAtual: '', unidade: '' });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Gestão de Métricas</h1>
          <p className="text-gray-600">Monitore e gerencie as métricas dos seus setores</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
              <Plus className="h-4 w-4 mr-2" />
              Nova Métrica
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nova Métrica</DialogTitle>
              <DialogDescription>
                Adicione uma nova métrica para monitoramento
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome da Métrica</Label>
                <Input
                  id="nome"
                  value={novaMetrica.nome}
                  onChange={(e) => setNovaMetrica({ ...novaMetrica, nome: e.target.value })}
                  placeholder="Ex: Taxa de Conversão"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="setor">Setor</Label>
                <Select onValueChange={(value) => setNovaMetrica({ ...novaMetrica, setor: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um setor" />
                  </SelectTrigger>
                  <SelectContent>
                    {setores.map((setor) => (
                      <SelectItem key={setor} value={setor}>
                        {setor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="meta">Meta</Label>
                  <Input
                    id="meta"
                    type="number"
                    value={novaMetrica.meta}
                    onChange={(e) => setNovaMetrica({ ...novaMetrica, meta: e.target.value })}
                    placeholder="100"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="valorAtual">Valor Atual</Label>
                  <Input
                    id="valorAtual"
                    type="number"
                    value={novaMetrica.valorAtual}
                    onChange={(e) => setNovaMetrica({ ...novaMetrica, valorAtual: e.target.value })}
                    placeholder="85"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="unidade">Unidade</Label>
                <Input
                  id="unidade"
                  value={novaMetrica.unidade}
                  onChange={(e) => setNovaMetrica({ ...novaMetrica, unidade: e.target.value })}
                  placeholder="%, un, min, etc."
                  required
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                  Criar Métrica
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
              Total de Métricas
            </CardTitle>
            <Target className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">5</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Metas Atingidas
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">2</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Em Atenção
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">2</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Críticas
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">1</div>
          </CardContent>
        </Card>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metricasData.map((metrica) => (
          <Card key={metrica.id} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-sm font-medium text-gray-900">
                  {metrica.nome}
                </CardTitle>
                <p className="text-xs text-gray-500">{metrica.setor}</p>
              </div>
              {getStatusIcon(metrica.status)}
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrica.valorAtual}{metrica.unidade}
                    </div>
                    <div className="text-sm text-gray-500">
                      Meta: {metrica.meta}{metrica.unidade}
                    </div>
                  </div>
                  {getStatusBadge(metrica.status)}
                </div>
                
                {/* Barra de Progresso */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      metrica.status === 'ok' 
                        ? 'bg-green-600' 
                        : metrica.status === 'atencao' 
                        ? 'bg-yellow-600' 
                        : 'bg-red-600'
                    }`}
                    style={{
                      width: `${Math.min(calculateProgress(metrica.valorAtual, metrica.meta, metrica.status), 100)}%`
                    }}
                  ></div>
                </div>
                
                <div className="text-xs text-gray-500">
                  {metrica.valorAtual >= metrica.meta 
                    ? `${((metrica.valorAtual / metrica.meta - 1) * 100).toFixed(1)}% acima da meta`
                    : `${((1 - metrica.valorAtual / metrica.meta) * 100).toFixed(1)}% abaixo da meta`
                  }
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}