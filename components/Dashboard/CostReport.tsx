
import React, { useState, useRef, useMemo } from 'react';
import { Plus, Upload, Download, Filter, Maximize2, Trash2, ChevronDown, CheckCircle2, Loader2, X, AlertCircle } from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { COST_BREAKDOWN_DATA, MOCK_CHART_DATA } from '../../constants';
import { CostItem } from '../../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

const CostReportDashboard = () => {
  const [data, setData] = useState<CostItem[]>(COST_BREAKDOWN_DATA);
  const [columns, setColumns] = useState<string[]>([
    'ICMS2', 'Item', 'Contract Sum', 'Certified Payments', 
    'Accrued Payments', 'Total Expenditure', 'Variance Total', 
    'Variance Period', 'Updated At'
  ]);
  
  // Chart and Filtering States
  const [selectedMonth, setSelectedMonth] = useState('All Months');
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);
  const availableMonths = useMemo(() => ['All Months', ...MOCK_CHART_DATA.map(d => d.name)], []);

  // States for modals and UI feedback
  const [isUploading, setIsUploading] = useState(false);
  const [mappingStep, setMappingStep] = useState<'none' | 'mapping' | 'success'>('none');
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  
  const [isColModalOpen, setIsColModalOpen] = useState(false);
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [newVal, setNewVal] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredChartData = useMemo(() => {
    if (selectedMonth === 'All Months') return MOCK_CHART_DATA;
    return MOCK_CHART_DATA.filter(item => item.name === selectedMonth);
  }, [selectedMonth]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setMappingStep('mapping');
      
      // Simulate mapping process
      setTimeout(() => {
        setIsUploading(false);
        setMappingStep('success');
        
        const newItem: CostItem = {
          icms2: '4.01.000.000',
          item: `Uploaded: ${file.name.split('.')[0]}`,
          contractSum: 22500,
          certifiedPayments: 5000,
          accruedPayments: 5000,
          totalExpenditure: 5000,
          varianceTotal: 0,
          variancePeriod: 0,
          updatedAt: new Date().toLocaleDateString(),
          updatedBy: 'Patrick'
        };
        setData(prev => [newItem, ...prev]);
        
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 2000);
    }
  };

  const closeUploadFlow = () => {
    setMappingStep('none');
    showNotification('Document uploaded and mapped successfully!');
  };

  const handleDownloadExcel = () => {
    showNotification('Preparing download...', 'info');
    setTimeout(() => {
      const headers = columns.join(',');
      const rows = data.map(item => 
        `${item.icms2},${item.item},${item.contractSum},${item.certifiedPayments},${item.accruedPayments},${item.totalExpenditure},${item.varianceTotal},${item.variancePeriod},${item.updatedAt}`
      ).join('\n');
      const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`;
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "albert_house_cost_report.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 800);
  };

  const handleAddColumn = (e: React.FormEvent) => {
    e.preventDefault();
    if (newVal.trim()) {
      setColumns(prev => [...prev, newVal.trim()]);
      setIsColModalOpen(false);
      setNewVal('');
      showNotification(`Column "${newVal}" added successfully.`);
    }
  };

  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (newVal.trim()) {
      const newItem: CostItem = {
        icms2: 'SECTION',
        item: `--- ${newVal.trim().toUpperCase()} ---`,
        contractSum: 0,
        certifiedPayments: 0,
        accruedPayments: 0,
        totalExpenditure: 0,
        varianceTotal: 0,
        variancePeriod: 0,
        updatedAt: '-',
        updatedBy: '-'
      };
      setData(prev => [...prev, newItem]);
      setIsSectionModalOpen(false);
      setNewVal('');
      showNotification(`Section "${newVal}" created.`);
    }
  };

  const handleDeleteRow = (index: number) => {
    setData(prev => prev.filter((_, i) => i !== index));
    showNotification('Row removed.');
  };

  return (
    <div className="relative space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-8 z-50 flex items-center space-x-3 bg-white border border-gray-100 shadow-2xl p-4 rounded-xl animate-in slide-in-from-right duration-300">
          <div className={`p-2 rounded-full ${notification.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">{notification.message}</p>
            <p className="text-[10px] text-gray-500">Synced with project database.</p>
          </div>
        </div>
      )}

      {/* Upload & Mapping Simulation Overlays */}
      {mappingStep === 'mapping' && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center space-y-6 max-w-sm w-full text-center">
            <div className="relative h-20 w-20">
               <Loader2 className="animate-spin text-green-500 w-full h-full" />
               <Upload className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400" size={24} />
            </div>
            <div className="space-y-2">
              <p className="font-bold text-xl text-gray-900">Mapping Document...</p>
              <p className="text-sm text-gray-500 leading-relaxed">Identifying ICMS2 codes and aligning contractor item descriptions to portal standards.</p>
            </div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
               <div className="bg-green-500 h-full animate-progress-fast"></div>
            </div>
          </div>
        </div>
      )}

      {mappingStep === 'success' && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center space-y-6 max-w-sm w-full text-center animate-in zoom-in duration-300">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center">
               <CheckCircle2 className="text-green-500" size={48} />
            </div>
            <div className="space-y-2">
              <p className="font-bold text-xl text-gray-900">Upload Successful!</p>
              <p className="text-sm text-gray-500">Document has been parsed and mapped to 12 new cost line items.</p>
            </div>
            <button 
              onClick={closeUploadFlow}
              className="w-full py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors"
            >
              Finish & Review
            </button>
          </div>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".xlsx,.xls,.csv" 
        onChange={handleFileChange}
      />

      {/* Column Modal */}
      <Modal isOpen={isColModalOpen} onClose={() => setIsColModalOpen(false)} title="Add New Column">
        <form onSubmit={handleAddColumn} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Column Name</label>
            <input
              type="text"
              value={newVal}
              onChange={(e) => setNewVal(e.target.value)}
              placeholder="e.g. Projected Cost"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 text-sm"
              autoFocus
            />
          </div>
          <button type="submit" className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-lg shadow-green-100">
            Add Column
          </button>
        </form>
      </Modal>

      {/* Section Modal */}
      <Modal isOpen={isSectionModalOpen} onClose={() => setIsSectionModalOpen(false)} title="Add New Section">
        <form onSubmit={handleAddSection} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Section Header</label>
            <input
              type="text"
              value={newVal}
              onChange={(e) => setNewVal(e.target.value)}
              placeholder="e.g. Site Overheads"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 text-sm"
              autoFocus
            />
          </div>
          <button type="submit" className="w-full py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors">
            Create Section
          </button>
        </form>
      </Modal>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-bold text-gray-900">Albert House</h2>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleUploadClick}
            className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-black transition-colors transform active:scale-95"
          >
            <Upload size={16} />
            <span>Upload Excel</span>
          </button>
          <button 
            onClick={handleDownloadExcel}
            className="flex items-center space-x-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors transform active:scale-95"
          >
            <Download size={16} />
            <span>Download Excel</span>
          </button>
        </div>
      </div>

      {/* Cost Summary Grid */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
        <h3 className="text-sm font-bold text-gray-900 mb-6">Cost Summary</h3>
        <div className="flex space-x-4 min-w-max text-center">
          <div className="border-r border-gray-100 pr-4 flex flex-col justify-center min-w-[120px]">
             <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase">Contract Sum</p>
             <p className="text-lg font-bold text-gray-900">£264,000.00</p>
          </div>
          {[
            { label: 'Aquisition' },
            { label: 'Construction' },
            { label: 'Renewal' },
            { label: 'Operation' },
            { label: 'Maintenance' },
            { label: 'End of Life' },
            { label: 'Change Control' },
            { label: 'Others' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1 min-w-[100px]">
              <p className="text-[10px] font-bold text-gray-900 mb-2 whitespace-nowrap">{item.label}</p>
              <div className="bg-gray-50 p-2 rounded">
                 <p className="text-[9px] text-gray-400 font-bold uppercase">£264,000.00</p>
                 <p className="text-[9px] text-gray-400">Cost to Date</p>
                 <p className="text-[9px] text-gray-900 font-bold">£264,000.00</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Summary Breakdown Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-gray-50 flex items-center justify-between border-b border-gray-100">
           <h4 className="text-xs font-bold text-gray-900 uppercase">Cost Summary Breakdown</h4>
           <div className="flex items-center space-x-2">
             <button 
               onClick={() => { setIsColModalOpen(true); setNewVal(''); }}
               className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-200 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-100 transition-colors shadow-sm"
             >
               <Plus size={12} /> <span>Add new column</span>
             </button>
             <button 
               onClick={() => { setIsSectionModalOpen(true); setNewVal(''); }}
               className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-200 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-100 transition-colors shadow-sm"
             >
               <Plus size={12} /> <span>Add new section</span>
             </button>
             <div className="h-6 w-px bg-gray-200 mx-2"></div>
             <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-colors"><Maximize2 size={14}/></button>
             <button className="p-1.5 text-gray-400 hover:text-gray-900 transition-colors"><Filter size={14}/></button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[10px] text-left">
            <thead className="bg-[#fdfdfd]">
              <tr className="border-b border-gray-100">
                {columns.map((col, idx) => (
                  <th key={idx} className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight whitespace-nowrap">
                    {col}
                  </th>
                ))}
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${row.icms2 === 'SECTION' ? 'bg-gray-100/40 font-bold' : ''}`}>
                   <td className="px-4 py-3 text-gray-400">{row.icms2}</td>
                   <td className={`px-4 py-3 font-medium ${row.icms2 === 'SECTION' ? 'text-[#22c55e]' : 'text-gray-700'}`}>
                     {row.item}
                   </td>
                   <td className="px-4 py-3 font-medium text-gray-900">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.contractSum.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-600">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.certifiedPayments.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-600">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.accruedPayments.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-600">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.totalExpenditure.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-600">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.varianceTotal.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-600">
                     {row.icms2 === 'SECTION' ? '-' : `£${row.variancePeriod.toLocaleString(undefined, {minimumFractionDigits: 1})}`}
                   </td>
                   <td className="px-4 py-3 text-gray-400">{row.updatedAt}</td>
                   {columns.slice(9).map((_, i) => (
                     <td key={i} className="px-4 py-3 text-gray-400">-</td>
                   ))}
                   <td className="px-4 py-3 text-right">
                     <button 
                        onClick={() => handleDeleteRow(idx)}
                        className="p-1.5 text-gray-300 hover:text-red-500 transition-colors hover:bg-red-50 rounded"
                     >
                       <Trash2 size={14}/>
                     </button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cashflow Chart Section */}
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <h4 className="text-sm font-bold text-gray-900 w-full md:w-auto">Cashflow</h4>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#82ca9d]"></span>
                <span className="text-[11px] font-bold text-gray-700">Forecast</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]"></span>
                <span className="text-[11px] font-bold text-gray-700">Actual</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <button 
                  onClick={() => setIsMonthDropdownOpen(!isMonthDropdownOpen)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] font-bold text-gray-700 hover:bg-gray-100 transition-colors min-w-[100px] justify-between"
                >
                  <span>{selectedMonth}</span>
                  <ChevronDown size={12} className={`transition-transform duration-200 ${isMonthDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMonthDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsMonthDropdownOpen(false)}></div>
                    <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-20 py-1 max-h-48 overflow-y-auto animate-in slide-in-from-top-2 duration-200">
                      {availableMonths.map((m) => (
                        <button
                          key={m}
                          onClick={() => {
                            setSelectedMonth(m);
                            setIsMonthDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-[11px] hover:bg-gray-50 transition-colors ${selectedMonth === m ? 'bg-green-50 text-green-700 font-bold' : 'text-gray-600'}`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] font-bold text-gray-700 hover:bg-gray-100 transition-colors">
                  <span>Bar</span>
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>
          </div>

          <button className="p-1.5 text-gray-300 hover:text-[#22c55e] transition-colors w-full md:w-auto flex justify-end">
            <Filter size={18}/>
          </button>
        </div>

        <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <ComposedChart data={filteredChartData}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
               <XAxis 
                  dataKey="name" 
                  fontSize={10} 
                  axisLine={false} 
                  tickLine={false} 
                  dy={10}
                  tick={{fill: '#9ca3af'}}
               />
               <YAxis 
                  fontSize={10} 
                  axisLine={false} 
                  tickLine={false} 
                  tickFormatter={(val) => val.toLocaleString()}
                  tick={{fill: '#9ca3af'}}
               />
               <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
               />
               <Legend 
                  verticalAlign="top" 
                  align="center" 
                  iconType="rect" 
                  wrapperStyle={{paddingBottom: '40px', fontSize: '11px', fontWeight: 'bold'}} 
               />
               <Bar 
                  dataKey="monthly" 
                  name="Forecast Monthly" 
                  fill="#82ca9d" 
                  barSize={selectedMonth === 'All Months' ? 60 : 120}
               />
               <Line 
                  type="monotone" 
                  dataKey="cumulative" 
                  name="Forecast Cumulative" 
                  stroke="#22d3ee" 
                  strokeWidth={2} 
                  dot={{r: 3, fill: '#22d3ee', strokeWidth: 0}}
                  activeDot={{r: 5, strokeWidth: 0}}
               />
             </ComposedChart>
           </ResponsiveContainer>
        </div>
      </div>

      <style>{`
        @keyframes progress-fast {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress-fast 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CostReportDashboard;
