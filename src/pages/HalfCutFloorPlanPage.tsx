import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Box, Home, Maximize2 } from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion, AnimatePresence } from "motion/react";

const floors = [
  {
    id: "ground",
    name: "Main Level",
    image: "/floor-plan-image.png",
    rooms: [
      { id: "kitchen", name: "Gourmet Kitchen", top: "15%", left: "30%", width: "15%", height: "20%" },
      { id: "living", name: "Living Room", top: "25%", left: "70%", width: "20%", height: "20%" },
      { id: "master", name: "Master Bedroom", top: "45%", left: "15%", width: "15%", height: "20%" },
      { id: "guest", name: "Guest Bedroom", top: "65%", left: "65%", width: "15%", height: "20%" },
      { id: "bathroom", name: "Modern Bath", top: "55%", left: "35%", width: "10%", height: "15%" },
      { id: "dining", name: "Dining Area", top: "80%", left: "35%", width: "15%", height: "15%" },
    ]
  }
];

export default function HalfCutFloorPlanPage() {
  const navigate = useNavigate();
  const [activeFloor, setActiveFloor] = useState(floors[0]);

  const handleRoomClick = (roomId: string, roomName: string) => {
    toast.success(`Opening 3D Interior View for ${roomName}...`, {
      duration: 1500,
    });
    setTimeout(() => {
      navigate(`/interior?room=${roomId}`);
    }, 1500);
  };

  return (
    <div className="bg-navy-950 min-h-screen text-white font-sans selection:bg-emerald-500/30">
      <Toaster position="top-center" richColors />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-navy-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => navigate("/valencia")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Valencia</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-lg font-display font-bold tracking-tight">
              The Summit <span className="text-emerald-500 mx-2">—</span> Interactive Floor Plan
            </h1>
          </div>

          <div className="w-32 flex justify-end">
             <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
              High-Fidelity
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-20">
        {/* Header Section */}
        <section className="py-12 px-6 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight">
              Explore the <span className="text-emerald-500">Summit Layout</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Switch between floors and click any room to explore in immersive 3D. 
              Experience the flow and scale of your future home.
            </p>
          </motion.div>
        </section>

        {/* Floor Switcher */}
        {floors.length > 1 && (
          <div className="flex justify-center gap-4 mb-12">
            {floors.map((floor) => (
              <button
                key={floor.id}
                onClick={() => setActiveFloor(floor)}
                className={`px-8 py-3 rounded-2xl font-bold transition-all ${
                  activeFloor.id === floor.id 
                  ? "bg-emerald-500 text-navy-950 shadow-lg shadow-emerald-500/20" 
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}
              >
                {floor.name}
              </button>
            ))}
          </div>
        )}

        {/* Floor Plan Area */}
        <section className="px-6 max-w-6xl mx-auto">
          <div className="relative glass-card p-4 md:p-8 rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeFloor.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="relative aspect-[16/10] bg-navy-900/50 rounded-2xl overflow-hidden border border-white/5 group"
              >
                <img 
                  src={activeFloor.image} 
                  alt={activeFloor.name}
                  className="w-full h-full object-contain opacity-80 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />

                {/* Room Overlays */}
                {activeFloor.rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => handleRoomClick(room.id, room.name)}
                    style={{ 
                      top: room.top, 
                      left: room.left, 
                      width: room.width, 
                      height: room.height 
                    }}
                    className="absolute z-10 bg-emerald-500/0 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/30 transition-all duration-300 group/room flex items-center justify-center rounded-xl"
                  >
                    <div className="opacity-0 group-hover/room:opacity-100 transition-opacity bg-navy-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl flex items-center gap-2">
                      <Box size={14} className="text-emerald-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">{room.name}</span>
                    </div>
                  </button>
                ))}

                {/* Overlay Gradient */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-navy-950/40 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Instruction Badge */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-navy-950/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-2xl">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Click any room to explore in immersive 3D
              </span>
            </div>

            {/* Controls */}
            <div className="absolute top-12 right-12 flex flex-col gap-3">
              <button className="w-12 h-12 bg-navy-950/50 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Maximize2 size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Quick Info */}
        <section className="mt-12 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Area", value: "3,850 sq ft" },
            { label: "Bedrooms", value: "5 Beds" },
            { label: "Bathrooms", value: "4.5 Baths" },
            { label: "Garage", value: "3 Car" },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 text-center border-white/5">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">{stat.label}</p>
              <p className="text-lg font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

