import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, X, Home, CheckCircle2, XCircle, MapPin, ChevronDown, Info, Maximize2 } from "lucide-react";
import { toast, Toaster } from "sonner";

type LotStatus = "Available" | "Sold" | "Next Phase";

interface Lot {
  id: number;
  number: string;
  status: LotStatus;
  price: string;
  sqft: string;
  beds: string;
  top: string;
  left: string;
}

const lots: Lot[] = [
  { id: 1, number: "12", status: "Available", price: "$450k+", sqft: "3,200", beds: "4", top: "65%", left: "60%" },
  { id: 2, number: "27", status: "Sold", price: "---", sqft: "2,800", beds: "3", top: "50%", left: "45%" },
  { id: 3, number: "45", status: "Available", price: "$480k+", sqft: "3,450", beds: "4", top: "40%", left: "35%" },
  { id: 4, number: "52", status: "Available", price: "$520k+", sqft: "3,800", beds: "5", top: "35%", left: "20%" },
  { id: 5, number: "68", status: "Sold", price: "---", sqft: "3,100", beds: "4", top: "28%", left: "30%" },
  { id: 6, number: "74", status: "Next Phase", price: "TBD", sqft: "3,300", beds: "4", top: "25%", left: "55%" },
  { id: 7, number: "89", status: "Available", price: "$550k+", sqft: "4,100", beds: "5", top: "40%", left: "75%" },
  { id: 8, number: "91", status: "Sold", price: "---", sqft: "2,950", beds: "3", top: "35%", left: "85%" },
  { id: 9, number: "104", status: "Next Phase", price: "TBD", sqft: "3,600", beds: "4", top: "20%", left: "45%" },
  { id: 10, number: "112", status: "Available", price: "$495k+", sqft: "3,500", beds: "4", top: "55%", left: "80%" },
];

const designSeries = [
  "Tradition Series",
  "Modern Series",
  "European Series",
  "Tranquility Series",
];

const HouseIcon = ({ className, status }: { className?: string; status: LotStatus }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export default function ValenciaPhasesPage() {
  const navigate = useNavigate();
  const [selectedLot, setSelectedLot] = useState<Lot | null>(null);
  const [selectedSeries, setSelectedSeries] = useState(designSeries[0]);

  const handleLotClick = (lot: Lot) => {
    if (lot.status === "Sold") {
      toast.error("This home is already sold out", {
        description: "Please select an available home to view property details.",
        icon: <XCircle className="text-red-500" size={18} />,
      });
      return;
    }
    if (lot.status === "Next Phase") {
      toast.info("Coming Soon", {
        description: "This lot will be available in the next phase of development.",
        icon: <Info className="text-blue-500" size={18} />,
      });
      return;
    }
    setSelectedLot(lot);
  };

  return (
    <div className="bg-[#020617] min-h-screen text-white font-sans selection:bg-emerald-500/30">
      <Toaster position="top-center" richColors />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-lg font-display font-bold tracking-tight">
              Valencia on the Lake <span className="text-emerald-500 mx-2">—</span> D.R. Horton
            </h1>
          </div>

          <div className="w-32 flex justify-end">
            <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
              Live Interactive
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Header Section */}
        <section className="py-12 px-6 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-3 tracking-tight">
              Valencia on the <span className="text-emerald-500">Lake</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-light">
              Select Your Home in This Lakeside Community
            </p>
          </motion.div>
        </section>

        {/* Main Interactive Map Area */}
        <section className="px-6 pb-20 max-w-[1400px] mx-auto">
          <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-navy-900 group">
            {/* 3D Rendered Community Image */}
              <img 
                src="/Valencia-community-image.webp" 
                alt="Valencia Community Render"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-1000"
              />
            
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />

            {/* House Markers */}
            {lots.map((lot) => (
              <motion.div
                key={lot.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + lot.id * 0.05 }}
                style={{ top: lot.top, left: lot.left }}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative group/marker">
                  {/* House Marker */}
                  <button
                    onClick={() => handleLotClick(lot)}
                    className={`
                      relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center transition-all duration-500 hover:scale-125
                      ${lot.status === "Available" 
                        ? "text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]" 
                        : lot.status === "Sold"
                        ? "text-slate-500/80 grayscale"
                        : "text-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]"}
                    `}
                  >
                    {/* Outline/Border Effect */}
                    <div className={`
                      absolute inset-0 rounded-xl border-2 transition-all duration-500
                      ${lot.status === "Available" 
                        ? "border-emerald-500/50 group-hover/marker:border-emerald-400 group-hover/marker:bg-emerald-500/10" 
                        : lot.status === "Sold"
                        ? "border-slate-600/30 bg-slate-900/40"
                        : "border-purple-500/40 group-hover/marker:border-purple-400"}
                    `} />
                    
                    <HouseIcon className="w-6 h-6 z-10" status={lot.status} />
                    
                    {/* Status Badge */}
                    <div className={`
                      absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase tracking-tighter border border-white/10
                      ${lot.status === "Available" ? "bg-emerald-500 text-navy-950" : lot.status === "Sold" ? "bg-slate-700 text-slate-300" : "bg-purple-600 text-white"}
                    `}>
                      {lot.status === "Sold" ? "Sold" : lot.number}
                    </div>
                  </button>

                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover/marker:opacity-100 transition-all duration-300 pointer-events-none z-20">
                    <div className="bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 p-3 rounded-xl shadow-2xl min-w-[140px] text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Lot #{lot.number}</p>
                      <p className={`text-xs font-bold ${
                        lot.status === "Available" ? "text-emerald-500" : lot.status === "Sold" ? "text-slate-400" : "text-purple-400"
                      }`}>
                        {lot.status}
                      </p>
                    </div>
                    <div className="w-2 h-2 bg-[#0f172a] border-r border-b border-white/10 rotate-45 mx-auto -mt-1" />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-8 left-8 flex gap-6 bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-600" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Sold Out</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Next Phase</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedLot && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLot(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: 20 }}
              className="relative w-full max-w-xl bg-[#0f172a] rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Modal Image */}
                <div className="md:w-2/5 h-48 md:h-auto relative">
                  <img 
                    src={`/living-room-rug-size.jpg`} 
                    alt="Property View"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f172a]/80 md:to-transparent" />
                </div>

                {/* Modal Content */}
                <div className="flex-1 p-8 md:p-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-2 text-emerald-500 mb-1">
                        <MapPin size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Valencia on the Lake</span>
                      </div>
                      <h3 className="text-2xl font-display font-bold">Lot #{selectedLot.number}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedLot(null)}
                      className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Starting From</p>
                      <p className="text-xl font-bold text-white">{selectedLot.price}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Living Space</p>
                      <p className="text-xl font-bold text-white">{selectedLot.sqft} <span className="text-xs font-normal text-slate-400">sq.ft</span></p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Design Series Selection */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                        Choose Design Series
                      </label>
                      <div className="relative">
                        <select 
                          value={selectedSeries}
                          onChange={(e) => setSelectedSeries(e.target.value)}
                          className="w-full bg-navy-950 border border-white/10 rounded-xl px-5 py-4 appearance-none focus:outline-none focus:border-emerald-500/50 transition-colors cursor-pointer text-sm"
                        >
                          {designSeries.map((series) => (
                            <option key={series} value={series}>{series}</option>
                          ))}
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                          <ChevronDown size={18} />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-slate-400 text-xs py-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span>{selectedLot.beds} Beds</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span>3.5 Baths</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span>3 Car Garage</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button 
                      onClick={() => navigate("/floorplan")}
                      className="w-full bg-emerald-500 text-navy-950 py-5 rounded-xl font-bold text-base hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 group shadow-xl shadow-emerald-500/20"
                    >
                      <Home size={20} />
                      View Property Details
                      <ArrowLeft size={18} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
