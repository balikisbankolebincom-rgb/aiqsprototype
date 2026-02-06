
import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from './StatCard';

const OverviewDashboard = () => {
  const barData = [
    { name: 'Jan', value: 40 }, { name: 'Feb', value: 30 }, { name: 'Mar', value: 60 }, { name: 'Apr', value: 45 }, { name: 'May', value: 80 }, { name: 'Jun', value: 55 }, { name: 'Jul', value: 65 }, { name: 'Aug', value: 50 }, { name: 'Sep', value: 70 }, { name: 'Oct', value: 60 }, { name: 'Nov', value: 85 }, { name: 'Dec', value: 40 }
  ];

  const mockSparkData = [
    { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <h4 className="text-sm font-bold text-gray-900 mb-4">Business Overview</h4>
          <div className="space-y-3">
             {[
               { label: 'Client Name', value: 'Patrick King' },
               { label: 'Company', value: 'Construction' },
               { label: 'Project Role', value: 'Project Manager' },
               { label: 'Business Address', value: 'Tyttenhanger House St. Albans AL4 OPGx' },
             ].map((item, idx) => (
               <div key={idx} className="flex justify-between text-[11px]">
                 <span className="text-gray-400">{item.label}</span>
                 <span className="text-gray-900 font-semibold text-right max-w-[150px]">{item.value}</span>
               </div>
             ))}
          </div>
        </div>
        
        <StatCard title="Employment Opportunities Created" value="82%" percentage="+15%" chartData={mockSparkData} />
        <StatCard title="Client Satisfaction" value="62.5%" percentage="+15%" chartData={mockSparkData} />
        <StatCard title="Number of New Homes" value="162" percentage="+10%" chartData={mockSparkData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-sm font-bold text-gray-900">Programme Reporting</h4>
            <div className="flex space-x-6">
              <div>
                <p className="text-[10px] text-gray-400">Project Delivery Status</p>
                <p className="text-lg font-bold text-gray-900">82% <span className="text-[10px] text-green-500">+15%</span></p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Expect Completion Date</p>
                <p className="text-sm font-bold text-gray-900">24/08/2025</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Project Delay</p>
                <p className="text-sm font-bold text-gray-900">10 Days</p>
              </div>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="value" fill="#86efac" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h4 className="text-sm font-bold text-gray-900 mb-6">Funding Profile</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={3} dot={{ r: 4, fill: '#22c55e' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Golden Thread', value: '80%', change: '+05%' },
          { label: '# of Local Employment Opportunities', value: '50', change: '+08%' },
          { label: 'Training Opportunities', value: '65', change: '+01%' },
          { label: 'Trees Planted', value: '75', change: '+01%' },
          { label: 'Reduction in Waste', value: '12%', change: '+01%' },
          { label: 'Green Retrofits completed', value: '12%', change: '+09%' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-[10px] text-gray-400 mb-1">{item.label}</p>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-gray-900">{item.value}</span>
              <span className="text-[8px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">{item.change}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewDashboard;
