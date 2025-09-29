
import React from 'react';
import { Feature } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ValueTraceChartProps {
  data: Feature[];
}

export const ValueTraceChart: React.FC<ValueTraceChartProps> = ({ data }) => {
  const chartData = data.map(feature => ({
    name: feature.name,
    'Estimated Value': feature.estimatedValue,
    'Actual Cost': feature.actualCost,
  }));
  
  if (data.length === 0) {
    return (
        <div className="flex items-center justify-center h-64 bg-slate-800/50 rounded-lg">
            <p className="text-slate-400">No launched features to display chart.</p>
        </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          margin={{
            top: 5, right: 20, left: 30, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value: number) => `$${value/1000}k`} />
          <Tooltip 
             contentStyle={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.9)', 
                borderColor: '#475569',
                borderRadius: '0.5rem',
             }}
             labelStyle={{ color: '#cbd5e1' }}
             formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Legend wrapperStyle={{fontSize: "14px"}}/>
          <Bar dataKey="Estimated Value" fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Actual Cost" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
