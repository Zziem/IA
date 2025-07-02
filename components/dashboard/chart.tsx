"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Sample data for the chart
const data = [
  {
    month: "Jan",
    progress: 10,
    attendance: 15,
  },
  {
    month: "Feb",
    progress: 20,
    attendance: 25,
  },
  {
    month: "Mar",
    progress: 35,
    attendance: 40,
  },
  {
    month: "Apr",
    progress: 45,
    attendance: 48,
  },
  {
    month: "May",
    progress: 55,
    attendance: 60,
  },
  {
    month: "Jun",
    progress: 70,
    attendance: 75,
  },
  {
    month: "Jul",
    progress: 85,
    attendance: 80,
  },
  {
    month: "Aug",
    progress: 90,
    attendance: 95,
  },
]

export function DashboardChart() {
  return (
    <ChartContainer
      config={{
        progress: {
          label: "Progress",
          color: "hsl(var(--chart-1))",
        },
        attendance: {
          label: "Attendance",
          color: "hsl(var(--chart-2))",
        },
      }}
      className="h-[300px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line
            type="monotone"
            dataKey="progress"
            stroke="var(--color-progress)"
            strokeWidth={2}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="attendance"
            stroke="var(--color-attendance)"
            strokeWidth={2}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
