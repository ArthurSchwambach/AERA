import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Settings, Moon, Sun, Globe, Bell, Shield, Database, Zap } from 'lucide-react';

export function Configuracoes() {
  const [configuracoes, setConfiguracoes] = useState({
    idioma: 'pt-BR',
    tema: 'claro',
    notificacoes: true,
    notificacoesSom: false,
    notificacoesEmail: true,
    backupAutomatico: true,
    autenticacaoDoisFatores: false
  });

  const handleSave = () => {
    console.log('Configurações salvas:', configuracoes);
    // Aqui seria a lógica para salvar as configurações, para o Backend
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl text-gray-900 mb-2">Configurações</h1>
        <p className="text-gray-600">Personalize suas preferências e configurações do sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Preferências Gerais */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Preferências Gerais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="idioma">Idioma</Label>
              <Select 
                value={configuracoes.idioma}
                onValueChange={(value) => setConfiguracoes({ ...configuracoes, idioma: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                  <SelectItem value="en-US">English (US)</SelectItem>
                  <SelectItem value="es-ES">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tema">Tema</Label>
              <Select 
                value={configuracoes.tema}
                onValueChange={(value) => setConfiguracoes({ ...configuracoes, tema: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="claro">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4" />
                      Claro
                    </div>
                  </SelectItem>
                  <SelectItem value="escuro">
                    <div className="flex items-center gap-2">
                      <Moon className="h-4 w-4" />
                      Escuro
                    </div>
                  </SelectItem>
                  <SelectItem value="automatico">
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Automático
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Backup Automático</Label>
                  <p className="text-sm text-gray-500">
                    Realiza backup dos dados automaticamente
                  </p>
                </div>
                <Switch
                  checked={configuracoes.backupAutomatico}
                  onCheckedChange={(checked) => 
                    setConfiguracoes({ ...configuracoes, backupAutomatico: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Autenticação de Dois Fatores</Label>
                  <p className="text-sm text-gray-500">
                    Adiciona uma camada extra de segurança
                  </p>
                </div>
                <Switch
                  checked={configuracoes.autenticacaoDoisFatores}
                  onCheckedChange={(checked) => 
                    setConfiguracoes({ ...configuracoes, autenticacaoDoisFatores: checked })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notificações */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notificações
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações do Sistema</Label>
                <p className="text-sm text-gray-500">
                  Receber notificações no navegador
                </p>
              </div>
              <Switch
                checked={configuracoes.notificacoes}
                onCheckedChange={(checked) => 
                  setConfiguracoes({ ...configuracoes, notificacoes: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Som de Notificação</Label>
                <p className="text-sm text-gray-500">
                  Reproduzir som para notificações
                </p>
              </div>
              <Switch
                checked={configuracoes.notificacoesSom}
                onCheckedChange={(checked) => 
                  setConfiguracoes({ ...configuracoes, notificacoesSom: checked })
                }
                disabled={!configuracoes.notificacoes}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações por Email</Label>
                <p className="text-sm text-gray-500">
                  Receber alertas importantes por email
                </p>
              </div>
              <Switch
                checked={configuracoes.notificacoesEmail}
                onCheckedChange={(checked) => 
                  setConfiguracoes({ ...configuracoes, notificacoesEmail: checked })
                }
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Frequência de Alertas</Label>
              <Select defaultValue="imediato">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="imediato">Imediato</SelectItem>
                  <SelectItem value="horario">A cada hora</SelectItem>
                  <SelectItem value="diario">Diário</SelectItem>
                  <SelectItem value="semanal">Semanal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>


{/* Integrações -> Apagadas, não precisamos disso... */}
    {/* <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Integrações
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4 text-center">
              <Database className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">API Externa</h3>
              <p className="text-sm text-gray-500 mb-4">
                Conecte com sistemas externos
              </p>
              <Button variant="outline" className="w-full">
                Configurar
              </Button>
            </div>
            
            <div className="border rounded-lg p-4 text-center">
              <Globe className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">Webhook</h3>
              <p className="text-sm text-gray-500 mb-4">
                Receba notificações em tempo real
              </p>
              <Button variant="outline" className="w-full">
                Configurar
              </Button>
            </div>
            
            <div className="border rounded-lg p-4 text-center">
              <Shield className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-2">SSO</h3>
              <p className="text-sm text-gray-500 mb-4">
                Single Sign-On
              </p>
              <Button variant="outline" className="w-full">
                Configurar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>*/}
      

      {/* Informações do Sistema */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Informações do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Versão:</span>
                <span className="text-sm font-medium">v2.1.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Última Atualização:</span>
                <span className="text-sm font-medium">30/01/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Uptime:</span>
                <span className="text-sm font-medium">99.9%</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Usuários Ativos:</span>
                <span className="text-sm font-medium">4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Espaço Usado:</span>
                <span className="text-sm font-medium">2.3 GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Último Backup:</span>
                <span className="text-sm font-medium">Hoje, 03:00</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ações */}
      <div className="flex gap-4">
        <Button onClick={handleSave} className="bg-[#2563eb] hover:bg-[#1d4ed8]">
          Salvar Configurações
        </Button>
        <Button variant="outline">
          Restaurar Padrões
        </Button>
      </div>
    </div>
  );
}