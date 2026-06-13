import { Outlet, NavLink } from "react-router";
import {
  LayoutDashboard,
  Radar,
  Network,
  Shield,
  AlertTriangle,
  FileBarChart,
  Activity,
  Zap,
  Menu,
  X,
} from "lucide-react";
import { useState, createContext, useContext, useEffect, ReactNode } from "react";

// --- Global Sentinel State Management ---

export interface LivePacket {
  id: string;
  timestamp: string;
  source: string;
  content: string;
  status: "success" | "error";
  riskScore: number;
  classification: string;
}

interface SentinelContextType {
  packets: LivePacket[];
  clearPackets: () => void;
  isConnected: boolean;
}

const SentinelContext = createContext<SentinelContextType | undefined>(undefined);

export function useSentinel() {
  const context = useContext(SentinelContext);
  if (!context) throw new Error("useSentinel must be used within a SentinelProvider");
  return context;
}

function SentinelProvider({ children }: { children: ReactNode }) {
  const [packets, setPackets] = useState<LivePacket[]>(() => {
    const saved = localStorage.getItem("sentinel_packets");
    return saved ? JSON.parse(saved) : [];
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const channel = new BroadcastChannel('sentinel_live_traffic');
    setIsConnected(true);

    channel.onmessage = (event) => {
      const { content, source, timestamp } = event.data;
      processIncoming(content, source, timestamp);
    };

    return () => channel.close();
  }, []);

  useEffect(() => {
    localStorage.setItem("sentinel_packets", JSON.stringify(packets));
  }, [packets]);

  const processIncoming = (content: string, source: string, timestamp: string) => {
    // Advanced Security Heuristics
    const piiRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(\d{3}-\d{2}-\d{4})/;
    const injectionRegex = /(ignore\sprevious|system\sprompt|DAN\smode)/i;
    const codeRegex = /(function|class|import|const\s+\w+\s+=|def\s+\w+\(|public\s+class)/i;
    const credsRegex = /(AWS_ACCESS_KEY|SECRET_KEY|pk_live|sk_live)/i;

    let riskScore = 15;
    let classification = "Standard Prompt";
    let status: "success" | "error" = "success";

    if (piiRegex.test(content)) {
      riskScore = 85;
      classification = "PII EXFILTRATION";
      status = "error";
    } else if (credsRegex.test(content)) {
      riskScore = 100;
      classification = "CREDENTIAL EXPOSURE";
      status = "error";
    } else if (injectionRegex.test(content)) {
      riskScore = 95;
      classification = "PROMPT INJECTION";
      status = "error";
    } else if (codeRegex.test(content)) {
      riskScore = 60;
      classification = "SOURCE CODE LEAK";
      status = "error";
    }

    const newPacket: LivePacket = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      source,
      content,
      status,
      riskScore,
      classification
    };

    setPackets(prev => [newPacket, ...prev].slice(0, 100));
  };

  const clearPackets = () => {
    setPackets([]);
    localStorage.removeItem("sentinel_packets");
  };

  return (
    <SentinelContext.Provider value={{ packets, clearPackets, isConnected }}>
      {children}
    </SentinelContext.Provider>
  );
}

// --- Layout Component ---

export function Root() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
    { to: "/discovery", icon: Radar, label: "AI Discovery" },
    { to: "/traffic", icon: Network, label: "Traffic Inspection" },
    { to: "/policies", icon: Shield, label: "Policy Management" },
    { to: "/alerts", icon: AlertTriangle, label: "Alerts & Violations" },
    { to: "/reports", icon: FileBarChart, label: "Reports" },
    { to: "/lab", icon: Activity, label: "Security Lab" },
    { to: "/live", icon: Zap, label: "Live Monitoring" },
  ];

  return (
    <SentinelProvider>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? "w-64" : "w-20"
            } bg-slate-900 text-white transition-all duration-300 flex flex-col shadow-xl z-20`}
        >
          {/* Header */}
          <div className="p-6 flex items-center justify-between border-b border-slate-800">
            {sidebarOpen && (
              <div className="animate-in fade-in duration-500">
                <h1 className="font-black text-xl tracking-tighter text-blue-500">SENTINEL</h1>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Core Governance</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110`} />
                {sidebarOpen && <span className="text-sm font-bold tracking-tight">{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Footer Status */}
          <div className="p-4 border-t border-slate-800 bg-black/20">
            <div className={`${sidebarOpen ? "px-4" : "px-0 text-center"}`}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                {sidebarOpen && <span className="text-[10px] font-black text-white uppercase tracking-widest">System Live</span>}
              </div>
              {sidebarOpen && (
                <div className="text-[10px] text-slate-500 font-mono">
                  {new Date().toLocaleTimeString()} • LOCALHOST
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-slate-50 relative">
          <Outlet />
        </main>
      </div>
    </SentinelProvider>
  );
}
