import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Bell, ArrowLeft, Plus, Edit, Trash2, AlertTriangle } from 'lucide-react';

const alertasExistentes = [
  {
    id: 1,
    nome: 'Taxa de Conversão Baixa',
    metrica: 'Taxa de Conversão - Vendas',
    condicao: 'Menor que',
    valor: 10,
    unidade: '%',
    status: 'ativo',
    notificacao: ['email', 'sistema'],
    ultimoDisparo: '2024-01-28'
  },
  {
    id: 2,
    nome: 'Tempo Resposta Alto',
    metrica: 'Tempo de Resposta - Suporte',
    condicao: 'Maior que',
    valor: 60,
    unidade: 'min',
    status: 'ativo',
    notificacao: ['sistema'],
    ultimoDisparo: '2024-01-30'
  },
  {
    id: 3,
    nome: 'Satisfação Crítica',
    metrica: 'Satisfação Cliente - Suporte',
    condicao: 'Menor que',
    valor: 3,
    unidade: '/5',
    status: 'pausado',
    notificacao: ['email', 'sistema', 'sms'],
    ultimoDisparo: '2024-01-25'
  }
];

const metricasDisponiveis = [
  'Taxa de Conversão - Vendas',
  'Tempo de Resposta - Suporte',
  'CTR Campanhas - Marketing',
  'Bugs Resolvidos - Desenvolvimento',
  'Satisfação Cliente - Suporte'
];

const condicoes = [
  { value: 'menor', label: 'Menor que' },
  { value: 'maior', label: 'Maior que' },
  { value: 'igual', label: 'Igual a' },
  { value: 'diferente', label: 'Diferente de' }
];

const tiposNotificacao = [
  { id: 'sistema', label: 'Sistema', description: 'Notificação no painel' },
  { id: 'email', label: 'Email', description: 'Envio por email' },
  { id: 'sms', label: 'SMS', description: 'Mensagem de texto' }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'ativo':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>;
    case 'pausado':
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pausado</Badge>;
    case 'inativo':
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inativo</Badge>;
    default:
      return <Badge>Status</Badge>;
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-BR');
}

export function ConfigurarAlertas() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [novoAlerta, setNovoAlerta] = useState({
    nome: '',
    metrica: '',
    condicao: '',
    valor: '',
    notificacoes: [] as string[],
    ativo: true
  });

  const [configuracaoGeral, setConfiguracaoGeral] = useState({
    notificacoesSistema: true,
    notificacoesEmail: true,
    notificacoesSMS: false,
    frequenciaVerificacao: '5',
    horarioSilencioso: false,
    inicioSilencioso: '22:00',
    fimSilencioso: '08:00'
  });

  const handleNotificacaoChange = (tipo: string, checked: boolean) => {
    if (checked) {
      setNovoAlerta({
        ...novoAlerta,
        notificacoes: [...novoAlerta.notificacoes, tipo]
      });
    } else {
      setNovoAlerta({
        ...novoAlerta,
        notificacoes: novoAlerta.notificacoes.filter(n => n !== tipo)
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Novo alerta:', novoAlerta);
    setIsDialogOpen(false);
    setNovoAlerta({
      nome: '',
      metrica: '',
      condicao: '',
      valor: '',
      notificacoes: [],
      ativo: true
    });
  };

  const handleSaveConfig = () => {
    console.log('Configurações salvas:', configuracaoGeral);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Configurar Alertas</h1>
          <p className="text-gray-600">Gerencie alertas e notificações do sistema</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resumo */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Resumo de Alertas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total de Alertas:</span>
              <span className="font-medium">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Ativos:</span>
              <span className="font-medium text-green-600">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Pausados:</span>
              <span className="font-medium text-yellow-600">1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Disparos Hoje:</span>
              <span className="font-medium">5</span>
            </div>
          </CardContent>
        </Card>

        {/* Configurações Gerais */}
        <Card className="shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle>Configurações Gerais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium">Tipos de Notificação</h3>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificações do Sistema</Label>
                    <p className="text-sm text-gray-500">Alertas no painel</p>
                  </div>
                  <Switch
                    checked={configuracaoGeral.notificacoesSistema}
                    onCheckedChange={(checked) => 
                      setConfiguracaoGeral({ ...configuracaoGeral, notificacoesSistema: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificações por Email</Label>
                    <p className="text-sm text-gray-500">Envio por email</p>
                  </div>
                  <Switch
                    checked={configuracaoGeral.notificacoesEmail}
                    onCheckedChange={(checked) => 
                      setConfiguracaoGeral({ ...configuracaoGeral, notificacoesEmail: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificações por SMS</Label>
                    <p className="text-sm text-gray-500">Mensagens de texto</p>
                  </div>
                  <Switch
                    checked={configuracaoGeral.notificacoesSMS}
                    onCheckedChange={(checked) => 
                      setConfiguracaoGeral({ ...configuracaoGeral, notificacoesSMS: checked })
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Configurações Avançadas</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="frequencia">Frequência de Verificação (min)</Label>
                  <Input
                    id="frequencia"
                    type="number"
                    value={configuracaoGeral.frequenciaVerificacao}
                    onChange={(e) => setConfiguracaoGeral({ 
                      ...configuracaoGeral, 
                      frequenciaVerificacao: e.target.value 
                    })}
                    min="1"
                    max="60"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Horário Silencioso</Label>
                    <p className="text-sm text-gray-500">Pausar alertas à noite</p>
                  </div>
                  <Switch
                    checked={configuracaoGeral.horarioSilencioso}
                    onCheckedChange={(checked) => 
                      setConfiguracaoGeral({ ...configuracaoGeral, horarioSilencioso: checked })
                    }
                  />
                </div>

                {configuracaoGeral.horarioSilencioso && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label htmlFor="inicioSilencioso">Início</Label>
                      <Input
                        id="inicioSilencioso"
                        type="time"
                        value={configuracaoGeral.inicioSilencioso}
                        onChange={(e) => setConfiguracaoGeral({ 
                          ...configuracaoGeral, 
                          inicioSilencioso: e.target.value 
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fimSilencioso">Fim</Label>
                      <Input
                        id="fimSilencioso"
                        type="time"
                        value={configuracaoGeral.fimSilencioso}
                        onChange={(e) => setConfiguracaoGeral({ 
                          ...configuracaoGeral, 
                          fimSilencioso: e.target.value 
                        })}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Button onClick={handleSaveConfig} className="bg-[#2563eb] hover:bg-[#1d4ed8]">
              Salvar Configurações
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Alertas */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Alertas Configurados</CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Alerta
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Novo Alerta</DialogTitle>
                  <DialogDescription>
                    Configure um novo alerta para suas métricas
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nomeAlerta">Nome do Alerta</Label>
                    <Input
                      id="nomeAlerta"
                      value={novoAlerta.nome}
                      onChange={(e) => setNovoAlerta({ ...novoAlerta, nome: e.target.value })}
                      placeholder="Ex: Taxa de Conversão Baixa"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="metricaAlerta">Métrica</Label>
                    <Select onValueChange={(value) => setNovoAlerta({ ...novoAlerta, metrica: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma métrica" />
                      </SelectTrigger>
                      <SelectContent>
                        {metricasDisponiveis.map((metrica) => (
                          <SelectItem key={metrica} value={metrica}>
                            {metrica}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="condicaoAlerta">Condição</Label>
                      <Select onValueChange={(value) => setNovoAlerta({ ...novoAlerta, condicao: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Condição" />
                        </SelectTrigger>
                        <SelectContent>
                          {condicoes.map((condicao) => (
                            <SelectItem key={condicao.value} value={condicao.value}>
                              {condicao.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="valorAlerta">Valor</Label>
                      <Input
                        id="valorAlerta"
                        type="number"
                        value={novoAlerta.valor}
                        onChange={(e) => setNovoAlerta({ ...novoAlerta, valor: e.target.value })}
                        placeholder="10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Tipos de Notificação</Label>
                    {tiposNotificacao.map((tipo) => (
                      <div key={tipo.id} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id={tipo.id}
                          checked={novoAlerta.notificacoes.includes(tipo.id)}
                          onChange={(e) => handleNotificacaoChange(tipo.id, e.target.checked)}
                          className="rounded border-gray-300"
                        />
                        <div>
                          <Label htmlFor={tipo.id} className="cursor-pointer">
                            {tipo.label}
                          </Label>
                          <p className="text-sm text-gray-500">{tipo.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                      Criar Alerta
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
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Métrica</TableHead>
                <TableHead>Condição</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Último Disparo</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alertasExistentes.map((alerta) => (
                <TableRow key={alerta.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <span className="font-medium">{alerta.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell>{alerta.metrica}</TableCell>
                  <TableCell>
                    {condicoes.find(c => c.value === alerta.condicao.toLowerCase().replace(' ', ''))?.label} {alerta.valor}{alerta.unidade}
                  </TableCell>
                  <TableCell>{alerta.valor}{alerta.unidade}</TableCell>
                  <TableCell>{getStatusBadge(alerta.status)}</TableCell>
                  <TableCell>{formatDate(alerta.ultimoDisparo)}</TableCell>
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