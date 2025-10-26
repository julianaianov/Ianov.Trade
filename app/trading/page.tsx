"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TradingChart } from "@/components/trading-chart"
import { OrderBook } from "@/components/order-book"

export default function TradingPage() {
  const [orderType, setOrderType] = useState<"market" | "limit" | "stop">("market")
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy")
  const [amount, setAmount] = useState("")
  const [price, setPrice] = useState("")
  const [leverage, setLeverage] = useState([1])
  const [selectedPair, setSelectedPair] = useState("BTC/USD")

  const currentPrice = 67234.5
  const balance = 10000

  const recentTrades = [
    { price: 67234.5, amount: 0.5, time: "14:32:15", type: "buy" },
    { price: 67230.2, amount: 0.3, time: "14:32:10", type: "sell" },
    { price: 67235.8, amount: 0.8, time: "14:32:05", type: "buy" },
    { price: 67228.4, amount: 0.2, time: "14:31:58", type: "sell" },
    { price: 67240.1, amount: 1.2, time: "14:31:52", type: "buy" },
  ]

  const openOrders = [
    {
      id: "1",
      pair: "BTC/USD",
      type: "Limit Buy",
      amount: 0.5,
      price: 66500,
      filled: 0,
      status: "Open",
      time: "2024-01-15 14:30",
    },
    {
      id: "2",
      pair: "ETH/USD",
      type: "Limit Sell",
      amount: 2.0,
      price: 3500,
      filled: 0.5,
      status: "Partial",
      time: "2024-01-15 14:25",
    },
  ]

  const orderHistory = [
    {
      id: "3",
      pair: "BTC/USD",
      type: "Market Buy",
      amount: 0.3,
      price: 67100,
      status: "Filled",
      time: "2024-01-15 14:20",
      pnl: 40.35,
    },
    {
      id: "4",
      pair: "SOL/USD",
      type: "Limit Sell",
      amount: 10,
      price: 145.5,
      status: "Filled",
      time: "2024-01-15 14:15",
      pnl: -12.5,
    },
    {
      id: "5",
      pair: "ETH/USD",
      type: "Market Buy",
      amount: 1.5,
      price: 3450,
      status: "Filled",
      time: "2024-01-15 14:10",
      pnl: 67.8,
    },
  ]

  const handlePlaceOrder = () => {
    console.log("[v0] Placing order:", { orderType, tradeType, amount, price, leverage: leverage[0] })
    // Order execution logic would go here
  }

  const calculateTotal = () => {
    const amountNum = Number.parseFloat(amount) || 0
    const priceNum = orderType === "market" ? currentPrice : Number.parseFloat(price) || 0
    return (amountNum * priceNum).toFixed(2)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Trading Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Select value={selectedPair} onValueChange={setSelectedPair}>
                <SelectTrigger className="w-[180px] bg-card border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BTC/USD">BTC/USD</SelectItem>
                  <SelectItem value="ETH/USD">ETH/USD</SelectItem>
                  <SelectItem value="SOL/USD">SOL/USD</SelectItem>
                  <SelectItem value="AAPL">AAPL</SelectItem>
                </SelectContent>
              </Select>
              <div>
                <p className="text-2xl font-bold text-foreground font-mono">${currentPrice.toLocaleString()}</p>
                <p className="text-sm text-primary flex items-center gap-1">
                  <ArrowUpRight className="h-3 w-3" />
                  +1,234.50 (1.87%)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Available Balance</p>
                <p className="text-lg font-bold text-foreground font-mono">${balance.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Chart and Order Book */}
            <div className="lg:col-span-3 space-y-6">
              {/* Trading Chart */}
              <TradingChart pair={selectedPair} />

              {/* Recent Trades */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Recent Trades</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                      <div>Price (USD)</div>
                      <div>Amount (BTC)</div>
                      <div>Time</div>
                      <div>Type</div>
                    </div>
                    {recentTrades.map((trade, index) => (
                      <div key={index} className="grid grid-cols-4 gap-4 text-sm py-2 hover:bg-muted/50 rounded">
                        <div className={cn("font-mono", trade.type === "buy" ? "text-primary" : "text-destructive")}>
                          ${trade.price.toLocaleString()}
                        </div>
                        <div className="font-mono text-foreground">{trade.amount}</div>
                        <div className="text-muted-foreground">{trade.time}</div>
                        <div>
                          <Badge
                            variant="outline"
                            className={cn(
                              trade.type === "buy"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-destructive/10 text-destructive border-destructive/20",
                            )}
                          >
                            {trade.type.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Orders */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="open" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="open">Open Orders ({openOrders.length})</TabsTrigger>
                      <TabsTrigger value="history">Order History</TabsTrigger>
                    </TabsList>
                    <TabsContent value="open" className="mt-4">
                      <div className="space-y-2">
                        <div className="grid grid-cols-7 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                          <div>Pair</div>
                          <div>Type</div>
                          <div>Amount</div>
                          <div>Price</div>
                          <div>Filled</div>
                          <div>Status</div>
                          <div>Action</div>
                        </div>
                        {openOrders.map((order) => (
                          <div key={order.id} className="grid grid-cols-7 gap-4 text-sm py-3 hover:bg-muted/50 rounded">
                            <div className="font-mono font-bold text-foreground">{order.pair}</div>
                            <div className="text-muted-foreground">{order.type}</div>
                            <div className="font-mono text-foreground">{order.amount}</div>
                            <div className="font-mono text-foreground">${order.price.toLocaleString()}</div>
                            <div className="text-muted-foreground">
                              {((order.filled / order.amount) * 100).toFixed(0)}%
                            </div>
                            <div>
                              <Badge
                                variant="outline"
                                className={cn(
                                  order.status === "Open"
                                    ? "bg-accent/10 text-accent border-accent/20"
                                    : "bg-primary/10 text-primary border-primary/20",
                                )}
                              >
                                {order.status}
                              </Badge>
                            </div>
                            <div>
                              <Button variant="ghost" size="sm" className="h-7 text-destructive hover:text-destructive">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="history" className="mt-4">
                      <div className="space-y-2">
                        <div className="grid grid-cols-7 gap-4 text-xs text-muted-foreground font-medium pb-2 border-b border-border">
                          <div>Pair</div>
                          <div>Type</div>
                          <div>Amount</div>
                          <div>Price</div>
                          <div>Status</div>
                          <div>P&L</div>
                          <div>Time</div>
                        </div>
                        {orderHistory.map((order) => (
                          <div key={order.id} className="grid grid-cols-7 gap-4 text-sm py-3 hover:bg-muted/50 rounded">
                            <div className="font-mono font-bold text-foreground">{order.pair}</div>
                            <div className="text-muted-foreground">{order.type}</div>
                            <div className="font-mono text-foreground">{order.amount}</div>
                            <div className="font-mono text-foreground">${order.price.toLocaleString()}</div>
                            <div>
                              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                {order.status}
                              </Badge>
                            </div>
                            <div
                              className={cn(
                                "font-mono font-bold",
                                order.pnl >= 0 ? "text-primary" : "text-destructive",
                              )}
                            >
                              {order.pnl >= 0 ? "+" : ""}${order.pnl.toFixed(2)}
                            </div>
                            <div className="text-muted-foreground text-xs">{order.time}</div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Trading Panel */}
            <div className="space-y-6">
              {/* Order Book */}
              <OrderBook />

              {/* Order Form */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Place Order</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Buy/Sell Toggle */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={tradeType === "buy" ? "default" : "outline"}
                      className={cn(
                        tradeType === "buy"
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "border-border hover:bg-muted",
                      )}
                      onClick={() => setTradeType("buy")}
                    >
                      Buy
                    </Button>
                    <Button
                      variant={tradeType === "sell" ? "default" : "outline"}
                      className={cn(
                        tradeType === "sell"
                          ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          : "border-border hover:bg-muted",
                      )}
                      onClick={() => setTradeType("sell")}
                    >
                      Sell
                    </Button>
                  </div>

                  {/* Order Type */}
                  <div className="space-y-2">
                    <Label className="text-foreground">Order Type</Label>
                    <Select value={orderType} onValueChange={(value: any) => setOrderType(value)}>
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="market">Market</SelectItem>
                        <SelectItem value="limit">Limit</SelectItem>
                        <SelectItem value="stop">Stop</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price (for limit orders) */}
                  {orderType !== "market" && (
                    <div className="space-y-2">
                      <Label className="text-foreground">Price (USD)</Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="bg-background border-border font-mono"
                      />
                    </div>
                  )}

                  {/* Amount */}
                  <div className="space-y-2">
                    <Label className="text-foreground">Amount (BTC)</Label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-background border-border font-mono"
                    />
                    <div className="flex gap-2">
                      {[25, 50, 75, 100].map((percent) => (
                        <Button
                          key={percent}
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                          onClick={() => {
                            const maxAmount = balance / currentPrice
                            setAmount(((maxAmount * percent) / 100).toFixed(4))
                          }}
                        >
                          {percent}%
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Leverage */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-foreground">Leverage</Label>
                      <span className="text-sm font-mono text-foreground">{leverage[0]}x</span>
                    </div>
                    <Slider value={leverage} onValueChange={setLeverage} min={1} max={10} step={1} className="w-full" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1x</span>
                      <span>5x</span>
                      <span>10x</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="rounded-lg bg-muted p-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total</span>
                      <span className="font-mono font-bold text-foreground">${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Fee (0.1%)</span>
                      <span className="font-mono text-muted-foreground">
                        ${(Number.parseFloat(calculateTotal()) * 0.001).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Place Order Button */}
                  <Button
                    className={cn(
                      "w-full font-bold",
                      tradeType === "buy"
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    )}
                    onClick={handlePlaceOrder}
                  >
                    {tradeType === "buy" ? "Buy" : "Sell"} {selectedPair}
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
