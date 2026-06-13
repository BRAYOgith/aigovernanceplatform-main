import { Download, FileText, Calendar, TrendingUp, Shield, Users, Activity, BarChart2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSentinel } from "./Root";

export function Reports() {
  const { packets } = useSentinel();

  // Aggregate data from live packets
  const toolUsageData = Array.from(new Set(packets.map(p => p.source))).map(source => ({
    name: source.split('.')[0],
    requests: packets.filter(p => p.source === source).length,
  })).sort((a, b) => b.requests - a.requests);

  const totalViolations = packets.filter(p => p.status === "error").length;
  const complianceScore = packets.length > 0
    ? Math.max(0, 100 - (totalViolations / packets.length * 100)).toFixed(0)
    : 100;

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Governance Analytics</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Executive Inversion Insights & Compliance Forensic Baseline</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-slate-900 text-white font-black uppercase text-[10px] h-11 px-6 rounded-xl tracking-widest">
            <Download className="w-4 h-4 mr-2" />
            Export Live Audit
          </Button>
        </div>
      </div>

      {/* Executive Summary */}
      <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Shield className="w-32 h-32" />
        </div>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">
            <FileText className="w-4 h-4" />
            Executive Oversight Dispatch
          </CardTitle>
          <CardDescription className="text-slate-400 font-bold italic">Real-time posture assessment derived from Inversion Engine</CardDescription>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">Compliance Integrity</div>
              <div className="flex items-end gap-3">
                <div className="text-5xl font-black text-white tracking-tighter">{complianceScore}%</div>
                <Badge className="bg-blue-600 text-white border-none font-black text-[9px] mb-2 uppercase">Baseline</Badge>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">Intercepted Ops</div>
              <div className="flex items-end gap-3">
                <div className="text-5xl font-black text-white tracking-tighter">{packets.length}</div>
                <Badge className="bg-slate-800 text-slate-400 border-white/10 font-black text-[9px] mb-2 uppercase">Total PKTS</Badge>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">Threat Interdictions</div>
              <div className="flex items-end gap-3">
                <div className="text-5xl font-black text-red-500 tracking-tighter">{totalViolations}</div>
                <Badge className="bg-red-500/10 text-red-500 border-red-500/20 font-black text-[9px] mb-2 uppercase">L5 Blocks</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="border-b border-slate-50">
            <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-tight">AI Tool Distribution</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {toolUsageData.length === 0 ? (
              <div className="h-[300px] flex flex-col items-center justify-center text-slate-300">
                <BarChart2 className="w-12 h-12 mb-2 opacity-20" />
                <span className="text-[10px] font-black uppercase tracking-widest">No Stream Data</span>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={toolUsageData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="requests" fill="#0f172a" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
          <CardHeader className="border-b border-slate-50">
            <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-tight">Forensic Activity Pulse</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px] flex flex-col items-center justify-center text-slate-300 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-100">
              <Activity className="w-12 h-12 mb-2 opacity-20 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-center px-8">Awaiting prolonged session for trend analysis</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forensic Assets */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter px-1">Forensic Exports & Audits</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Full Traffic Replay", size: "0 KB", icon: Activity, color: "blue" },
            { name: "Violation Manifest", size: "0 KB", icon: Shield, color: "red" },
            { name: "Executive PDF", size: "12 KB", icon: FileText, color: "slate" }
          ].map((asset, i) => (
            <Card key={i} className="border-none shadow-sm bg-white p-6 group hover:shadow-md transition-all rounded-3xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-slate-50 group-hover:bg-slate-900 transition-colors`}>
                  <asset.icon className={`w-6 h-6 text-slate-400 group-hover:text-white`} />
                </div>
                <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest">{asset.size}</Badge>
              </div>
              <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm mb-1">{asset.name}</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-4 tracking-tighter">Generated from Live Stream</p>
              <Button variant="outline" className="w-full font-black text-[9px] uppercase tracking-widest h-10 rounded-xl border-slate-100 hover:bg-slate-50">
                <Download className="w-3.5 h-3.5 mr-2" />
                Download
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
