"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target, Zap, Award, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function AnalyticsPage() {
  const performanceMetrics = {
    totalTrades: 156,
    winningTrades: 115,
    losingTrades: 41,
    winRate: 73.7,
    avgWin: 234.5,
    avgLoss: 89.3,
    profitFactor: 2.63,
    sharpeRatio: 1.85,
  }

  const monthlyPnL = [
    { month: "Jul", profit: 1200, loss: -450 },
    { month: "Aug", profit: 2100, loss: -680 },
    { month: "Sep", profit: 1800, loss: -920 },
    { month: "Oct", profit: 3200, loss: -560 },
    { month: "Nov", profit: 2800, loss: -730 },
    { month: "Dec", profit: 3500, loss: -890 },
    { month: "Jan", profit: 4200, loss: -650 },
  ]

  const winRateData = [
    { week: "W1", rate: 68 },
    { week: "W2", rate: 72 },
    { week: "W3", rate: 70 },
    { week: "W4", rate: 75 },
    { week: "W5", rate: 73 },
    { week: "W6", rate: 78 },
    { week: "W7", rate: 74 },
  ]

  const assetPerformance = [
    { asset: "BTC/USD", trades: 45, winRate: 77.8, profit: 3245.5, roi: 8.2 },
    { asset: "ETH/USD", trades: 38, winRate: 71.1, profit: 1876.3, roi: 6.5 },
    { asset: "SOL/USD", trades: 32, winRate: 75.0, profit: 1456.8, roi: 7.8 },
    { asset: "AAPL", trades: 25, winRate: 68.0, profit: 892.4, roi: 4.3 },
    { asset: "TSLA", trades: 16, winRate: 62.5, profit: 456.2, roi: 3.1 },
  ]

  const riskMetrics = [
    { metric: "Max Drawdown", value: "-8.5%", status: "good" },
    { metric: "Avg Risk per Trade", value: "2.3%", status: "good" },
    { metric: "Risk/Reward Ratio", value: "1:2.6", status: "excellent" },
    { metric: "Volatility", value: "Medium", status: "neutral" },
  ]

  const tradingHours = [
    { hour: "00-04", trades: 5, profit: 120 },
    { hour: "04-08", trades: 12, profit: 340 },
    { hour: "08-12", trades: 45, profit: 1250 },
    { hour: "12-16", trades: 52, profit: 1680 },
    { hour: "16-20", trades: 32, profit: 890 },
    { hour: "20-24", trades: 10, profit: 280 },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-1">Analytics</h1>
            <p className="text-muted-foreground">Detailed performance metrics and insights</p>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    Excellent
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
                <p className="text-2xl font-bold text-foreground font-mono">{performanceMetrics.winRate}%</p>
                <p className="text-sm text-primary mt-2">
                  {performanceMetrics.winningTrades}/{performanceMetrics.totalTrades} trades
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Avg Win</p>
                <p className="text-2xl font-bold text-primary font-mono">${performanceMetrics.avgWin}</p>
                <p className="text-sm text-muted-foreground mt-2">Per winning trade</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Profit Factor</p>
                <p className="text-2xl font-bold text-foreground font-mono">{performanceMetrics.profitFactor}</p>
                <p className="text-sm text-muted-foreground mt-2">Gross profit/loss ratio</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Sharpe Ratio</p>
                <p className="text-2xl font-bold text-foreground font-mono">{performanceMetrics.sharpeRatio}</p>
                <p className="text-sm text-muted-foreground mt-2">Risk-adjusted return</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Monthly P&L */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Monthly Profit & Loss</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyPnL}>
                    <XAxis
                      dataKey="month"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-background p-3 shadow-sm">
                              <div className="grid gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Profit</span>
                                  <span className="font-bold text-primary">${payload[0].value}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Loss</span>
                                  <span className="font-bold text-destructive">${payload[1].value}</span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="profit" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="loss" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Win Rate Trend */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Win Rate Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={winRateData}>
                    <XAxis
                      dataKey="week"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                      domain={[60, 80]}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-background p-2 shadow-sm">
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Win Rate</span>
                                <span className="font-bold text-primary">{payload[0].value}%</span>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Asset Performance */}
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle className="text-foreground">Asset Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-6 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                  <div>Asset</div>
                  <div className="text-right">Total Trades</div>
                  <div className="text-right">Win Rate</div>
                  <div className="text-right">Total Profit</div>
                  <div className="text-right">ROI</div>
                  <div className="text-right">Performance</div>
                </div>
                {assetPerformance.map((asset) => (
                  <div key={asset.asset} className="grid grid-cols-6 gap-4 text-sm py-3 hover:bg-muted/50 rounded">
                    <div className="font-mono font-bold text-foreground">{asset.asset}</div>
                    <div className="text-right font-mono text-foreground">{asset.trades}</div>
                    <div className="text-right">
                      <Badge
                        variant="outline"
                        className={cn(
                          asset.winRate >= 70
                            ? "bg-primary/10 text-primary border-primary/20"
                            : "bg-accent/10 text-accent border-accent/20",
                        )}
                      >
                        {asset.winRate}%
                      </Badge>
                    </div>
                    <div className="text-right font-mono font-bold text-primary">${asset.profit.toFixed(2)}</div>
                    <div className="text-right font-mono text-foreground">{asset.roi}%</div>
                    <div className="text-right">
                      {asset.roi >= 6 ? (
                        <TrendingUp className="h-4 w-4 text-primary inline" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-accent inline" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Metrics */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-accent" />
                  Risk Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {riskMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <span className="text-sm text-muted-foreground">{metric.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-foreground">{metric.value}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          metric.status === "excellent"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : metric.status === "good"
                              ? "bg-accent/10 text-accent border-accent/20"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {metric.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Trading Hours Analysis */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Best Trading Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={tradingHours}>
                    <XAxis
                      dataKey="hour"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-background p-3 shadow-sm">
                              <div className="grid gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Trades</span>
                                  <span className="font-bold text-foreground">{payload[0].payload.trades}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Profit</span>
                                  <span className="font-bold text-primary">${payload[0].value}</span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="profit" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
