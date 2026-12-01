import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export default function OrganizationTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 12, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="organizationTrendFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0068bd" stopOpacity={0.18} />
            <stop offset="95%" stopColor="#0068bd" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(17, 24, 39, 0.07)" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#6b7487', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
        />
        <YAxis
          allowDecimals={false}
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#6b7487', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#ffffff',
            border: '1px solid rgba(17, 24, 39, 0.09)',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
            fontSize: '12px',
          }}
        />
        <Area
          type="monotone"
          dataKey="applications"
          name="Pendaftar"
          stroke="#0068bd"
          strokeWidth={2}
          fill="url(#organizationTrendFill)"
          activeDot={{ r: 4, fill: '#08254d', stroke: '#ffffff', strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
