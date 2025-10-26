"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useState } from "react"

interface TradingChartProps {
  pair: string
}

// Generate mock chart data
const generateChartData = (basePrice: number, points = 100) => {
  const data = []
  let price = basePrice
  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.5) * (basePrice * 0.01)
    data.push({
      time: `${Math.floor(i / 4)}:${(i % 4) * 15}`,
      price: Number.parseFloat(price.toFixed(2)),
      volume: Math.random() * 1000000,
    })
  }
  return data
}

export function TradingChart({ pair }: TradingChartProps) {
  const [timeframe, setTimeframe] = useState("1H")
  const chartData = generateChartData(67234.5)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-foreground">{pair} Chart</CardTitle>
          <div className="flex gap-2">
            {["1M", "5M", "15M", "1H", "4H", "1D"].map((tf) => (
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
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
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
              tickFormatter={(value) => `$${value.toLocaleString()}`}
              domain={["dataMin - 100", "dataMax + 100"]}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border border-border bg-background p-3 shadow-lg">
                      <div className="grid gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                          <span className="font-bold text-foreground">{payload[0].payload.time}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Price</span>
                          <span className="font-bold font-mono text-primary">
                            ${payload[0].value?.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Volume</span>
                          <span className="font-bold text-foreground">
                            ${(payload[0].payload.volume / 1000000).toFixed(2)}M
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#colorPrice)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
