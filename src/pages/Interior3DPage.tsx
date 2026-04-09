import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ChevronRight,
  Users,
  Search,
  Eye,
  Calendar,
  Clock,
  Phone,
  Mail,
  Home,
  MapPin,
  Menu,
  X,
  Palette,
  Check
} from "lucide-react";
import { Toaster } from "sonner";



// --- Admin Dashboard Types ---
interface SeriesActivity {
  name: string;
  views: number;
  lastViewed: string;
  preset: string;
  wallColor: string;
  floorColor: string;
  carpetColor: string;
}

interface CommunityActivity {
  communityName: string;
  series: SeriesActivity[];
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  lastVisited: string;
  isActive: boolean;
  totalViews: number;
  mostViewedSeries: string;
  communities: CommunityActivity[];
}

// --- Admin Dashboard Mock Data ---
const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    email: "sarah.j@example.com",
    phone: "(214) 555-0123",
    joinDate: "Oct 12, 2025",
    lastVisited: "2 hours ago",
    isActive: true,
    totalViews: 42,
    mostViewedSeries: "Modern Series",
    communities: [
      {
        communityName: "Frisco - Rivendale by the Lake",
        series: [
          { name: "Modern Series", views: 18, lastViewed: "Mar 27, 2026 10:30 AM", preset: "Grey & White", wallColor: "Cool Ash", floorColor: "Polished Concrete", carpetColor: "Silver Mist" },
          { name: "Tradition Series", views: 12, lastViewed: "Mar 25, 2026 02:15 PM", preset: "Beige & Sage", wallColor: "Warm Sand", floorColor: "Natural Oak", carpetColor: "Soft Sage" }
        ]
      },
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "European Series", views: 8, lastViewed: "Mar 20, 2026 11:00 AM", preset: "Brown & White", wallColor: "Classic Cream", floorColor: "Dark Walnut", carpetColor: "Ivory Silk" }
        ]
      },
      {
        communityName: "Prosper - Sutton Fields",
        series: [
          { name: "Tranquility Series", views: 4, lastViewed: "Mar 15, 2026 09:45 AM", preset: "Beige & Sage", wallColor: "Almond", floorColor: "Light Maple", carpetColor: "Forest Moss" }
        ]
      }
    ]
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@techmail.io",
    phone: "(469) 555-0198",
    joinDate: "Nov 05, 2025",
    lastVisited: "1 day ago",
    isActive: true,
    totalViews: 28,
    mostViewedSeries: "European Series",
    communities: [
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "European Series", views: 15, lastViewed: "Mar 26, 2026 04:20 PM", preset: "Grey & White", wallColor: "Cool Ash", floorColor: "Polished Concrete", carpetColor: "Silver Mist" }
        ]
      },
      {
        communityName: "Prosper - Sutton Fields",
        series: [
          { name: "Modern Series", views: 7, lastViewed: "Mar 24, 2026 01:10 PM", preset: "Beige & Sage", wallColor: "Warm Sand", floorColor: "Natural Oak", carpetColor: "Soft Sage" }
        ]
      },
      {
        communityName: "Little Elm - Valencia on the Lake",
        series: [
          { name: "Tradition Series", views: 6, lastViewed: "Mar 22, 2026 10:05 AM", preset: "Brown & White", wallColor: "Classic Cream", floorColor: "Dark Walnut", carpetColor: "Ivory Silk" }
        ]
      }
    ]
  },
  {
    id: "3",
    name: "Amanda Rodriguez",
    email: "amanda.rod@gmail.com",
    phone: "(972) 555-0144",
    joinDate: "Jan 15, 2026",
    lastVisited: "3 days ago",
    isActive: false,
    totalViews: 15,
    mostViewedSeries: "Tradition Series",
    communities: [
      {
        communityName: "Little Elm - Valencia on the Lake",
        series: [
          { name: "Tradition Series", views: 10, lastViewed: "Mar 24, 2026 09:30 AM", preset: "Brown & White", wallColor: "Classic Cream", floorColor: "Dark Walnut", carpetColor: "Ivory Silk" }
        ]
      },
      {
        communityName: "Prosper - Sutton Fields",
        series: [
          { name: "Tranquility Series", views: 5, lastViewed: "Mar 20, 2026 03:45 PM", preset: "Beige & Sage", wallColor: "Almond", floorColor: "Light Maple", carpetColor: "Forest Moss" }
        ]
      }
    ]
  },
  {
    id: "4",
    name: "David Wilson",
    email: "dwilson.homes@outlook.com",
    phone: "(817) 555-0177",
    joinDate: "Feb 02, 2026",
    lastVisited: "5 hours ago",
    isActive: true,
    totalViews: 56,
    mostViewedSeries: "Tranquility Series",
    communities: [
      {
        communityName: "Prosper - Sutton Fields",
        series: [
          { name: "Tranquility Series", views: 24, lastViewed: "Mar 27, 2026 08:15 AM", preset: "Beige & Sage", wallColor: "Almond", floorColor: "Light Maple", carpetColor: "Forest Moss" }
        ]
      },
      {
        communityName: "Frisco - Rivendale by the Lake",
        series: [
          { name: "Modern Series", views: 16, lastViewed: "Mar 26, 2026 11:20 AM", preset: "Grey & White", wallColor: "Cool Ash", floorColor: "Polished Concrete", carpetColor: "Silver Mist" }
        ]
      },
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "European Series", views: 10, lastViewed: "Mar 25, 2026 02:40 PM", preset: "Brown & White", wallColor: "Classic Cream", floorColor: "Dark Walnut", carpetColor: "Ivory Silk" }
        ]
      },
      {
        communityName: "Little Elm - Valencia on the Lake",
        series: [
          { name: "Tradition Series", views: 6, lastViewed: "Mar 24, 2026 04:55 PM", preset: "Beige & Sage", wallColor: "Warm Sand", floorColor: "Natural Oak", carpetColor: "Soft Sage" }
        ]
      }
    ]
  },
  {
    id: "5",
    name: "Jessica Taylor",
    email: "jtaylor.design@me.com",
    phone: "(214) 555-0155",
    joinDate: "Dec 20, 2025",
    lastVisited: "1 week ago",
    isActive: false,
    totalViews: 12,
    mostViewedSeries: "Modern Series",
    communities: [
      {
        communityName: "Frisco - Rivendale by the Lake",
        series: [
          { name: "Modern Series", views: 8, lastViewed: "Mar 20, 2026 10:15 AM", preset: "Grey & White", wallColor: "Dove Grey", floorColor: "Grey Slate", carpetColor: "White Pearl" }
        ]
      },
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "European Series", views: 4, lastViewed: "Mar 18, 2026 01:30 PM", preset: "Brown & White", wallColor: "Off White", floorColor: "Espresso Wood", carpetColor: "Creamy Beige" }
        ]
      }
    ]
  },
  {
    id: "6",
    name: "Robert Martinez",
    email: "rob.martinez@yahoo.com",
    phone: "(469) 555-0166",
    joinDate: "Mar 01, 2026",
    lastVisited: "12 hours ago",
    isActive: true,
    totalViews: 34,
    mostViewedSeries: "Tradition Series",
    communities: [
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "Tradition Series", views: 20, lastViewed: "Mar 27, 2026 02:10 AM", preset: "Brown & White", wallColor: "Off White", floorColor: "Espresso Wood", carpetColor: "Creamy Beige" }
        ]
      },
      {
        communityName: "Little Elm - Valencia on the Lake",
        series: [
          { name: "Tranquility Series", views: 14, lastViewed: "Mar 26, 2026 05:45 PM", preset: "Beige & Sage", wallColor: "Warm Sand", floorColor: "Natural Oak", carpetColor: "Soft Sage" }
        ]
      }
    ]
  },
  {
    id: "7",
    name: "Emily Brown",
    email: "emily.b@example.com",
    phone: "(972) 555-0188",
    joinDate: "Oct 30, 2025",
    lastVisited: "2 days ago",
    isActive: true,
    totalViews: 22,
    mostViewedSeries: "European Series",
    communities: [
      {
        communityName: "Prosper - Sutton Fields",
        series: [
          { name: "European Series", views: 12, lastViewed: "Mar 25, 2026 11:20 AM", preset: "Beige & Sage", wallColor: "Parchment", floorColor: "Honey Pine", carpetColor: "Sage Leaf" }
        ]
      },
      {
        communityName: "Frisco - Rivendale by the Lake",
        series: [
          { name: "Modern Series", views: 10, lastViewed: "Mar 24, 2026 03:15 PM", preset: "Grey & White", wallColor: "Cool Ash", floorColor: "Polished Concrete", carpetColor: "Silver Mist" }
        ]
      }
    ]
  },
  {
    id: "8",
    name: "Kevin Lee",
    email: "klee.realestate@gmail.com",
    phone: "(817) 555-0111",
    joinDate: "Jan 05, 2026",
    lastVisited: "4 days ago",
    isActive: false,
    totalViews: 19,
    mostViewedSeries: "Tranquility Series",
    communities: [
      {
        communityName: "Little Elm - Valencia on the Lake",
        series: [
          { name: "Tranquility Series", views: 11, lastViewed: "Mar 23, 2026 04:40 PM", preset: "Grey & White", wallColor: "Slate Grey", floorColor: "White Marble", carpetColor: "Charcoal" }
        ]
      },
      {
        communityName: "McKinney - Trinity Falls",
        series: [
          { name: "Tradition Series", views: 8, lastViewed: "Mar 21, 2026 09:10 AM", preset: "Brown & White", wallColor: "Classic Cream", floorColor: "Dark Walnut", carpetColor: "Ivory Silk" }
        ]
      }
    ]
  }
];

function AdminDashboard({ onClose }: { onClose: () => void }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState(MOCK_CUSTOMERS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const filteredCustomers = useMemo(() => {
    return MOCK_CUSTOMERS.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const selectedCustomer = useMemo(() => {
    return MOCK_CUSTOMERS.find(c => c.id === selectedCustomerId) || MOCK_CUSTOMERS[0];
  }, [selectedCustomerId]);

  return (
    <div className="fixed inset-0 z-[200] flex flex-col h-screen bg-[#0f172a] text-slate-200 font-sans overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 bg-[#1e293b] border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-30 shadow-lg">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors md:hidden"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">V</div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">VIBE <span className="text-blue-500">Admin</span></h1>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
          <h2 className="text-slate-400 font-medium tracking-wide uppercase text-xs">D.R. Horton – Dallas Portfolio</h2>
        </div>

        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2 text-sm font-bold"
        >
          <X className="w-5 h-5" />
          <span className="hidden sm:inline">Close Panel</span>
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <aside className={`
          ${isSidebarOpen ? "translate-x-0 w-80" : "-translate-x-full w-0"}
          fixed md:relative md:translate-x-0 md:w-80 h-full bg-[#1e293b] border-r border-slate-800 flex flex-col transition-all duration-300 z-20
        `}>
          <div className="p-5 border-b border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Customers
              </h3>
              <span className="text-xs bg-slate-800 px-2 py-1 rounded-full text-slate-400 font-mono">
                {filteredCustomers.length}
              </span>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredCustomers.map((customer) => (
              <button
                key={customer.id}
                onClick={() => {
                  setSelectedCustomerId(customer.id);
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`
                  w-full p-4 flex items-start gap-3 border-b border-slate-800/50 transition-all text-left
                  ${selectedCustomerId === customer.id ? "bg-blue-600/10 border-l-4 border-l-blue-500" : "hover:bg-slate-800/50 border-l-4 border-l-transparent"}
                `}
              >
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold">
                    {customer.name.charAt(0)}
                  </div>
                  {customer.isActive && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1e293b]"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h4 className={`text-sm font-semibold truncate ${selectedCustomerId === customer.id ? "text-blue-400" : "text-slate-200"}`}>
                      {customer.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 truncate mb-1">{customer.email}</p>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium uppercase tracking-wider">
                    <Clock className="w-3 h-3" />
                    {customer.lastVisited}
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 mt-1 shrink-0 transition-transform ${selectedCustomerId === customer.id ? "text-blue-500 translate-x-1" : "text-slate-700"}`} />
              </button>
            ))}
            {filteredCustomers.length === 0 && (
              <div className="p-8 text-center">
                <p className="text-slate-600 text-sm italic">No customers found matching your search.</p>
              </div>
            )}
          </div>
        </aside>

        {/* Main Panel */}
        <main className="flex-1 overflow-y-auto bg-[#0f172a] custom-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCustomer.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-8 max-w-6xl mx-auto"
            >
              {/* Customer Header */}
              <div className="bg-[#1e293b] rounded-3xl p-8 border border-slate-800 shadow-xl mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-blue-600/20">
                      {selectedCustomer.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white mb-2">{selectedCustomer.name}</h2>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-blue-500" />
                          {selectedCustomer.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-blue-500" />
                          {selectedCustomer.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-500" />
                          Joined {selectedCustomer.joinDate}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Viewed Design Series Section */}
              <div className="bg-[#1e293b] rounded-3xl border border-slate-800 shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-800/30">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Home className="w-5 h-5 text-blue-500" />
                    Community Activity & Design Selections
                  </h3>
                  <span className="text-xs text-slate-500 font-medium uppercase tracking-widest">Portfolio Details</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-800/50 text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                        <th className="px-6 py-4">Community</th>
                        <th className="px-6 py-4">Series & Design Details</th>
                        <th className="px-6 py-4 text-center">Views</th>
                        <th className="px-6 py-4">Last Activity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {selectedCustomer.communities.map((comm, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/10 transition-colors">
                          <td className="px-6 py-6 align-top">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0">
                                <MapPin className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-bold text-white text-base leading-tight">{comm.communityName.split(' - ')[1] || comm.communityName}</p>
                                <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{comm.communityName.split(' - ')[0]}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                              {comm.series.map((s, sIdx) => (
                                <div key={sIdx} className="bg-[#141b2d] rounded-2xl p-4 border border-slate-800/50 hover:border-slate-700 transition-all">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex flex-col">
                                      <h4 className="font-bold text-blue-400 flex items-center gap-2 text-sm">
                                        <Home className="w-3.5 h-3.5" />
                                        {s.name}
                                      </h4>
                                      <div className="flex items-center gap-2 mt-1">
                                        <Eye className="w-3 h-3 text-slate-500" />
                                        <span className="text-[10px] text-slate-400 font-medium">{s.views} views</span>
                                      </div>
                                    </div>
                                    <span className="text-[9px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-mono uppercase tracking-tighter">
                                      {s.preset}
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-3 gap-3">
                                    <div className="space-y-0.5">
                                      <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Wall</p>
                                      <p className="text-[11px] text-slate-300 font-medium truncate">{s.wallColor}</p>
                                    </div>
                                    <div className="space-y-0.5">
                                      <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Floor</p>
                                      <p className="text-[11px] text-slate-300 font-medium truncate">{s.floorColor}</p>
                                    </div>
                                    <div className="space-y-0.5">
                                      <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Carpet</p>
                                      <p className="text-[11px] text-slate-300 font-medium truncate">{s.carpetColor}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-6 align-top text-center">
                            <div className="inline-flex flex-col items-center">
                              <span className="text-2xl font-bold text-white">{comm.series.reduce((acc, s) => acc + s.views, 0)}</span>
                              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Total Views</span>
                            </div>
                          </td>
                          <td className="px-6 py-6 align-top">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2 text-slate-300">
                                <Clock className="w-3.5 h-3.5 text-blue-500" />
                                <span className="text-sm font-medium">
                                  {comm.series[0]?.lastViewed.split(',')[0]}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-500 uppercase tracking-wider ml-5">
                                {comm.series[0]?.lastViewed.split(',')[1]?.trim()}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedCustomer.communities.length === 0 && (
                  <div className="p-12 text-center">
                    <p className="text-slate-500 italic">No design series activity recorded for this customer.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
}

function DesignStylingPanel() {
  const [activeTab, setActiveTab] = useState<"Wall" | "Floor" | "Carpet">("Wall");
  const [selectedOptions, setSelectedOptions] = useState({
    Wall: "Crisp White",
    Floor: "Natural Oak",
    Carpet: "Soft Gray"
  });
  const [activePreset, setActivePreset] = useState(0);

  const options = {
    Wall: [
      { name: "Crisp White", color: "#FFFFFF", description: "Premium architectural finish" },
      { name: "Warm Beige", color: "#F5F5DC", description: "Premium architectural finish" },
      { name: "Sage Green", color: "#9CAF88", description: "Premium architectural finish" },
      { name: "Soft Gray", color: "#D3D3D3", description: "Premium architectural finish" },
    ],
    Floor: [
      { name: "Natural Oak", color: "#D2B48C", description: "Premium hardwood finish" },
      { name: "Dark Walnut", color: "#3D2B1F", description: "Premium hardwood finish" },
      { name: "Polished Concrete", color: "#808080", description: "Modern industrial finish" },
    ],
    Carpet: [
      { name: "Soft Gray", color: "#D3D3D3", description: "Plush luxury pile" },
      { name: "Ivory Silk", color: "#FFFFF0", description: "Plush luxury pile" },
      { name: "Charcoal", color: "#36454F", description: "Plush luxury pile" },
    ]
  };

  const presets = [
    { name: "Modern", colors: ["#FFFFFF", "#808080", "#D3D3D3"] },
    { name: "Traditional", colors: ["#F5F5DC", "#3D2B1F", "#FFFFF0"] },
    { name: "Minimalist", colors: ["#D3D3D3", "#FFFFFF", "#36454F"] },
  ];

  return (
    <motion.div 
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-6 top-20 bottom-20 w-72 glass-card border border-white/10 flex flex-col z-40 overflow-hidden shadow-2xl"
    >
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500">
            <Palette size={18} />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Design Styling</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-5">
        <div className="bg-navy-950/50 p-1 rounded-lg flex gap-1 border border-white/5">
          {(["Wall", "Floor", "Carpet"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                activeTab === tab 
                  ? "bg-emerald-500 text-navy-950 shadow-[0_0_10px_rgba(16,185,129,0.3)]" 
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {options[activeTab].map((option) => (
            <button
              key={option.name}
              onClick={() => setSelectedOptions(prev => ({ ...prev, [activeTab]: option.name }))}
              className={`w-full p-3 rounded-xl border transition-all flex items-center gap-3 text-left group ${
                selectedOptions[activeTab] === option.name 
                  ? "bg-white/10 border-white/20 ring-1 ring-white/10" 
                  : "bg-white/5 border-transparent hover:bg-white/10"
              }`}
            >
              <div 
                className="w-10 h-10 rounded-lg shadow-lg shrink-0" 
                style={{ backgroundColor: option.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-sm text-white truncate">{option.name}</p>
                  {selectedOptions[activeTab] === option.name && (
                    <Check size={14} className="text-emerald-500" />
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">{option.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-navy-950/30 border-t border-white/5">
        <div className="bg-navy-900/50 p-3 rounded-lg border border-white/5">
          <p className="text-[10px] text-slate-400 leading-relaxed text-center italic">
            Visualizations are conceptual. Final finishes may vary based on availability and construction phase.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Interior3DPage() {
  const navigate = useNavigate();
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="bg-navy-950 h-screen w-screen overflow-hidden text-white font-sans selection:bg-emerald-500/30">
      <Toaster position="top-center" richColors />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-navy-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <button 
            onClick={() => navigate("/floorplan")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Floor Plan</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-lg font-display font-bold tracking-tight">
              Interior Experience <span className="text-emerald-500 mx-2">—</span> 
              <span className="text-white">
                Interactive 3D
              </span>
            </h1>
          </div>
        </div>
      </nav>

      <main className="absolute inset-0 pt-14">
        <DesignStylingPanel />
        <iframe 
          src="https://dreamsimages.bmby.com/AuraMegadim01/panocontent/tours/6A/index.htm"
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </main>

      {/* Sticky Quick Actions */}
      <div className="fixed bottom-8 right-8 z-40 w-80 glass-card p-6 rounded-[2rem] border border-white/10 bg-emerald-500/5 shadow-2xl">
        <h4 className="font-bold text-sm mb-4">Ready to customize?</h4>
        <button 
          onClick={() => setShowAdmin(true)}
          className="w-full bg-emerald-500 text-navy-950 py-4 rounded-2xl font-bold text-sm hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
        >
          Data Analytics
        </button>
      </div>

      <AnimatePresence>
        {showAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150]"
          >
            <AdminDashboard onClose={() => setShowAdmin(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .glass-card {
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(16px);
        }
      `}</style>
    </div>
  );
}
