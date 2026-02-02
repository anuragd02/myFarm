"use client"

import * as React from "react"

type ChartProps = {
  children: React.ReactNode
  data: any[]
  xField: string
  yField: string
  className?: string
}

export const ChartContainer = ({ children, data, xField, yField, className }: ChartProps) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child as React.ReactElement, { data, xField, yField })
      })}
    </div>
  )
}

type ChartTooltipProps = {
  children?: React.ReactNode
}

export const ChartTooltip = ({ children }: ChartTooltipProps) => {
  return <>{children}</>
}

type ChartTooltipContentProps = {}

export const ChartTooltipContent = ({}: ChartTooltipContentProps) => {
  return <></>
}

type ChartAreaProps = {
  className?: string
  style?: React.CSSProperties
}

export const ChartArea = ({ className, style }: ChartAreaProps) => {
  return <div className={className} style={style}></div>
}

type ChartLineProps = {
  className?: string
  style?: React.CSSProperties
}

export const ChartLine = ({ className, style }: ChartLineProps) => {
  return <div className={className} style={style}></div>
}

type ChartXAxisProps = {
  tickCount?: number
  tickFormatter?: (value: string) => string
}

export const ChartXAxis = ({ tickCount, tickFormatter }: ChartXAxisProps) => {
  return <></>
}

type ChartYAxisProps = {}

export const ChartYAxis = ({}: ChartYAxisProps) => {
  return <></>
}

type ChartGridProps = {}

export const ChartGrid = ({}: ChartGridProps) => {
  return <></>
}

export const Chart = () => {
  return <></>
}
