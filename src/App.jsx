import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LayoutDashboard, Users, Settings, Activity, TrendingUp, Download, Plus, Search, Bell, X } from 'lucide-react';

// Data for the Chart
const chartData = [
  { name: 'Mon', active: 4000, revenue: 2400 },
  { name: 'Tue', active: 3000, revenue: 1398 },
  { name: 'Wed', active: 2000, revenue: 9800 },
  { name: 'Thu', active: 2780, revenue: 3908 },
  { name: 'Fri', active: 1890, revenue: 4800 },
  { name: 'Sat', active: 2390, revenue: 3800 },
  { name: 'Sun', active: 3490, revenue: 4300 },
];

// Data for the Cards (We moved this here so we can filter it!)
const initialStats = [
  { id: 1, title: "Total Revenue", value: "$84,230.50", icon: TrendingUp, color: "text-yellow-400" },
  { id: 2, title: "Active Users", value: "12,500", icon: Users, color: "text-orange-500" },
  { id: 3, title: "Bounce Rate", value: "14.2%", icon: Activity, color: "text-red-400" },
  { id: 4, title: "System Load", value: "42%", icon: Settings, color: "text-blue-400" },
];

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="bg-neutral-900/50 backdrop-blur-sm p-4 rounded-lg border border-neutral-800 hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(234,88,12,0.15)] transition-all duration-300 group">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-neutral-500 text-[10px] uppercase tracking-widest font-semibold group-hover:text-orange-400 transition-colors">{title}</p>
        <h3 className="text-xl font-bold mt-1 text-white tracking-tight">{value}</h3>
      </div>
      <div className={`p-2 rounded-md bg-neutral-800/50 border border-neutral-700 group-hover:border-orange-500/30 ${colorClass}`}>
        <Icon className="w-4 h-4" />
      </div>
    </div>
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false); // Controls the Pop-up
  const [searchTerm, setSearchTerm] = useState(''); // Controls the Search

  // LOGIC: Filter the cards based on what you type!
  const filteredStats = initialStats.filter(stat => 
    stat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Users', icon: Users },
    { name: 'Analytics', icon: Activity },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-black text-white font-sans text-sm selection:bg-orange-500/30 selection:text-orange-200">
      
      {/* Sidebar */}
      <aside className="w-56 bg-black border-r border-neutral-900 flex flex-col z-20">
        <div className="p-6">
          <h1 className="text-lg font-bold text-white flex items-center gap-2 tracking-tighter">
            <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]"></div>
            NEXUS<span className="text-orange-500">OS</span>
          </h1>
        </div>
        
        <nav className="mt-4 px-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium transition-all duration-200 border border-transparent
                ${activeTab === item.name 
                  ? 'bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-[0_0_15px_rgba(234,88,12,0.1)]' 
                  : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
                }`}
            >
              <item.icon size={16} className={activeTab === item.name ? 'text-orange-500' : 'text-neutral-600'} /> 
              {item.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="p-8 relative z-10">
          <header className="flex justify-between items-center mb-8">
            <div>
              <p className="text-neutral-500 text-xs mb-1">System Status: <span className="text-green-500">Online</span></p>
              <h2 className="text-2xl font-bold text-white tracking-tight">{activeTab}</h2>
            </div>
            
            <div className="flex items-center gap-3">
              {/* SEARCH BAR THAT ACTUALLY WORKS */}
              <div className="relative">
                <Search className="absolute left-3 top-2 text-neutral-600 w-3 h-3" />
                <input 
                  type="text" 
                  placeholder="Try typing 'Revenue'..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 rounded-full pl-8 pr-4 py-1.5 text-xs text-neutral-300 focus:outline-none focus:border-orange-500/50 transition-colors w-48"
                />
              </div>
              <button className="p-2 text-neutral-500 hover:text-white transition-colors relative">
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
              </button>
              
              {/* NEW REPORT BUTTON opens the Modal */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 bg-orange-600 text-white text-xs font-medium rounded-full hover:bg-orange-500 hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all border border-orange-400">
                <Plus size={14} /> New Report
              </button>
            </div>
          </header>

          {/* Stats Grid - Now Filterable! */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {filteredStats.map((stat) => (
              <StatCard 
                key={stat.id}
                title={stat.title} 
                value={stat.value} 
                icon={stat.icon} 
                colorClass={stat.color} 
              />
            ))}
            {filteredStats.length === 0 && (
              <p className="text-neutral-500 col-span-4 text-center py-4">No results found for "{searchTerm}"</p>
            )}
          </div>

          {/* Chart Section */}
          <div className="bg-neutral-900/40 backdrop-blur-md p-6 rounded-xl border border-neutral-800 h-80 shadow-2xl">
            <h3 className="text-sm font-semibold text-neutral-300 mb-6">Traffic Analysis</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="name" stroke="#525252" tick={{fill: '#737373', fontSize: 10}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#525252" tick={{fill: '#737373', fontSize: 10}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
                <Line type="monotone" dataKey="active" stroke="#ea580c" strokeWidth={2} dot={{fill: '#000', stroke: '#ea580c', strokeWidth: 2}} filter="drop-shadow(0 0 8px rgba(234, 88, 12, 0.5))" />
                <Line type="monotone" dataKey="revenue" stroke="#facc15" strokeWidth={2} dot={false} strokeOpacity={0.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

      {/* POP-UP MODAL (Hidden until you click 'New Report') */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl w-96 shadow-[0_0_50px_rgba(234,88,12,0.2)]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">Create Report</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-500 hover:text-white"><X size={20}/></button>
            </div>
            <input type="text" placeholder="Report Name..." className="w-full bg-black border border-neutral-800 rounded-lg p-3 text-sm text-white focus:border-orange-500 outline-none mb-4" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-neutral-400 hover:text-white text-xs">Cancel</button>
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-orange-600 text-white rounded-lg text-xs font-bold hover:bg-orange-500">Create Now</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;