"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Generate mock order book data
const generateOrderBook = () => {
  const bids = []
  const asks = []
  const price = 67234.5

  for (let i = 0; i < 10; i++) {
    bids.push({
      price: price - i * 10,
      amount: (Math.random() * 2).toFixed(4),
      total: ((price - i * 10) * Math.random() * 2).toFixed(2),
    })
    asks.push({
      price: price + i * 10,
      amount: (Math.random() * 2).toFixed(4),
      total: ((price + i * 10) * Math.random() * 2).toFixed(2),
    })
  }

  return { bids, asks: asks.reverse() }
}

export function OrderBook() {
  const { bids, asks } = generateOrderBook()

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground text-sm">Order Book</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Asks (Sell Orders) */}
        <div className="space-y-1">
          <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground font-medium pb-1">
            <div>Price</div>
            <div className="text-right">Amount</div>
            <div className="text-right">Total</div>
          </div>
          {asks.map((ask, index) => (
            <div key={index} className="grid grid-cols-3 gap-2 text-xs relative">
              <div
                className="absolute inset-0 bg-destructive/5"
                style={{ width: `${(Number.parseFloat(ask.total) / 150000) * 100}%` }}
              />
              <div className="font-mono text-destructive relative z-10">${ask.price.toFixed(2)}</div>
              <div className="font-mono text-foreground text-right relative z-10">{ask.amount}</div>
              <div className="font-mono text-muted-foreground text-right relative z-10">${ask.total}</div>
            </div>
          ))}
        </div>

        {/* Current Price */}
        <div className="py-2 text-center border-y border-border">
          <div className="text-lg font-bold font-mono text-primary">$67,234.50</div>
          <div className="text-xs text-muted-foreground">Current Price</div>
        </div>

        {/* Bids (Buy Orders) */}
        <div className="space-y-1">
          {bids.map((bid, index) => (
            <div key={index} className="grid grid-cols-3 gap-2 text-xs relative">
              <div
                className="absolute inset-0 bg-primary/5"
                style={{ width: `${(Number.parseFloat(bid.total) / 150000) * 100}%` }}
              />
              <div className="font-mono text-primary relative z-10">${bid.price.toFixed(2)}</div>
              <div className="font-mono text-foreground text-right relative z-10">{bid.amount}</div>
              <div className="font-mono text-muted-foreground text-right relative z-10">${bid.total}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
