import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Home, MapPin, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import L from "leaflet";

// Standard fix for Leaflet default marker icons
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const center: [number, number] = [33.280, -96.85];

const communities = [
  {
    id: 1,
    name: "Rivendale by the Lake",
    location: "Frisco",
    pos: [33.150, -96.820] as [number, number],
    description: "Luxury lakeside living with resort-style amenities.",
  },
  {
    id: 2,
    name: "Trinity Falls",
    location: "McKinney",
    pos: [33.200, -96.650] as [number, number],
    description: "Family-friendly master-planned community with waterfalls.",
  },
  {
    id: 3,
    name: "Sutton Fields",
    location: "Prosper",
    pos: [33.230, -96.800] as [number, number],
    description: "Upscale homes in a peaceful setting with green spaces.",
  },
  {
    id: 4,
    name: "Valencia on the Lake",
    location: "Little Elm",
    pos: [33.180, -96.950] as [number, number],
    description: "Serene lakeside community offering waterfront views.",
  }
];

export default function LandingPage() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/valencia");
  };

  return (
    <div className="bg-navy-950 min-h-screen text-white font-sans selection:bg-emerald-500/30">
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[1000] bg-navy-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
              <Home className="text-navy-950" size={20} />
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter">VIBE</span>
          </div>
          
          <div className="hidden md:block text-slate-400 font-medium tracking-wide">
            D.R. Horton – <span className="text-white">Dallas Portfolio</span>
          </div>

          <div className="flex items-center">
            <div className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Live Demo</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Map Section */}
      <section className="relative h-[70vh] pt-20 overflow-hidden z-10">
        <MapContainer 
          center={center} 
          zoom={10} 
          scrollWheelZoom={false}
          className="w-full h-full grayscale brightness-75 contrast-125"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {communities.map((community) => (
            <Marker 
              key={community.id} 
              position={community.pos}
              eventHandlers={{
                click: handleExplore
              }}
            >
              <Popup className="custom-popup">
                <div className="p-2 text-navy-950 min-w-[200px]">
                  <h4 className="font-bold text-lg mb-1">{community.name}</h4>
                  <p className="text-sm text-slate-600 mb-4">{community.description}</p>
                  <button 
                    onClick={handleExplore}
                    className="w-full bg-emerald-500 text-navy-950 py-2 rounded-lg font-bold text-sm hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
                  >
                    Explore This Community <ArrowRight size={14} />
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {/* Overlay Content */}
        <div className="absolute top-32 left-1/2 -translate-x-1/2 z-[1001] pointer-events-none text-center w-full px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-navy-950/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 inline-block"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">
              Discover Your <span className="text-emerald-500">Dream Home</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-light">
              Explore D.R. Horton's Premier Communities in the Dallas-Fort Worth Area
            </p>
          </motion.div>
        </div>
      </section>

      {/* Community Summary Cards */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communities.map((community, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={handleExplore}
              className="glass-card p-6 group cursor-pointer hover:border-emerald-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 text-emerald-500 mb-4">
                <MapPin size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">{community.location}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">
                {community.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                {community.description}
              </p>
              <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                Explore Community <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center px-6">
        <p className="text-slate-500 text-sm font-medium">
          This is a <span className="text-emerald-500">live demo</span> for builders. The real version will be fully custom.
        </p>
      </footer>

      <style>{`
        .leaflet-popup-content-wrapper {
          border-radius: 1rem;
          padding: 0;
          overflow: hidden;
        }
        .leaflet-popup-content {
          margin: 0;
        }
        .leaflet-container {
          background: #020617 !important;
        }
      `}</style>
    </div>
  );
}
