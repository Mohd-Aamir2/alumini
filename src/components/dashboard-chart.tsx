"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const chartData = [
  { month: 'January', newMembers: 186 },
  { month: 'February', newMembers: 305 },
  { month: 'March', newMembers: 237 },
  { month: 'April', newMembers: 73 },
  { month: 'May', newMembers: 209 },
  { month: 'June', newMembers: 214 },
];

const chartConfig = {
  newMembers: {
    label: 'New Members',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function DashboardChart() {
  return (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <RechartsBarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
        }}
      >
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar
          dataKey="newMembers"
          fill="var(--color-newMembers)"
          radius={4}
        />
      </RechartsBarChart>
    </ChartContainer>
  );
}
