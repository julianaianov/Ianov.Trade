"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MarketCardProps {
  symbol: string
  name: string
  price: string
  change: number
  changePercent: number
  volume?: string
}

export function MarketCard({ symbol, name, price, change, changePercent, volume }: MarketCardProps) {
  const isPositive = change >= 0

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-foreground font-mono">{symbol}</h3>
            <p className="text-xs text-muted-foreground">{name}</p>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
              isPositive ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive",
            )}
          >
            {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {changePercent.toFixed(2)}%
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-2xl font-bold text-foreground font-mono">${price}</p>
          <p className={cn("text-sm font-medium", isPositive ? "text-primary" : "text-destructive")}>
            {isPositive ? "+" : ""}
            {change.toFixed(2)}
          </p>
          {volume && <p className="text-xs text-muted-foreground">Vol: {volume}</p>}
        </div>
      </CardContent>
    </Card>
  )
}
