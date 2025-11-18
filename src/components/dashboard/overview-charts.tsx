'use client';

import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
    ChartContainer,
    ChartTooltipContent,
  } from "@/components/ui/chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';

const skillData = [
  { name: 'Problem Solving', proficiency: 80, fill: "var(--color-chart-1)" },
  { name: 'Communication', proficiency: 90, fill: "var(--color-chart-1)" },
  { name: 'Math', proficiency: 65, fill: "var(--color-chart-1)" },
  { name: 'Writing', proficiency: 75, fill: "var(--color-chart-1)" },
  { name: 'Organizing', proficiency: 88, fill: "var(--color-chart-1)" },
];

const interestData = [
    { month: 'Jan', tech: 4, art: 6, science: 3 },
    { month: 'Feb', tech: 5, art: 5, science: 4 },
    { month: 'Mar', tech: 7, art: 6, science: 5 },
    { month: 'Apr', tech: 6, art: 7, science: 6 },
    { month: 'May', tech: 8, art: 6, science: 7 },
    { month: 'Jun', tech: 9, art: 8, science: 8 },
]


export function OverviewCharts() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
            <CardHeader>
                <CardTitle>Skill Proficiency</CardTitle>
                <CardDescription>Your estimated proficiency in key skills.</CardDescription>
            </CardHeader>
            <CardContent>
            <ChartContainer config={{}} className="h-[250px] w-full">
                <BarChart data={skillData} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" dataKey="proficiency" hide />
                    <YAxis type="category" dataKey="name" width={100} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                    <Bar dataKey="proficiency" radius={5} />
                </BarChart>
            </ChartContainer>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Interest Trends</CardTitle>
                <CardDescription>Your interest levels over the past 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
            <ChartContainer config={{}} className="h-[250px] w-full">
                <LineChart data={interestData} margin={{ right: 20, left: -20}}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="tech" stroke="var(--color-chart-1)" strokeWidth={2} />
                <Line type="monotone" dataKey="art" stroke="var(--color-chart-2)" strokeWidth={2} />
                <Line type="monotone" dataKey="science" stroke="var(--color-primary)" strokeWidth={2} />
                </LineChart>
            </ChartContainer>
            </CardContent>
        </Card>
    </div>
  );
}
