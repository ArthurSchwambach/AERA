import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';

const indicadores = [
  {
    titulo: 'Total de Setores',
    valor: '12',
    status: 'ok',
    tendencia: 'up',
    mudanca: '+2'
  },
  {
    titulo: 'Métricas Ativas',
    valor: '48',
    status: 'ok',
    tendencia: 'up',
    mudanca: '+5'
  },
  {
    titulo: 'Alertas Pendentes',
    valor: '3',
    status: 'atencao',
    tendencia: 'down',
    mudanca: '-2'
  },
  {
    titulo: 'Taxa de Sucesso',
    valor: '94%',
    status: 'ok',
    tendencia: 'up',
    mudanca: '+1.2%'
  }
];

const dadosLinha = [
  { mes: 'Jan', valor: 85 },
  { mes: 'Fev', valor: 88 },
  { mes: 'Mar', valor: 92 },
  { mes: 'Abr', valor: 89 },
  { mes: 'Mai', valor: 94 },
  { mes: 'Jun', valor: 96 }
];

const dadosBarra = [
  { setor: 'Vendas', performance: 95 },
  { setor: 'Marketing', performance: 87 },
  { setor: 'Suporte', performance: 92 },
  { setor: 'Dev', performance: 89 },
  { setor: 'RH', performance: 85 }
];

const dadosPizza = [
  { nome: 'Concluídas', valor: 65, cor: '#10b981' },
  { nome: 'Em Andamento', valor: 25, cor: '#f59e0b' },
  { nome: 'Pendentes', valor: 10, cor: '#ef4444' }
];

function getStatusColor(status: string) {
  switch (status) {
    case 'ok': return 'text-green-600';
    case 'atencao': return 'text-yellow-600';
    case 'critico': return 'text-red-600';
    default: return 'text-gray-600';
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'ok': return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">OK</Badge>;
    case 'atencao': return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Atenção</Badge>;
    case 'critico': return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Crítico</Badge>;
    default: return <Badge>Normal</Badge>;
  }
}

export function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Visão geral da performance dos setores</p>
      </div>
      
      {/* Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {indicadores.map((item, index) => (
          <Card key={index} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {item.titulo}
              </CardTitle>
              {getStatusBadge(item.status)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{item.valor}</div>
              <div className="flex items-center mt-2">
                {item.tendencia === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                )}
                <span className={`text-sm ${item.tendencia === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {item.mudanca}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs mês anterior</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Linha */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Performance Geral</CardTitle>
            <CardDescription>Evolução mensal da performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dadosLinha}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="mes" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="valor" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  dot={{ fill: '#2563eb' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de Barras */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Performance por Setor</CardTitle>
            <CardDescription>Comparativo entre setores</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dadosBarra}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="setor" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Bar dataKey="performance" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Gráfico de Pizza */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Status das Tarefas</CardTitle>
            <CardDescription>Distribuição do status das tarefas</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dadosPizza}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="valor"
                  label={({ nome, valor }) => `${nome}: ${valor}%`}
                >
                  {dadosPizza.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cor} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Resumo de Atividades */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Resumo de Atividades</CardTitle>
            <CardDescription>Últimas atualizações do sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-900">Meta Atingida</p>
                  <p className="text-xs text-green-600">Vendas superou 115% da meta mensal</p>
                </div>
                <span className="text-xs text-green-600">Hoje</span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-900">Atenção Necessária</p>
                  <p className="text-xs text-yellow-600">Tempo de resposta acima do esperado</p>
                </div>
                <span className="text-xs text-yellow-600">2h atrás</span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900">Relatório Gerado</p>
                  <p className="text-xs text-blue-600">Relatório mensal de performance disponível</p>
                </div>
                <span className="text-xs text-blue-600">1 dia</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}