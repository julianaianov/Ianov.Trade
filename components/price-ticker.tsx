"use client"

import { useEffect, useState } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface TickerItem {
  symbol: string
  price: number
  change: number
}

export function PriceTicker() {
  const [tickers, setTickers] = useState<TickerItem[]>([
    { symbol: "BTC/USD", price: 67234.5, change: 1.87 },
    { symbol: "ETH/USD", price: 3456.78, change: -1.29 },
    { symbol: "SOL/USD", price: 145.67, change: 6.16 },
    { symbol: "AAPL", price: 178.23, change: 1.33 },
    { symbol: "TSLA", price: 242.84, change: -0.45 },
    { symbol: "GOOGL", price: 142.56, change: 2.11 },
  ])

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers((prev) =>
        prev.map((ticker) => ({
          ...ticker,
          price: ticker.price + (Math.random() - 0.5) * 10,
          change: ticker.change + (Math.random() - 0.5) * 0.5,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative overflow-hidden bg-card border-y border-border py-3">
      <div className="flex animate-scroll gap-8">
        {[...tickers, ...tickers].map((ticker, index) => (
          <div key={index} className="flex items-center gap-3 whitespace-nowrap">
            <span className="font-mono font-bold text-foreground">{ticker.symbol}</span>
            <span className="font-mono text-foreground">${ticker.price.toFixed(2)}</span>
            <span
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                ticker.change >= 0 ? "text-primary" : "text-destructive",
              )}
            >
              {ticker.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(ticker.change).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
