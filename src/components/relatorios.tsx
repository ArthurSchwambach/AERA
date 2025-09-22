import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { FileText, Download, Calendar, Filter } from 'lucide-react';

const relatoriosData = [
  {
    id: 1,
    titulo: 'Relatório Mensal - Vendas',
    setor: 'Vendas',
    data: '2024-01-31',
    tipo: 'mensal',
    status: 'concluido',
    tamanho: '2.3 MB'
  },
  {
    id: 2,
    titulo: 'Performance Geral Q4',
    setor: 'Geral',
    data: '2024-01-15',
    tipo: 'trimestral',
    status: 'concluido',
    tamanho: '4.7 MB'
  },
  {
    id: 3,
    titulo: 'Análise de Suporte',
    setor: 'Suporte',
    data: '2024-01-28',
    tipo: 'semanal',
    status: 'processando',
    tamanho: '-'
  },
  {
    id: 4,
    titulo: 'Métricas de Marketing',
    setor: 'Marketing',
    data: '2024-01-25',
    tipo: 'mensal',
    status: 'concluido',
    tamanho: '1.8 MB'
  },
  {
    id: 5,
    titulo: 'Dashboard Executivo',
    setor: 'Geral',
    data: '2024-01-30',
    tipo: 'mensal',
    status: 'erro',
    tamanho: '-'
  }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'concluido':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Concluído</Badge>;
    case 'processando':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Processando</Badge>;
    case 'erro':
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Erro</Badge>;
    default:
      return <Badge>Pendente</Badge>;
  }
}

function getTipoBadge(tipo: string) {
  const colors = {
    semanal: 'bg-blue-100 text-blue-800',
    mensal: 'bg-purple-100 text-purple-800',
    trimestral: 'bg-orange-100 text-orange-800'
  };
  
  return (
    <Badge className={`${colors[tipo as keyof typeof colors]} hover:${colors[tipo as keyof typeof colors]}`}>
      {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
    </Badge>
  );
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-BR');
}

export function Relatorios() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Relatórios</h1>
          <p className="text-gray-600">Visualize e exporte relatórios de performance</p>
        </div>
        
        <div className="flex gap-2">
          <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
            <FileText className="h-4 w-4 mr-2" />
            Novo Relatório
          </Button>
        </div>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Relatórios
            </CardTitle>
            <FileText className="h-4 w-4 text-[#2563eb]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">5</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Concluídos
            </CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Em Processamento
            </CardTitle>
            <FileText className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">1</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Com Erro
            </CardTitle>
            <FileText className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">1</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">Setor</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os setores" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os setores</SelectItem>
                  <SelectItem value="vendas">Vendas</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="suporte">Suporte</SelectItem>
                  <SelectItem value="geral">Geral</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">Tipo</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os tipos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os tipos</SelectItem>
                  <SelectItem value="semanal">Semanal</SelectItem>
                  <SelectItem value="mensal">Mensal</SelectItem>
                  <SelectItem value="trimestral">Trimestral</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">Status</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os status</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                  <SelectItem value="processando">Processando</SelectItem>
                  <SelectItem value="erro">Erro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Relatórios */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Histórico de Relatórios</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tamanho</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {relatoriosData.map((relatorio) => (
                <TableRow key={relatorio.id}>
                  <TableCell className="font-medium">{relatorio.titulo}</TableCell>
                  <TableCell>{relatorio.setor}</TableCell>
                  <TableCell>{formatDate(relatorio.data)}</TableCell>
                  <TableCell>{getTipoBadge(relatorio.tipo)}</TableCell>
                  <TableCell>{getStatusBadge(relatorio.status)}</TableCell>
                  <TableCell>{relatorio.tamanho}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      {relatorio.status === 'concluido' && (
                        <>
                          <Button variant="outline" size="sm" className="text-[#2563eb]">
                            <Download className="h-4 w-4 mr-1" />
                            PDF
                          </Button>
                          <Button variant="outline" size="sm" className="text-green-600">
                            <Download className="h-4 w-4 mr-1" />
                            Excel
                          </Button>
                        </>
                      )}
                      {relatorio.status === 'erro' && (
                        <Button variant="outline" size="sm" className="text-yellow-600">
                          Tentar novamente
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Ações Rápidas */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Exportações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Calendar className="h-6 w-6 text-[#2563eb]" />
              <span>Relatório Mensal</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileText className="h-6 w-6 text-[#2563eb]" />
              <span>Dashboard Geral</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Download className="h-6 w-6 text-[#2563eb]" />
              <span>Métricas Críticas</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileText className="h-6 w-6 text-[#2563eb]" />
              <span>Relatório Personalizado</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}