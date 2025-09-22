import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';
import { FileText, Calendar as CalendarIcon, ArrowLeft, Download } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const setoresDisponiveis = [
  { id: 'todos', nome: 'Todos os Setores' },
  { id: 'vendas', nome: 'Vendas' },
  { id: 'marketing', nome: 'Marketing' },
  { id: 'suporte', nome: 'Suporte' },
  { id: 'desenvolvimento', nome: 'Desenvolvimento' },
  { id: 'rh', nome: 'RH' }
];

const metricasDisponiveis = [
  { id: 'performance', nome: 'Métricas de Performance', descricao: 'Taxa de conversão, produtividade, eficiência' },
  { id: 'qualidade', nome: 'Métricas de Qualidade', descricao: 'Satisfação, NPS, qualidade do serviço' },
  { id: 'tempo', nome: 'Métricas de Tempo', descricao: 'Tempo de resposta, resolução, entrega' },
  { id: 'financeiro', nome: 'Métricas Financeiras', descricao: 'Receita, custos, ROI, margens' }
];

const formatosRelatorio = [
  { id: 'pdf', nome: 'PDF', descricao: 'Documento formatado para impressão' },
  { id: 'excel', nome: 'Excel', descricao: 'Planilha com dados para análise' },
  { id: 'csv', nome: 'CSV', descricao: 'Dados em formato de texto separado por vírgulas' }
];

export function GerarRelatorio() {
  const [configuracao, setConfiguracao] = useState({
    titulo: '',
    tipo: 'mensal',
    setor: '',
    metricas: [] as string[],
    formato: 'pdf',
    incluirGraficos: true,
    incluirComparativos: true,
    incluirTendencias: true,
    dataInicio: undefined as Date | undefined,
    dataFim: undefined as Date | undefined
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const handleMetricaChange = (metricaId: string, checked: boolean) => {
    if (checked) {
      setConfiguracao({
        ...configuracao,
        metricas: [...configuracao.metricas, metricaId]
      });
    } else {
      setConfiguracao({
        ...configuracao,
        metricas: configuracao.metricas.filter(id => id !== metricaId)
      });
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    console.log('Gerando relatório com configuração:', configuracao);
    
    // Simular processo de geração
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsGenerating(false);
    // Aqui seria a lógica para gerar o relatório
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Gerar Relatório</h1>
          <p className="text-gray-600">Configure e gere relatórios personalizados</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configurações Básicas */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Configurações Básicas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título do Relatório</Label>
              <Input
                id="titulo"
                value={configuracao.titulo}
                onChange={(e) => setConfiguracao({ ...configuracao, titulo: e.target.value })}
                placeholder="Ex: Relatório Mensal de Performance"
              />
            </div>

            <div className="space-y-2">
              <Label>Tipo de Relatório</Label>
              <Select 
                value={configuracao.tipo}
                onValueChange={(value) => setConfiguracao({ ...configuracao, tipo: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="semanal">Semanal</SelectItem>
                  <SelectItem value="mensal">Mensal</SelectItem>
                  <SelectItem value="trimestral">Trimestral</SelectItem>
                  <SelectItem value="anual">Anual</SelectItem>
                  <SelectItem value="personalizado">Período Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {configuracao.tipo === 'personalizado' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Data Início</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        {configuracao.dataInicio 
                          ? format(configuracao.dataInicio, 'dd/MM/yyyy', { locale: ptBR })
                          : 'Selecionar'
                        }
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={configuracao.dataInicio}
                        onSelect={(date) => setConfiguracao({ ...configuracao, dataInicio: date })}
                        locale={ptBR}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Data Fim</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        {configuracao.dataFim 
                          ? format(configuracao.dataFim, 'dd/MM/yyyy', { locale: ptBR })
                          : 'Selecionar'
                        }
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={configuracao.dataFim}
                        onSelect={(date) => setConfiguracao({ ...configuracao, dataFim: date })}
                        locale={ptBR}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Setor</Label>
              <Select 
                value={configuracao.setor}
                onValueChange={(value) => setConfiguracao({ ...configuracao, setor: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um setor" />
                </SelectTrigger>
                <SelectContent>
                  {setoresDisponiveis.map((setor) => (
                    <SelectItem key={setor.id} value={setor.id}>
                      {setor.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Formato de Saída</Label>
              <Select 
                value={configuracao.formato}
                onValueChange={(value) => setConfiguracao({ ...configuracao, formato: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {formatosRelatorio.map((formato) => (
                    <SelectItem key={formato.id} value={formato.id}>
                      <div>
                        <div>{formato.nome}</div>
                        <div className="text-xs text-gray-500">{formato.descricao}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Seleção de Métricas */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Métricas a Incluir</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {metricasDisponiveis.map((metrica) => (
              <div key={metrica.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                <Checkbox
                  id={metrica.id}
                  checked={configuracao.metricas.includes(metrica.id)}
                  onCheckedChange={(checked) => handleMetricaChange(metrica.id, !!checked)}
                />
                <div className="flex-1">
                  <Label htmlFor={metrica.id} className="cursor-pointer">
                    {metrica.nome}
                  </Label>
                  <p className="text-sm text-gray-500">{metrica.descricao}</p>
                </div>
              </div>
            ))}

            <div className="border-t pt-4">
              <h3 className="font-medium mb-3">Opções Adicionais</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="graficos"
                    checked={configuracao.incluirGraficos}
                    onCheckedChange={(checked) => 
                      setConfiguracao({ ...configuracao, incluirGraficos: !!checked })
                    }
                  />
                  <Label htmlFor="graficos" className="cursor-pointer">
                    Incluir gráficos e visualizações
                  </Label>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="comparativos"
                    checked={configuracao.incluirComparativos}
                    onCheckedChange={(checked) => 
                      setConfiguracao({ ...configuracao, incluirComparativos: !!checked })
                    }
                  />
                  <Label htmlFor="comparativos" className="cursor-pointer">
                    Incluir comparativos de período
                  </Label>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="tendencias"
                    checked={configuracao.incluirTendencias}
                    onCheckedChange={(checked) => 
                      setConfiguracao({ ...configuracao, incluirTendencias: !!checked })
                    }
                  />
                  <Label htmlFor="tendencias" className="cursor-pointer">
                    Incluir análise de tendências
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preview e Ações */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Resumo da Configuração</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Título:</p>
              <p className="text-sm">{configuracao.titulo || 'Sem título'}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Tipo:</p>
              <p className="text-sm capitalize">{configuracao.tipo}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Setor:</p>
              <p className="text-sm">
                {setoresDisponiveis.find(s => s.id === configuracao.setor)?.nome || 'Não selecionado'}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Formato:</p>
              <p className="text-sm uppercase">{configuracao.formato}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Métricas:</p>
              <p className="text-sm">{configuracao.metricas.length} selecionadas</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button 
              onClick={handleGenerate}
              disabled={isGenerating || configuracao.metricas.length === 0}
              className="bg-[#2563eb] hover:bg-[#1d4ed8]"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  Gerando...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Gerar Relatório
                </>
              )}
            </Button>
            <Button variant="outline">
              Salvar Configuração
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}