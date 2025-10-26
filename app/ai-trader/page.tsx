"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Bot, Shield, TrendingUp, AlertTriangle, CheckCircle2, Activity } from "lucide-react"

export default function AITraderPage() {
  const [aiEnabled, setAiEnabled] = useState(false)
  const [autoTradeEnabled, setAutoTradeEnabled] = useState(false)
  const [maxTradeAmount, setMaxTradeAmount] = useState(1000)
  const [riskLevel, setRiskLevel] = useState([50])
  const [requireConfirmation, setRequireConfirmation] = useState(true)

  const [pendingTrades, setPendingTrades] = useState([
    {
      id: 1,
      asset: "BTC/USD",
      action: "BUY",
      amount: 0.05,
      price: 67234.5,
      confidence: 92,
      reason: "Strong bullish momentum with RSI oversold",
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      asset: "ETH/USD",
      action: "SELL",
      amount: 0.8,
      price: 3456.78,
      confidence: 78,
      reason: "Resistance level reached, profit taking recommended",
      timestamp: new Date().toISOString(),
    },
  ])

  const [executedTrades, setExecutedTrades] = useState([
    {
      id: 3,
      asset: "SOL/USD",
      action: "BUY",
      amount: 5,
      price: 145.67,
      profit: 234.5,
      status: "completed",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
  ])

  const handleApproveTrade = (tradeId: number) => {
    const trade = pendingTrades.find((t) => t.id === tradeId)
    if (trade) {
      setPendingTrades(pendingTrades.filter((t) => t.id !== tradeId))
      setExecutedTrades([
        {
          id: trade.id,
          asset: trade.asset,
          action: trade.action,
          amount: trade.amount,
          price: trade.price,
          profit: 0,
          status: "executing",
          timestamp: new Date().toISOString(),
        },
        ...executedTrades,
      ])
    }
  }

  const handleRejectTrade = (tradeId: number) => {
    setPendingTrades(pendingTrades.filter((t) => t.id !== tradeId))
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          {/* AI Status Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Bot className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-primary glow-text">Assistente de IA</h1>
            </div>
            <p className="text-muted-foreground">
              Configure e autorize o assistente de IA para executar trades automaticamente
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Configuration Panel */}
            <div className="lg:col-span-1">
              <Card className="bg-card border-primary/20 glow-border">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Configurações de Segurança
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Controle como a IA opera suas trades
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* AI Enable Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="ai-enabled" className="text-foreground">
                        Ativar IA
                      </Label>
                      <p className="text-xs text-muted-foreground">Habilitar análise de IA</p>
                    </div>
                    <Switch
                      id="ai-enabled"
                      checked={aiEnabled}
                      onCheckedChange={setAiEnabled}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>

                  {/* Auto Trade Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="auto-trade" className="text-foreground">
                        Trade Automático
                      </Label>
                      <p className="text-xs text-muted-foreground">Executar trades automaticamente</p>
                    </div>
                    <Switch
                      id="auto-trade"
                      checked={autoTradeEnabled}
                      onCheckedChange={setAutoTradeEnabled}
                      disabled={!aiEnabled}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>

                  {/* Require Confirmation */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="require-confirm" className="text-foreground">
                        Requer Confirmação
                      </Label>
                      <p className="text-xs text-muted-foreground">Aprovar cada trade manualmente</p>
                    </div>
                    <Switch
                      id="require-confirm"
                      checked={requireConfirmation}
                      onCheckedChange={setRequireConfirmation}
                      disabled={!autoTradeEnabled}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>

                  {/* Max Trade Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="max-amount" className="text-foreground">
                      Valor Máximo por Trade
                    </Label>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">$</span>
                      <Input
                        id="max-amount"
                        type="number"
                        value={maxTradeAmount}
                        onChange={(e) => setMaxTradeAmount(Number(e.target.value))}
                        className="bg-input border-border text-foreground"
                        disabled={!aiEnabled}
                      />
                    </div>
                  </div>

                  {/* Risk Level */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="risk-level" className="text-foreground">
                        Nível de Risco
                      </Label>
                      <span className="text-sm font-mono text-primary">{riskLevel[0]}%</span>
                    </div>
                    <Slider
                      id="risk-level"
                      value={riskLevel}
                      onValueChange={setRiskLevel}
                      max={100}
                      step={1}
                      disabled={!aiEnabled}
                      className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Conservador</span>
                      <span>Agressivo</span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${aiEnabled ? "bg-primary animate-pulse" : "bg-muted"}`} />
                      <span className="text-sm text-foreground">{aiEnabled ? "IA Ativa" : "IA Desativada"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pending Trades */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Trades Pendentes de Aprovação
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {pendingTrades.length} trade(s) aguardando sua autorização
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {pendingTrades.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Bot className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Nenhum trade pendente no momento</p>
                    </div>
                  ) : (
                    pendingTrades.map((trade) => (
                      <div key={trade.id} className="border border-primary/30 rounded-lg p-4 bg-background/50">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono font-bold text-lg text-primary">{trade.asset}</span>
                              <span
                                className={`text-xs font-bold px-2 py-1 rounded ${
                                  trade.action === "BUY"
                                    ? "bg-primary/20 text-primary"
                                    : "bg-destructive/20 text-destructive"
                                }`}
                              >
                                {trade.action}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{trade.reason}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Confiança</p>
                            <p className="text-xl font-bold text-primary font-mono">{trade.confidence}%</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Quantidade</p>
                            <p className="font-mono text-foreground">{trade.amount}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Preço</p>
                            <p className="font-mono text-foreground">${trade.price.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total</p>
                            <p className="font-mono text-primary">${(trade.amount * trade.price).toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Horário</p>
                            <p className="font-mono text-foreground">
                              {new Date(trade.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleApproveTrade(trade.id)}
                            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                          >
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Aprovar Trade
                          </Button>
                          <Button
                            onClick={() => handleRejectTrade(trade.id)}
                            variant="outline"
                            className="flex-1 border-destructive/50 text-destructive hover:bg-destructive/10"
                          >
                            Rejeitar
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              {/* Executed Trades */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-primary flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Trades Executados pela IA
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Histórico de trades aprovados e executados
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {executedTrades.map((trade) => (
                      <div
                        key={trade.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-10 w-10 rounded-full flex items-center justify-center ${
                              trade.action === "BUY" ? "bg-primary/20" : "bg-destructive/20"
                            }`}
                          >
                            <TrendingUp
                              className={`h-5 w-5 ${trade.action === "BUY" ? "text-primary" : "text-destructive"}`}
                            />
                          </div>
                          <div>
                            <p className="font-mono font-bold text-foreground">{trade.asset}</p>
                            <p className="text-xs text-muted-foreground">
                              {trade.action} {trade.amount} @ ${trade.price.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-mono font-bold ${trade.status === "completed" ? "text-primary" : "text-accent"}`}
                          >
                            {trade.status === "completed" ? `+$${trade.profit}` : "Executando..."}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(trade.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
