"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { MarketCard } from "@/components/market-card"
import { MarketChart } from "@/components/market-chart"
import { PriceTicker } from "@/components/price-ticker"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Zap, DollarSign, ArrowUpRight, Activity } from "lucide-react"

// Generate mock chart data
const generateChartData = (basePrice: number, points = 24) => {
  const data = []
  let price = basePrice
  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.5) * (basePrice * 0.02)
    data.push({
      time: `${i}:00`,
      price: Number.parseFloat(price.toFixed(2)),
    })
  }
  return data
}

export default function DashboardPage() {
  const [portfolioValue, setPortfolioValue] = useState(124567.89)
  const [portfolioChange, setPortfolioChange] = useState(5234.12)

  // Mock data - will be replaced with real data
  const [topMarkets, setTopMarkets] = useState([
    { symbol: "BTC/USD", name: "Bitcoin", price: "67,234.50", change: 1234.5, changePercent: 1.87, volume: "$45.2B" },
    { symbol: "ETH/USD", name: "Ethereum", price: "3,456.78", change: -45.32, changePercent: -1.29, volume: "$23.1B" },
    { symbol: "SOL/USD", name: "Solana", price: "145.67", change: 8.45, changePercent: 6.16, volume: "$3.4B" },
    { symbol: "AAPL", name: "Apple Inc.", price: "178.23", change: 2.34, changePercent: 1.33, volume: "$89.5M" },
  ])

  const aiSignals = [
    { asset: "BTC/USD", action: "BUY", confidence: 87, reason: "Strong upward momentum detected" },
    { asset: "ETH/USD", action: "HOLD", confidence: 65, reason: "Consolidation phase" },
    { asset: "SOL/USD", action: "BUY", confidence: 92, reason: "Breakout pattern confirmed" },
  ]

  const btcChartData = generateChartData(67234.5)
  const portfolioChartData = generateChartData(124567.89)

  // Simulate real-time portfolio updates
  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.5) * 1000
      setPortfolioValue((prev) => prev + change)
      setPortfolioChange((prev) => prev + change)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <PriceTicker />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-primary/20 glow-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Portfolio Value</p>
                    <p className="text-2xl font-bold text-primary font-mono glow-text">
                      ${portfolioValue.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    </p>
                    <p className="text-sm text-primary mt-1 flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3" />
                      +${portfolioChange.toFixed(2)} ({((portfolioChange / portfolioValue) * 100).toFixed(2)}%)
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 animate-pulse-glow">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20 glow-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Trades</p>
                    <p className="text-2xl font-bold text-primary font-mono glow-text">12</p>
                    <p className="text-sm text-muted-foreground mt-1">8 winning</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30">
                    <Activity className="h-6 w-6 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20 glow-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">AI Signals</p>
                    <p className="text-2xl font-bold text-primary font-mono glow-text">3</p>
                    <p className="text-sm text-muted-foreground mt-1">High confidence</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 animate-pulse-glow">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary/20 glow-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Win Rate</p>
                    <p className="text-2xl font-bold text-primary font-mono glow-text">73.5%</p>
                    <p className="text-sm text-primary mt-1">+2.3% this week</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Portfolio Chart */}
            <div className="lg:col-span-2">
              <MarketChart title="Portfolio Performance (24h)" data={portfolioChartData} />
            </div>

            {/* Bitcoin Chart */}
            <div>
              <MarketChart title="BTC/USD (24h)" data={btcChartData} color="hsl(var(--accent))" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Market Overview */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-card border-primary/20 glow-border">
                <CardHeader>
                  <CardTitle className="text-primary glow-text">Top Markets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {topMarkets.map((market) => (
                      <MarketCard key={market.symbol} {...market} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Signals */}
            <div className="space-y-6">
              <Card className="bg-card border-primary/20 glow-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-primary glow-text">AI Signals</CardTitle>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    Live
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiSignals.map((signal, index) => (
                    <div key={index} className="rounded-lg border border-primary/30 bg-background/50 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-bold text-primary">{signal.asset}</span>
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded ${
                            signal.action === "BUY"
                              ? "bg-primary/20 text-primary border border-primary/30"
                              : "bg-accent/20 text-accent border border-accent/30"
                          }`}
                        >
                          {signal.action}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{signal.reason}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full glow-strong"
                            style={{ width: `${signal.confidence}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-primary">{signal.confidence}%</span>
                      </div>
                    </div>
                  ))}

                  <Button className="w-full bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30 glow-border">
                    View All Signals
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
