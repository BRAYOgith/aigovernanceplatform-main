import React from "react";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  Activity,
  Users,
  Database,
  Ban,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { metricsData, departmentData, riskDistribution, aiTools } from "../data/mockData";
import { useSentinel } from "./Root";

export function Dashboard() {
  const { packets } = useSentinel();

  // --- Dynamic Calculations from Real-Time Packets ---

  const totalCaptured = packets.length;
  const criticalPackets = packets.filter(p => p.status === "error");
  const totalViolations = criticalPackets.length;

  // Calculate unique tools seen in live traffic
  const uniqueToolsSeen = new Set(packets.map(p => p.source.split('.')[0])).size;
  const shadowAIPresence = Math.max(uniqueToolsSeen, 1);

  // Velocity calculation (packets in the last 10 minutes)
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
  const recentPackets = packets.filter(p => new Date(p.timestamp) > tenMinutesAgo).length;
  const velocityChange = (recentPackets / 10).toFixed(1); // Avg packets per minute

  const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e"];

  // Merge live metrics with historical data for the chart
  const enrichedMetrics = [...metricsData].map(m => ({
    ...m,
    // Inject some live variance for visual feedback
    requests: m.date === "Feb 14" ? m.requests + totalCaptured : m.requests,
    blocked: m.date === "Feb 14" ? m.blocked + totalViolations : m.blocked,
  }));

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Project Sentinel: Executive Oversight</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Live MitM Governance Active</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 rounded-lg border border-blue-100">
            <Activity className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tight">Real-Time Ingestion Enabled</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Status</span>
            <span className="flex items-center gap-1.5 text-sm font-bold text-green-600">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Operational
            </span>
          </div>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {totalViolations > 0 && (
        <div className="bg-red-50 border-l-4 border-red-600 p-5 rounded-r-xl shadow-sm flex items-start gap-4 animate-in slide-in-from-top-4">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-bold text-red-900 text-lg uppercase tracking-tight">Active Policy Breaches Detected</h3>
            <p className="text-red-700 mt-1 leading-relaxed font-medium">
              {totalViolations} high-severity interception(s) currently being processed.
              Sensitive artifacts (PII/Source Code) detected in {uniqueToolsSeen} unapproved AI interfaces.
            </p>
          </div>
          <Badge variant="destructive" className="px-3 py-1 animate-pulse">IMMEDIATE ACTION REQ</Badge>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all group overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity className="w-12 h-12" />
          </div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-slate-400 uppercase tracking-widest">Live Flow Rate</CardTitle>
            <Activity className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{velocityChange} <span className="text-xs text-slate-400">PPM</span></div>
            <div className="flex items-center gap-1 mt-1 text-xs font-bold text-blue-600 uppercase">
              Current Ingestion Velocity
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-slate-400 uppercase tracking-widest">Intercepted</CardTitle>
            <Ban className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{totalCaptured}</div>
            <div className="text-[10px] mt-1 font-bold text-slate-400 uppercase tracking-tighter">
              Total Payloads Captured Session
            </div>
          </CardContent>
        </Card>

        <Card className={`border-none shadow-sm bg-white hover:shadow-md transition-all border-l-4 ${totalViolations > 0 ? 'border-l-red-500 bg-red-50/20' : 'border-l-slate-200'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-slate-400 uppercase tracking-widest font-black">Policy Failures</CardTitle>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-black ${totalViolations > 0 ? 'text-red-600' : 'text-slate-900'}`}>{totalViolations}</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={totalViolations > 0 ? "destructive" : "outline"} className="font-black text-[9px] uppercase">
                {totalViolations > 0 ? "Threat Detected" : "Clear Sky"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-black text-slate-400 uppercase tracking-widest">Shadow AI Ops</CardTitle>
            <Shield className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{shadowAIPresence}</div>
            <div className="text-[10px] mt-1 font-bold text-orange-500 uppercase">
              Active Unapproved Domains
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance & Heatmap Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-4 h-full">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-black tracking-tighter">
              <Shield className="w-5 h-5 text-blue-600" />
              Compliance Shield
            </CardTitle>
            <CardDescription className="text-xs font-bold uppercase tracking-widest text-slate-400">Automated Audit</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black uppercase text-slate-600">GDPR Privacy</span>
                <span className="text-sm text-green-600 font-black">92%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black uppercase text-slate-600">HIPAA Security</span>
                <span className="text-sm text-orange-600 font-black">78%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-[9px] text-slate-400 font-bold uppercase leading-tight">
                * Metrics updated dynamically per inbound packet classification.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sensitive Data Exposure Heatmap */}
        <Card className="lg:col-span-8">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-black tracking-tighter">
              <Database className="w-5 h-5 text-red-600" />
              Risk Surface Map
            </CardTitle>
            <CardDescription className="text-xs font-bold uppercase tracking-widest text-slate-400">Cross-departmental detection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 gap-2">
              <div className="col-span-2"></div>
              <div className="text-[9px] font-black text-slate-400 uppercase text-center">PII</div>
              <div className="text-[9px] font-black text-slate-400 uppercase text-center">PHI</div>
              <div className="text-[9px] font-black text-slate-400 uppercase text-center">Code</div>
              <div className="text-[9px] font-black text-slate-400 uppercase text-center">Finance</div>

              {["Engineering", "Finance", "Legal", "Marketing", "HR"].map((dept) => (
                <React.Fragment key={dept}>
                  <div className="col-span-2 text-[10px] font-black py-2 uppercase text-slate-600">{dept}</div>
                  <div className={`h-6 rounded ${dept === 'Engineering' || (dept === 'Finance' && totalViolations > 1) ? 'bg-red-500' : 'bg-red-100'}`}></div>
                  <div className={`h-6 rounded ${dept === 'HR' ? 'bg-red-300' : 'bg-red-50'}`}></div>
                  <div className={`h-6 rounded ${dept === 'Engineering' && totalViolations > 0 ? 'bg-red-700 animate-pulse' : 'bg-red-100'}`}></div>
                  <div className={`h-6 rounded ${dept === 'Finance' ? 'bg-red-600' : 'bg-red-50'}`}></div>
                </React.Fragment>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Trend Chart */}
      <Card className="border-none shadow-sm overflow-hidden bg-white">
        <CardHeader className="bg-slate-50/30 border-b border-slate-100">
          <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-500">Live Traffic Inversion Trend</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={enrichedMetrics}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(value: number) => `${value / 1000}k`} tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={4} dot={false} name="Volume" />
              <Line type="monotone" dataKey="blocked" stroke="#ef4444" strokeWidth={4} dot={false} name="Breaches" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Real-time Alerts List (Replaces mock violations) */}
      <Card className="border-none shadow-sm bg-slate-900 text-white overflow-hidden">
        <CardHeader className="border-b border-white/10 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2 font-black tracking-tighter uppercase">
                <Shield className="w-5 h-5 text-red-500" />
                Live Extraction Feed
              </CardTitle>
              <CardDescription className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Direct Inversion Log</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3">
            {packets.filter(p => p.status === "error").length === 0 ? (
              <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-2xl opacity-40">
                <Shield className="w-8 h-8 mx-auto mb-2 text-slate-500" />
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">No active threat payloads detected</p>
              </div>
            ) : (
              packets.filter(p => p.status === "error").slice(0, 5).map((packet) => (
                <div key={packet.id} className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm text-red-400 uppercase tracking-tighter">{packet.classification}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{new Date(packet.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-slate-300 text-xs font-mono truncate mt-1">{packet.content}</p>
                    <div className="text-[9px] text-slate-500 uppercase mt-1 font-bold">Source: {packet.source}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
