import { Outlet } from "react-router-dom";
import { Home } from "lucide-react";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-navy-950">
      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy-950 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500/20 rounded flex items-center justify-center">
                <Home className="text-emerald-500" size={18} />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-tighter">
                VIBE <span className="text-emerald-500">D.R. HORTON</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              © 2026 D.R. Horton. All rights reserved. Equal Housing Opportunity.
            </p>
            <div className="flex gap-6 text-slate-400 text-sm">
              <a href="#" className="hover:text-emerald-500">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-500">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
