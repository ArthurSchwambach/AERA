import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { PlusCircle, Target, ArrowLeft } from 'lucide-react';

const setores = ['Vendas', 'Marketing', 'Suporte', 'Desenvolvimento', 'RH', 'Financeiro'];
const unidades = ['%', 'un', 'min', 'seg', 'R$', 'horas', 'dias'];
const tiposMetrica = ['Performance', 'Qualidade', 'Tempo', 'Quantidade', 'Financeira'];

export function NovaMetrica() {
  const [metrica, setMetrica] = useState({
    nome: '',
    descricao: '',
    setor: '',
    tipo: '',
    meta: '',
    valorAtual: '',
    unidade: '',
    alertaAtivo: true,
    limiteAlerta: '',
    frequenciaAtualizacao: 'diaria'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Nova métrica criada:', metrica);
    // Aqui seria a lógica para salvar a métrica
  };

  const handleReset = () => {
    setMetrica({
      nome: '',
      descricao: '',
      setor: '',
      tipo: '',
      meta: '',
      valorAtual: '',
      unidade: '',
      alertaAtivo: true,
      limiteAlerta: '',
      frequenciaAtualizacao: 'diaria'
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-2xl text-gray-900 mb-2">Nova Métrica</h1>
          <p className="text-gray-600">Crie uma nova métrica para monitoramento</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulário Principal */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Informações Básicas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome da Métrica *</Label>
                <Input
                  id="nome"
                  value={metrica.nome}
                  onChange={(e) => setMetrica({ ...metrica, nome: e.target.value })}
                  placeholder="Ex: Taxa de Conversão"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  value={metrica.descricao}
                  onChange={(e) => setMetrica({ ...metrica, descricao: e.target.value })}
                  placeholder="Descreva o que esta métrica mede..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="setor">Setor *</Label>
                  <Select onValueChange={(value) => setMetrica({ ...metrica, setor: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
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

                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo</Label>
                  <Select onValueChange={(value) => setMetrica({ ...metrica, tipo: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {tiposMetrica.map((tipo) => (
                        <SelectItem key={tipo} value={tipo}>
                          {tipo}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="meta">Meta *</Label>
                  <Input
                    id="meta"
                    type="number"
                    value={metrica.meta}
                    onChange={(e) => setMetrica({ ...metrica, meta: e.target.value })}
                    placeholder="100"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valorAtual">Valor Atual</Label>
                  <Input
                    id="valorAtual"
                    type="number"
                    value={metrica.valorAtual}
                    onChange={(e) => setMetrica({ ...metrica, valorAtual: e.target.value })}
                    placeholder="85"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unidade">Unidade *</Label>
                  <Select onValueChange={(value) => setMetrica({ ...metrica, unidade: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {unidades.map((unidade) => (
                        <SelectItem key={unidade} value={unidade}>
                          {unidade}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Configurações de Alerta */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Configurações de Alerta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertas Ativos</Label>
                <p className="text-sm text-gray-500">
                  Receber notificações quando a métrica sair do padrão
                </p>
              </div>
              <Switch
                checked={metrica.alertaAtivo}
                onCheckedChange={(checked) => 
                  setMetrica({ ...metrica, alertaAtivo: checked })
                }
              />
            </div>

            {metrica.alertaAtivo && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="limiteAlerta">Limite para Alerta</Label>
                  <Input
                    id="limiteAlerta"
                    type="number"
                    value={metrica.limiteAlerta}
                    onChange={(e) => setMetrica({ ...metrica, limiteAlerta: e.target.value })}
                    placeholder="80"
                  />
                  <p className="text-xs text-gray-500">
                    Alerta será disparado quando valor for inferior a este limite
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="frequencia">Frequência de Atualização</Label>
                  <Select 
                    value={metrica.frequenciaAtualizacao}
                    onValueChange={(value) => setMetrica({ ...metrica, frequenciaAtualizacao: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tempo-real">Tempo Real</SelectItem>
                      <SelectItem value="horaria">A cada hora</SelectItem>
                      <SelectItem value="diaria">Diária</SelectItem>
                      <SelectItem value="semanal">Semanal</SelectItem>
                      <SelectItem value="mensal">Mensal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Preview da Métrica */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-medium text-gray-900 mb-3">Preview</h3>
              <div className="bg-white rounded-lg p-4 border">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {metrica.nome || 'Nome da Métrica'}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {metrica.setor || 'Setor'}
                    </p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xl font-bold text-gray-900">
                      {metrica.valorAtual || '0'}{metrica.unidade}
                    </div>
                    <div className="text-xs text-gray-500">
                      Meta: {metrica.meta || '0'}{metrica.unidade}
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{
                      width: `${Math.min(((+metrica.valorAtual || 0) / (+metrica.meta || 1)) * 100, 100)}%`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ações */}
      <div className="flex gap-4">
        <Button onClick={handleSubmit} className="bg-[#2563eb] hover:bg-[#1d4ed8]">
          <PlusCircle className="h-4 w-4 mr-2" />
          Criar Métrica
        </Button>
        <Button variant="outline" onClick={handleReset}>
          Limpar Formulário
        </Button>
      </div>
    </div>
  );
}