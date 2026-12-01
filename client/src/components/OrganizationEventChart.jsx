import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export default function OrganizationEventChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
        <CartesianGrid stroke="rgba(17, 24, 39, 0.07)" strokeDasharray="3 3" horizontal={false} />
        <XAxis
          type="number"
          allowDecimals={false}
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#6b7487', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
        />
        <YAxis
          type="category"
          dataKey="label"
          width={120}
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#4b5565', fontSize: 11 }}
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
        <Bar dataKey="applications" name="Pendaftar" fill="#0068bd" radius={[0, 4, 4, 0]} barSize={16} />
      </BarChart>
    </ResponsiveContainer>
  );
}
