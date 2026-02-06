
import React from 'react';
import StatCard from './StatCard';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProjectsOverview = () => {
  const mockSparkData = [
    { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
  ];

  const barData = [
    { name: 'Jan', value: 40 }, { name: 'Feb', value: 30 }, { name: 'Mar', value: 60 }, { name: 'Apr', value: 45 }, { name: 'May', value: 80 }, { name: 'Jun', value: 55 }, { name: 'Jul', value: 65 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between">
           <div className="space-y-4">
             <h4 className="text-sm font-bold text-gray-900">Project Overview</h4>
             <div className="grid grid-cols-2 gap-x-12 gap-y-3">
                {[
                  { label: 'Project Name', value: 'Albert House' },
                  { label: 'Sector', value: 'Residential' },
                  { label: 'Project Status', value: 'Construction' },
                  { label: 'Project Type', value: 'Refurbishment' },
                  { label: 'Number of Storeys', value: '19' },
                  { label: 'BS Gateway', value: '02' },
                  { label: 'Business Address', value: 'Lone Lane, London SE1 7JB' },
                ].map((item, idx) => (
                  <div key={idx} className={`text-xs ${item.label === 'Business Address' ? 'col-span-2' : ''}`}>
                    <p className="text-gray-400">{item.label}</p>
                    <p className="text-gray-900 font-semibold">{item.value}</p>
                  </div>
                ))}
             </div>
           </div>
           
           <div className="mt-8 md:mt-0 md:pl-12 md:border-l border-gray-100">
             <h4 className="text-sm font-bold text-gray-900 mb-4">Site Activity</h4>
             <div className="space-y-3">
               {[
                 { ref: 'E', type: 'Monthly Cost Report', uploader: 'ABC Consultants LTD', date: '25/08/2024' },
                 { ref: '0', type: 'Monthly Programme Report', uploader: 'ABC Consultants LTD', date: '25/08/2024' },
                 { ref: 'A', type: 'Contractor Risk Register', uploader: 'ABC Consultants LTD', date: '25/08/2024' },
               ].map((act, idx) => (
                 <div key={idx} className="flex items-center space-x-3 text-[10px]">
                   <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">{act.ref}</div>
                   <div>
                     <p className="text-gray-900 font-bold">{act.type}</p>
                     <p className="text-gray-400">{act.uploader} • {act.date}</p>
                   </div>
                 </div>
               ))}
             </div>
           </div>
        </div>

        <StatCard title="Total number of Project Risk" value="120" percentage="+12% vs last month" chartData={mockSparkData} color="#ef4444" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
           <h4 className="text-sm font-bold text-gray-900 mb-6">Programme Reporting</h4>
           <div className="grid grid-cols-4 gap-4 mb-6">
             {[
               { label: 'Contact Start Date', value: '24/08/2025' },
               { label: 'Contact Finish Date', value: '24/08/2025' },
               { label: 'Expect Completion Date', value: '24/08/2025' },
               { label: 'Project Delay', value: '10 Days' },
             ].map((item, idx) => (
               <div key={idx}>
                 <p className="text-[10px] text-gray-400">{item.label}</p>
                 <p className="text-xs font-bold text-gray-900">{item.value}</p>
               </div>
             ))}
           </div>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                 <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                 <Bar dataKey="value" fill="#86efac" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
         </div>

         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
           <h4 className="text-sm font-bold text-gray-900 mb-6">Cost Reporting</h4>
           <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-6">
             {[
               { label: 'Financial Forecasting', value: '£1,361,301.10', change: '£10,100.00', positive: true },
               { label: 'Variance in Total', value: '£1,361,301.10', change: '£10,100.00', positive: false },
               { label: 'Variance this Period', value: '£1,361,301.10', change: '£10,100.00', positive: true },
               { label: 'Contract Sum', value: '£1,361,301.10', change: '£10,100.00', positive: true },
             ].map((item, idx) => (
               <div key={idx} className="flex flex-col">
                 <p className="text-[10px] text-gray-400">{item.label}</p>
                 <div className="flex items-center space-x-2">
                   <p className="text-xs font-bold text-gray-900">{item.value}</p>
                   <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${item.positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{item.change}</span>
                 </div>
               </div>
             ))}
           </div>
           <div className="h-48">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={barData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                 <Tooltip />
                 <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} dot={{r: 4, fill: '#22c55e'}} />
               </LineChart>
             </ResponsiveContainer>
           </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Golden Thread', value: '80%', change: '+05%' },
          { label: 'Health & Safety File', value: '50%', change: '+08%' },
          { label: 'Section 38 Building Safety Case', value: '65%', change: '+01%' },
          { label: 'Planning Conditions', value: '75%', change: '+01%' },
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

export default ProjectsOverview;
