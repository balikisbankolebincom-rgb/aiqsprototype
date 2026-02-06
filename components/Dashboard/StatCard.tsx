
import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface StatCardProps {
  title: string;
  value: string | number;
  percentage?: string;
  unit?: string;
  chartData: any[];
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, percentage, unit, chartData, color = "#22c55e" }) => {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-medium text-gray-500">{title}</p>
        {percentage && (
          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            {percentage}
          </span>
        )}
      </div>
      
      <div className="flex items-baseline space-x-1 mb-4">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        {unit && <span className="text-xs text-gray-400">{unit}</span>}
      </div>

      <div className="h-10 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatCard;
