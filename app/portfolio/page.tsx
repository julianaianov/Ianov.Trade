"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wallet, TrendingUp, DollarSign, PieChart, ArrowUpRight, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import { Bar, BarChart, Cell, Pie, PieChart as RePieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function PortfolioPage() {
  const [timeframe, setTimeframe] = useState("1M")

  const portfolioStats = {
    totalValue: 124567.89,
    totalChange: 5234.12,
    totalChangePercent: 4.38,
    invested: 119333.77,
    profit: 5234.12,
    profitPercent: 4.38,
  }

  const holdings = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      amount: 1.5,
      avgPrice: 65000,
      currentPrice: 67234.5,
      value: 100851.75,
      change: 3351.75,
      changePercent: 3.44,
      allocation: 40.5,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      amount: 15,
      avgPrice: 3400,
      currentPrice: 3456.78,
      value: 51851.7,
      change: 851.7,
      changePercent: 1.67,
      allocation: 20.8,
    },
    {
      symbol: "SOL",
      name: "Solana",
      amount: 200,
      avgPrice: 140,
      currentPrice: 145.67,
      value: 29134,
      change: 1134,
      changePercent: 4.05,
      allocation: 11.7,
    },
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      amount: 150,
      avgPrice: 175,
      currentPrice: 178.23,
      value: 26734.5,
      change: 484.5,
      changePercent: 1.85,
      allocation: 10.7,
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc.",
      amount: 50,
      avgPrice: 240,
      currentPrice: 242.84,
      value: 12142,
      change: 142,
      changePercent: 1.18,
      allocation: 4.9,
    },
  ]

  const transactions = [
    {
      id: "1",
      type: "Buy",
      asset: "BTC",
      amount: 0.5,
      price: 67100,
      total: 33550,
      date: "2024-01-15 14:30",
      status: "Completed",
    },
    {
      id: "2",
      type: "Sell",
      asset: "ETH",
      amount: 2,
      price: 3500,
      total: 7000,
      date: "2024-01-15 12:15",
      status: "Completed",
    },
    {
      id: "3",
      type: "Buy",
      asset: "SOL",
      amount: 50,
      price: 145.5,
      total: 7275,
      date: "2024-01-15 10:45",
      status: "Completed",
    },
    {
      id: "4",
      type: "Buy",
      asset: "AAPL",
      amount: 50,
      price: 178,
      total: 8900,
      date: "2024-01-14 16:20",
      status: "Completed",
    },
  ]

  const allocationData = holdings.map((holding) => ({
    name: holding.symbol,
    value: holding.allocation,
    color: holding.symbol === "BTC" ? "#22c55e" : holding.symbol === "ETH" ? "#facc15" : "#71717a",
  }))

  const performanceData = [
    { month: "Aug", value: 95000 },
    { month: "Sep", value: 102000 },
    { month: "Oct", value: 98000 },
    { month: "Nov", value: 115000 },
    { month: "Dec", value: 118000 },
    { month: "Jan", value: 124567 },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">Portfolio</h1>
              <p className="text-muted-foreground">Track and manage your investments</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Portfolio Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Wallet className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    Total
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Portfolio Value</p>
                <p className="text-2xl font-bold text-foreground font-mono">
                  ${portfolioStats.totalValue.toLocaleString()}
                </p>
                <p className="text-sm text-primary flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-3 w-3" />
                  +${portfolioStats.totalChange.toFixed(2)} ({portfolioStats.totalChangePercent.toFixed(2)}%)
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Invested</p>
                <p className="text-2xl font-bold text-foreground font-mono">
                  ${portfolioStats.invested.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mt-2">Initial capital</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Profit</p>
                <p className="text-2xl font-bold text-primary font-mono">+${portfolioStats.profit.toFixed(2)}</p>
                <p className="text-sm text-primary mt-2">+{portfolioStats.profitPercent.toFixed(2)}% ROI</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <PieChart className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Assets</p>
                <p className="text-2xl font-bold text-foreground font-mono">{holdings.length}</p>
                <p className="text-sm text-muted-foreground mt-2">Diversified</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Performance Chart */}
            <Card className="lg:col-span-2 bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Portfolio Performance</CardTitle>
                  <div className="flex gap-2">
                    {["1W", "1M", "3M", "1Y", "ALL"].map((tf) => (
                      <Button
                        key={tf}
                        variant={timeframe === tf ? "default" : "outline"}
                        size="sm"
                        className={timeframe === tf ? "bg-primary text-primary-foreground" : "border-border"}
                        onClick={() => setTimeframe(tf)}
                      >
                        {tf}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceData}>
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
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-background p-2 shadow-sm">
                              <div className="grid gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Value</span>
                                  <span className="font-bold font-mono text-primary">
                                    ${payload[0].value?.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Asset Allocation */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Asset Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RePieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-background p-2 shadow-sm">
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">
                                  {payload[0].name}
                                </span>
                                <span className="font-bold text-foreground">{payload[0].value}%</span>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                  </RePieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {holdings.slice(0, 3).map((holding) => (
                    <div key={holding.symbol} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{
                            backgroundColor:
                              holding.symbol === "BTC" ? "#22c55e" : holding.symbol === "ETH" ? "#facc15" : "#71717a",
                          }}
                        />
                        <span className="text-foreground font-medium">{holding.symbol}</span>
                      </div>
                      <span className="font-mono text-muted-foreground">{holding.allocation.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Holdings */}
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle className="text-foreground">Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-8 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                  <div>Asset</div>
                  <div className="text-right">Amount</div>
                  <div className="text-right">Avg Price</div>
                  <div className="text-right">Current Price</div>
                  <div className="text-right">Value</div>
                  <div className="text-right">P&L</div>
                  <div className="text-right">Allocation</div>
                  <div className="text-right">Action</div>
                </div>
                {holdings.map((holding) => (
                  <div
                    key={holding.symbol}
                    className="grid grid-cols-8 gap-4 text-sm py-3 hover:bg-muted/50 rounded items-center"
                  >
                    <div>
                      <div className="font-bold text-foreground font-mono">{holding.symbol}</div>
                      <div className="text-xs text-muted-foreground">{holding.name}</div>
                    </div>
                    <div className="text-right font-mono text-foreground">{holding.amount}</div>
                    <div className="text-right font-mono text-muted-foreground">
                      ${holding.avgPrice.toLocaleString()}
                    </div>
                    <div className="text-right font-mono text-foreground">${holding.currentPrice.toLocaleString()}</div>
                    <div className="text-right font-mono font-bold text-foreground">
                      ${holding.value.toLocaleString()}
                    </div>
                    <div className="text-right">
                      <div
                        className={cn("font-mono font-bold", holding.change >= 0 ? "text-primary" : "text-destructive")}
                      >
                        {holding.change >= 0 ? "+" : ""}${holding.change.toFixed(2)}
                      </div>
                      <div className={cn("text-xs", holding.change >= 0 ? "text-primary" : "text-destructive")}>
                        {holding.changePercent >= 0 ? "+" : ""}
                        {holding.changePercent.toFixed(2)}%
                      </div>
                    </div>
                    <div className="text-right">
                      <Progress value={holding.allocation} className="h-2" />
                      <span className="text-xs text-muted-foreground">{holding.allocation.toFixed(1)}%</span>
                    </div>
                    <div className="text-right">
                      <Button variant="ghost" size="sm" className="h-7">
                        Trade
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transaction History */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all" className="w-full">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="buy">Buy</TabsTrigger>
                  <TabsTrigger value="sell">Sell</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="mt-4">
                  <div className="space-y-2">
                    <div className="grid grid-cols-7 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                      <div>Type</div>
                      <div>Asset</div>
                      <div className="text-right">Amount</div>
                      <div className="text-right">Price</div>
                      <div className="text-right">Total</div>
                      <div>Date</div>
                      <div>Status</div>
                    </div>
                    {transactions.map((tx) => (
                      <div key={tx.id} className="grid grid-cols-7 gap-4 text-sm py-3 hover:bg-muted/50 rounded">
                        <div>
                          <Badge
                            variant="outline"
                            className={cn(
                              tx.type === "Buy"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-destructive/10 text-destructive border-destructive/20",
                            )}
                          >
                            {tx.type}
                          </Badge>
                        </div>
                        <div className="font-mono font-bold text-foreground">{tx.asset}</div>
                        <div className="text-right font-mono text-foreground">{tx.amount}</div>
                        <div className="text-right font-mono text-foreground">${tx.price.toLocaleString()}</div>
                        <div className="text-right font-mono font-bold text-foreground">
                          ${tx.total.toLocaleString()}
                        </div>
                        <div className="text-muted-foreground text-xs">{tx.date}</div>
                        <div>
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            {tx.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
