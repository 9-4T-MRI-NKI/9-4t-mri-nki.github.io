
import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, 
  Database, 
  BookOpen, 
  Info, 
  Github, 
  Menu, 
  X,
  ChevronRight,
  Download,
  Share2
} from 'lucide-react';

// Mock data representing brain volume growth centiles (standard in brain charts)
const centileData = [
  { age: 0, p5: 300, p50: 400, p95: 500 },
  { age: 10, p5: 800, p50: 1000, p95: 1200 },
  { age: 20, p5: 1100, p50: 1350, p95: 1550 },
  { age: 30, p5: 1150, p50: 1400, p95: 1600 },
  { age: 40, p5: 1140, p50: 1390, p95: 1580 },
  { age: 50, p5: 1100, p50: 1350, p95: 1520 },
  { age: 60, p5: 1050, p50: 1280, p95: 1450 },
  { age: 70, p5: 980, p50: 1200, p95: 1380 },
  { age: 80, p5: 900, p50: 1100, p95: 1280 },
  { age: 90, p5: 800, p50: 1000, p95: 1150 },
];

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-accent text-white shadow-lg' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

export default function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Charts');

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile Menu Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-sidebar text-white rounded-md"
        onClick={() => setSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed lg:relative lg:translate-x-0 z-40
        w-64 h-screen bg-sidebar text-white p-6 transition-transform duration-300 ease-in-out
        flex flex-col
      `}>
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center font-bold text-xl">R</div>
          <h1 className="text-xl font-bold tracking-tight">ReproBrain</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Charts" 
            active={activeTab === 'Charts'} 
            onClick={() => setActiveTab('Charts')} 
          />
          <SidebarItem 
            icon={Database} 
            label="Data" 
            active={activeTab === 'Data'} 
            onClick={() => setActiveTab('Data')} 
          />
          <SidebarItem 
            icon={BookOpen} 
            label="Publications" 
            active={activeTab === 'Publications'} 
            onClick={() => setActiveTab('Publications')} 
          />
          <SidebarItem 
            icon={Info} 
            label="About" 
            active={activeTab === 'About'} 
            onClick={() => setActiveTab('About')} 
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-700">
          <a 
            href="https://github.com" 
            className="flex items-center space-x-3 text-slate-400 hover:text-white transition-colors"
          >
            <Github size={20} />
            <span>Source Code</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-10 overflow-y-auto">
        <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Brain Charts Centiles
            </h2>
            <p className="text-slate-500 mt-1">Interactive reference charts for human brain development and aging.</p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              <Download size={16} />
              <span>Export CSV</span>
            </button>
            <button className="flex items-center space-x-2 bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-shadow shadow-sm">
              <Share2 size={16} />
              <span>Share Plot</span>
            </button>
          </div>
        </header>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-slate-800">Total Gray Matter Volume</h3>
              <select className="bg-slate-50 border border-slate-200 text-sm rounded-md px-2 py-1 outline-none">
                <option>Male & Female</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={centileData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorP50" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="age" 
                    label={{ value: 'Age (Years)', position: 'insideBottom', offset: -5 }} 
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#64748b', fontSize: 12}}
                  />
                  <YAxis 
                    label={{ value: 'Volume (mm³)', angle: -90, position: 'insideLeft' }} 
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#64748b', fontSize: 12}}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="p95" stroke="#94a3b8" fill="transparent" strokeDasharray="5 5" />
                  <Area type="monotone" dataKey="p50" stroke="#3b82f6" fillOpacity={1} fill="url(#colorP50)" strokeWidth={3} />
                  <Area type="monotone" dataKey="p5" stroke="#94a3b8" fill="transparent" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400 mt-4 text-center">
              Dashed lines represent 5th and 95th centiles. Solid line represents the median (50th centile).
            </p>
          </div>

          {/* Stats / Parameters */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-4">Model Parameters</h3>
              <div className="space-y-4">
                {[
                  { label: 'Dataset Size', value: '123,842' },
                  { label: 'Phenotype', value: 'Gray Matter' },
                  { label: 'Smoothing', value: '0.45' },
                  { label: 'Last Updated', value: 'Jan 2024' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">{item.label}</span>
                    <span className="text-sm font-medium text-slate-900 bg-slate-50 px-2 py-1 rounded">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-semibold mb-2">Want to contribute?</h3>
              <p className="text-slate-400 text-sm mb-4">
                This project is open-source. Help us improve brain growth models by contributing data.
              </p>
              <button className="w-full bg-accent hover:bg-blue-600 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center space-x-2">
                <span>View on GitHub</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Info Grid (Matches the "Summary" style of the original site) */}
        <section className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-slate-800">Methodology</h4>
            <p className="text-slate-600 leading-relaxed text-sm">
              We utilize Generalized Additive Models for Location, Scale, and Shape (GAMLSS) to estimate the developmental trajectories of brain structures across the lifespan.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xl font-bold text-slate-800">Data Privacy</h4>
            <p className="text-slate-600 leading-relaxed text-sm">
              All centile curves are derived from aggregated data. No individual patient-level data is stored or displayed on this dashboard.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
