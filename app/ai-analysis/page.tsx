"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Bot,
  TrendingUp,
  TrendingDown,
  Brain,
  Zap,
  Target,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function AIAnalysisPage() {
  const [selectedAsset, setSelectedAsset] = useState("BTC/USD")

  const marketSentiment = {
    overall: 72,
    bullish: 68,
    bearish: 32,
    neutral: 15,
    trend: "Bullish",
  }

  const aiSignals = [
    {
      asset: "BTC/USD",
      signal: "STRONG BUY",
      confidence: 92,
      timeframe: "4H",
      entry: "67,200",
      target: "69,500",
      stopLoss: "66,000",
      reason: "Breakout pattern confirmed with high volume. RSI showing strong momentum.",
      indicators: ["RSI: 68", "MACD: Bullish", "Volume: High"],
      status: "active",
    },
    {
      asset: "ETH/USD",
      signal: "HOLD",
      confidence: 65,
      timeframe: "1D",
      entry: "3,450",
      target: "3,650",
      stopLoss: "3,300",
      reason: "Consolidation phase. Waiting for clear direction.",
      indicators: ["RSI: 52", "MACD: Neutral", "Volume: Medium"],
      status: "monitoring",
    },
    {
      asset: "SOL/USD",
      signal: "BUY",
      confidence: 87,
      timeframe: "1H",
      entry: "145.50",
      target: "152.00",
      stopLoss: "142.00",
      reason: "Strong support level with bullish divergence detected.",
      indicators: ["RSI: 58", "MACD: Bullish", "Volume: High"],
      status: "active",
    },
    {
      asset: "AAPL",
      signal: "SELL",
      confidence: 78,
      timeframe: "1D",
      entry: "178.20",
      target: "172.50",
      stopLoss: "180.00",
      reason: "Overbought conditions with bearish divergence.",
      indicators: ["RSI: 74", "MACD: Bearish", "Volume: Low"],
      status: "active",
    },
  ]

  const technicalAnalysis = {
    support: ["66,800", "65,200", "63,500"],
    resistance: ["68,500", "70,000", "72,500"],
    trend: "Uptrend",
    strength: 78,
    volatility: "Medium",
    volume: "Above Average",
  }

  const aiInsights = [
    {
      type: "Pattern Recognition",
      title: "Bullish Flag Pattern Detected",
      description: "BTC/USD showing classic bullish flag formation on 4H chart",
      confidence: 89,
      impact: "high",
    },
    {
      type: "Sentiment Analysis",
      title: "Positive Market Sentiment",
      description: "Social media and news sentiment strongly bullish for crypto markets",
      confidence: 76,
      impact: "medium",
    },
    {
      type: "Volume Analysis",
      title: "Increasing Buy Volume",
      description: "Significant increase in buy-side volume over the last 24 hours",
      confidence: 92,
      impact: "high",
    },
    {
      type: "Correlation Analysis",
      title: "Strong BTC-ETH Correlation",
      description: "ETH likely to follow BTC's upward movement",
      confidence: 81,
      impact: "medium",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Header Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-1">AI Analysis Engine</h1>
                <p className="text-muted-foreground">Advanced market analysis powered by artificial intelligence</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">AI Active</span>
              </div>
            </div>
          </div>

          {/* Market Sentiment Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {marketSentiment.trend}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Market Sentiment</p>
                <p className="text-2xl font-bold text-foreground font-mono">{marketSentiment.overall}%</p>
                <Progress value={marketSentiment.overall} className="mt-2" />
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Bullish Signals</p>
                <p className="text-2xl font-bold text-foreground font-mono">{marketSentiment.bullish}%</p>
                <p className="text-xs text-primary mt-2">+5% from yesterday</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                    <TrendingDown className="h-5 w-5 text-destructive" />
                  </div>
                  <ArrowDownRight className="h-5 w-5 text-destructive" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Bearish Signals</p>
                <p className="text-2xl font-bold text-foreground font-mono">{marketSentiment.bearish}%</p>
                <p className="text-xs text-destructive mt-2">-3% from yesterday</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                    Active
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Active Signals</p>
                <p className="text-2xl font-bold text-foreground font-mono">12</p>
                <p className="text-xs text-muted-foreground mt-2">3 high confidence</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* AI Trading Signals */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    AI Trading Signals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiSignals.map((signal, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-border bg-background p-4 hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Target className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-foreground font-mono">{signal.asset}</h3>
                            <p className="text-xs text-muted-foreground">{signal.timeframe} Timeframe</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              "font-bold",
                              signal.signal.includes("BUY")
                                ? "bg-primary/10 text-primary border-primary/20"
                                : signal.signal === "HOLD"
                                  ? "bg-accent/10 text-accent border-accent/20"
                                  : "bg-destructive/10 text-destructive border-destructive/20",
                            )}
                          >
                            {signal.signal}
                          </Badge>
                          {signal.status === "active" ? (
                            <CheckCircle className="h-4 w-4 text-primary" />
                          ) : (
                            <Clock className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">{signal.reason}</p>

                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div className="rounded bg-muted p-2">
                          <p className="text-xs text-muted-foreground mb-1">Entry</p>
                          <p className="text-sm font-bold text-foreground font-mono">${signal.entry}</p>
                        </div>
                        <div className="rounded bg-muted p-2">
                          <p className="text-xs text-muted-foreground mb-1">Target</p>
                          <p className="text-sm font-bold text-primary font-mono">${signal.target}</p>
                        </div>
                        <div className="rounded bg-muted p-2">
                          <p className="text-xs text-muted-foreground mb-1">Stop Loss</p>
                          <p className="text-sm font-bold text-destructive font-mono">${signal.stopLoss}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          {signal.indicators.map((indicator, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {indicator}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={signal.confidence} className="w-20 h-2" />
                          <span className="text-xs font-mono text-muted-foreground">{signal.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Technical Analysis - {selectedAsset}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="levels">Key Levels</TabsTrigger>
                      <TabsTrigger value="indicators">Indicators</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview" className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg border border-border p-4">
                          <p className="text-sm text-muted-foreground mb-2">Trend</p>
                          <p className="text-lg font-bold text-primary">{technicalAnalysis.trend}</p>
                        </div>
                        <div className="rounded-lg border border-border p-4">
                          <p className="text-sm text-muted-foreground mb-2">Strength</p>
                          <div className="flex items-center gap-2">
                            <Progress value={technicalAnalysis.strength} className="flex-1" />
                            <span className="text-sm font-mono">{technicalAnalysis.strength}%</span>
                          </div>
                        </div>
                        <div className="rounded-lg border border-border p-4">
                          <p className="text-sm text-muted-foreground mb-2">Volatility</p>
                          <p className="text-lg font-bold text-foreground">{technicalAnalysis.volatility}</p>
                        </div>
                        <div className="rounded-lg border border-border p-4">
                          <p className="text-sm text-muted-foreground mb-2">Volume</p>
                          <p className="text-lg font-bold text-foreground">{technicalAnalysis.volume}</p>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="levels" className="space-y-4 mt-4">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-3">Support Levels</h4>
                        <div className="space-y-2">
                          {technicalAnalysis.support.map((level, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded bg-primary/5">
                              <span className="text-sm text-muted-foreground">S{i + 1}</span>
                              <span className="font-mono font-bold text-primary">${level}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-3">Resistance Levels</h4>
                        <div className="space-y-2">
                          {technicalAnalysis.resistance.map((level, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded bg-destructive/5">
                              <span className="text-sm text-muted-foreground">R{i + 1}</span>
                              <span className="font-mono font-bold text-destructive">${level}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="indicators" className="space-y-3 mt-4">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <span className="text-sm text-muted-foreground">RSI (14)</span>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          68 - Bullish
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <span className="text-sm text-muted-foreground">MACD</span>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          Bullish Crossover
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <span className="text-sm text-muted-foreground">Moving Average (50)</span>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          Above MA
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <span className="text-sm text-muted-foreground">Bollinger Bands</span>
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                          Mid-Range
                        </Badge>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    AI Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiInsights.map((insight, index) => (
                    <div key={index} className="rounded-lg border border-border bg-background p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div
                          className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
                            insight.impact === "high" ? "bg-primary/10" : "bg-accent/10",
                          )}
                        >
                          {insight.impact === "high" ? (
                            <AlertCircle className="h-4 w-4 text-primary" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-accent" />
                          )}
                        </div>
                        <div className="flex-1">
                          <Badge variant="secondary" className="text-xs mb-2">
                            {insight.type}
                          </Badge>
                          <h4 className="font-bold text-sm text-foreground mb-1">{insight.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{insight.description}</p>
                          <div className="flex items-center gap-2">
                            <Progress value={insight.confidence} className="flex-1 h-1.5" />
                            <span className="text-xs font-mono text-muted-foreground">{insight.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Generate New Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
