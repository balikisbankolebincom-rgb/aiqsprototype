
import React, { useState } from 'react';
import { Search, Filter, Plus, Trash2, Download, Activity, X } from 'lucide-react';
import StatCard from './StatCard';
import { PROJECTS } from '../../constants';
import { Project } from '../../types';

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
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-10 animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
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

const HomeDashboard = () => {
  const [projectList, setProjectList] = useState<Project[]>(PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectIds, setSelectedProjectIds] = useState<Set<string>>(new Set());
  
  // Form State
  const [newProject, setNewProject] = useState<Omit<Project, 'id'>>({
    name: '',
    type: 'Refurbishment',
    sector: 'Residential',
    location: '',
    stage: 'Initial',
    status: 'Active',
    owner: 'Patrick King'
  });

  const mockSparkData = [
    { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
  ];

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const project: Project = {
      ...newProject,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProjectList([project, ...projectList]);
    setIsModalOpen(false);
    setNewProject({
      name: '',
      type: 'Refurbishment',
      sector: 'Residential',
      location: '',
      stage: 'Initial',
      status: 'Active',
      owner: 'Patrick King'
    });
  };

  const handleDeleteSelected = () => {
    if (selectedProjectIds.size === 0) {
      alert("Please select at least one project to delete.");
      return;
    }
    if (confirm(`Are you sure you want to delete ${selectedProjectIds.size} project(s)?`)) {
      setProjectList(prev => prev.filter(p => !selectedProjectIds.has(p.id)));
      setSelectedProjectIds(new Set());
    }
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Type', 'Sector', 'Location', 'Stage', 'Status', 'Owner'];
    const rows = filteredProjects.map(p => [
      p.id, p.name, p.type, p.sector, `"${p.location}"`, p.stage, p.status, p.owner
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "projects_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSelectProject = (id: string) => {
    const newSelected = new Set(selectedProjectIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedProjectIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedProjectIds.size === filteredProjects.length) {
      setSelectedProjectIds(new Set());
    } else {
      setSelectedProjectIds(new Set(filteredProjects.map(p => p.id)));
    }
  };

  const filteredProjects = projectList.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Add Project Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add new Project"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Project Name</label>
              <input 
                required
                type="text"
                placeholder="e.g. Albert House Phase 2"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.name}
                onChange={e => setNewProject({...newProject, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Type</label>
              <select 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.type}
                onChange={e => setNewProject({...newProject, type: e.target.value})}
              >
                <option>Refurbishment</option>
                <option>New Build</option>
                <option>Fit-out</option>
                <option>Demolition</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Sector</label>
              <select 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.sector}
                onChange={e => setNewProject({...newProject, sector: e.target.value})}
              >
                <option>Residential</option>
                <option>Commercial</option>
                <option>Industrial</option>
                <option>Healthcare</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Location</label>
              <input 
                required
                type="text"
                placeholder="Address or coordinates"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.location}
                onChange={e => setNewProject({...newProject, location: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Stage</label>
              <select 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.stage}
                onChange={e => setNewProject({...newProject, stage: e.target.value})}
              >
                <option>Initial</option>
                <option>Planning</option>
                <option>Pre-Construction</option>
                <option>Construction</option>
                <option>Handover</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Status</label>
              <select 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:outline-none text-sm"
                value={newProject.status}
                onChange={e => setNewProject({...newProject, status: e.target.value as 'Active' | 'Inactive'})}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-[#22c55e] text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-green-100 hover:bg-green-600 transition-all active:scale-[0.98]"
            >
              Create Project
            </button>
          </div>
        </form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="col-span-1 lg:col-span-1 bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <h4 className="text-sm font-bold text-gray-900 mb-4">Business Overview</h4>
          <div className="space-y-3">
            {[
              { label: 'Client Name', value: 'Patrick King' },
              { label: 'Company', value: 'Construction' },
              { label: 'Project Role', value: 'Project Manager' },
              { label: 'Business Address', value: 'Tyttenhanger House St. Albans AL4 OPGx' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-gray-400">{item.label}</span>
                <span className="text-gray-900 font-semibold text-right max-w-[120px]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <StatCard title="Employment Opportunities Created" value="82%" percentage="+15%" chartData={mockSparkData} />
        <StatCard title="Client Satisfaction" value="62.5%" percentage="+11%" chartData={mockSparkData} />
        <StatCard title="Number of New Homes" value="162" percentage="+10%" chartData={mockSparkData} />
        <StatCard title="Zero Carbon Target (GHG)" value="26,031" unit="kWH" chartData={mockSparkData} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {[
          { label: 'Business Insight', subtitle: 'Dashboard' },
          { label: 'Project Outcomes', subtitle: 'Dashboard' },
          { label: 'Social Value', subtitle: 'Dashboard' },
          { label: 'Risk Management', subtitle: 'Dashboard' },
          { label: 'Net Zero Carbon', subtitle: 'Dashboard' },
          { label: 'Cost Management', subtitle: 'Dashboard' },
          { label: 'Fund Management', subtitle: 'Dashboard' },
          { label: 'Data Management', subtitle: 'Dashboard' },
        ].map((dash, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-green-200 transition-colors cursor-pointer group">
            <div className="mb-2 text-[#22c55e] opacity-50 group-hover:opacity-100 transition-opacity">
               <Activity size={16} />
            </div>
            <p className="text-[10px] font-bold text-gray-900 uppercase tracking-tighter">{dash.label}</p>
            <p className="text-[10px] font-medium text-gray-400">{dash.subtitle}</p>
            <p className="text-[8px] text-gray-400 mt-2 line-clamp-2">Get complete overview of all your project deliverables.</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Project Lists</h3>
            <p className="text-xs text-gray-400">Manage/open/add to favourites.</p>
          </div>

          <div className="flex items-center space-x-3">
             <button 
                onClick={handleDeleteSelected}
                className={`flex items-center space-x-2 text-xs transition-colors py-2 px-3 rounded-lg ${selectedProjectIds.size > 0 ? 'text-red-500 hover:bg-red-50' : 'text-gray-400 cursor-not-allowed'}`}
             >
               <Trash2 size={16} />
               <span>Delete</span>
             </button>
             <button 
                onClick={handleExportCSV}
                className="flex items-center space-x-2 text-xs text-gray-500 hover:bg-gray-50 transition-colors py-2 px-3 rounded-lg"
             >
               <Download size={16} />
               <span>Export</span>
             </button>
             <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#22c55e] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-lg shadow-green-100 hover:bg-green-600 transition-colors transform active:scale-95"
             >
               <Plus size={16} />
               <span>Add new Project</span>
             </button>
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
               <input 
                type="text" 
                placeholder="Search" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs w-64 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
               />
             </div>
             <button className="flex items-center space-x-2 text-xs text-gray-500 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
               <Filter size={16} />
               <span>Filters</span>
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-100">
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider w-10">
                  <input 
                    type="checkbox" 
                    className="rounded text-green-500 focus:ring-green-500 h-4 w-4 border-gray-300 cursor-pointer" 
                    onChange={toggleSelectAll}
                    checked={filteredProjects.length > 0 && selectedProjectIds.size === filteredProjects.length}
                  />
                </th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Name</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Type</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sector</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Location</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Stage</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Owner</th>
                <th className="px-6 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProjects.length > 0 ? filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      className="rounded text-green-500 focus:ring-green-500 h-4 w-4 border-gray-300 cursor-pointer"
                      checked={selectedProjectIds.has(project.id)}
                      onChange={() => toggleSelectProject(project.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-gray-900">{project.name}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.type}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.sector}</td>
                  <td className="px-6 py-4 text-xs text-gray-500 truncate max-w-[200px]">{project.location}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.stage}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      project.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      <span className={`w-1 h-1 rounded-full mr-1.5 ${project.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.owner}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-900 transition-colors">•••</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-gray-400 text-sm">
                    No projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
