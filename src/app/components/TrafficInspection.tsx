import { useState } from "react";
import { Shield, Search, Filter, Eye, Ban, CheckCircle, AlertCircle, Clock, Activity, Database } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { useSentinel } from "./Root";

export function TrafficInspection() {
  const { packets } = useSentinel();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBlocked, setFilterBlocked] = useState("all");
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  // Map packets to the format expected by the table (if needed)
  const filteredLogs = packets.filter((log) => {
    const matchesSearch = log.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.classification.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterBlocked === "all" ||
      (filterBlocked === "blocked" && log.status === "error") ||
      (filterBlocked === "allowed" && log.status === "success");

    return matchesSearch && matchesFilter;
  });

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-600";
    if (score >= 50) return "text-orange-600";
    if (score >= 30) return "text-yellow-600";
    return "text-green-600";
  };

  const totalViolations = packets.filter(p => p.status === "error").length;
  const avgRisk = packets.length > 0
    ? (packets.reduce((acc, p) => acc + p.riskScore, 0) / packets.length).toFixed(0)
    : 0;

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Traffic Fingerprinting</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Deep Packet Inspection (DPI) & Live Inversion Stream</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl shadow-lg shadow-orange-900/20">
          <Activity className="w-4 h-4 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest">DPI Engine: Intercepting</span>
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-3.5 h-3.5" />
              Ingress Volume
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{packets.length} <span className="text-[10px] text-slate-400">PKTS</span></div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Current Session Ingress</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Ban className="w-3.5 h-3.5" />
              Policy Hits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-red-600">{totalViolations}</div>
            <p className="text-[10px] text-red-500 mt-1 font-bold uppercase">Automated Interceptions</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm border-l-4 border-l-red-500 bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" />
              Aggregate Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-black ${Number(avgRisk) > 50 ? 'text-red-600' : 'text-slate-900'}`}>{avgRisk}</div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase font-black">Mean Threat Index</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Shield className="w-3.5 h-3.5" />
              Bridge Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-blue-600 uppercase">Active</div>
            <p className="text-[10px] text-blue-500 mt-1 font-bold uppercase">MitM Governance Live</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-none shadow-sm bg-slate-900 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="Live Search: Payload Content, Source, or Classification..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-slate-600 h-11"
              />
            </div>
            <Select value={filterBlocked} onValueChange={setFilterBlocked}>
              <SelectTrigger className="w-full md:w-56 bg-white/5 border-white/10 h-11">
                <SelectValue placeholder="Action Taken" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white">
                <SelectItem value="all">Full Packet Stream</SelectItem>
                <SelectItem value="blocked">DLP Breaches Only</SelectItem>
                <SelectItem value="allowed">Clean Traffic Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Traffic Logs */}
      <div className="space-y-4">
        {filteredLogs.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <Database className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-400 uppercase tracking-tighter">No Active Traffic Inversion</h3>
            <p className="text-sm text-slate-400 font-medium italic mt-1">Awaiting ingress from Sentinel Extension bridge</p>
          </div>
        ) : (
          filteredLogs.map((log) => (
            <Card key={log.id} className={`border-none shadow-sm hover:shadow-md transition-all overflow-hidden ${log.status === 'error' ? "bg-red-50/50" : "bg-white"}`}>
              <CardContent className="p-0">
                <div className="flex items-stretch">
                  <div className={`w-1.5 h-auto ${log.status === 'error' ? "bg-red-600" : "bg-green-500"}`} />
                  <div className="p-6 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-1 rounded uppercase font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                        {log.status === 'error' ? (
                          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-red-600 text-white text-[9px] font-black uppercase tracking-widest shadow-sm shadow-red-900/40">
                            <Ban className="w-3 h-3" />
                            DLP Intercept
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-green-600 text-white text-[9px] font-black uppercase tracking-widest shadow-sm shadow-green-900/40">
                            <CheckCircle className="w-3 h-3" />
                            Policy Clear
                          </div>
                        )}
                        <div className="px-2 py-1 rounded-lg bg-slate-800 text-white text-[9px] font-black uppercase tracking-widest">
                          {log.source.split('.')[0]}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 opacity-50">
                        {log.id}
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 border border-slate-200">
                          {log.source.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="block text-[9px] font-black text-slate-400 uppercase tracking-tight mb-0.5">Origin Domain</span>
                          <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">{log.source}</span>
                        </div>
                      </div>
                      <div className="hidden md:block w-px h-8 bg-slate-200" />
                      <div>
                        <span className="block text-[9px] font-black text-slate-400 uppercase tracking-tight mb-0.5">Classification</span>
                        <Badge variant={log.status === 'error' ? "destructive" : "outline"} className="font-black text-[9px] uppercase tracking-widest border-2">
                          {log.classification}
                        </Badge>
                      </div>
                      <div className="flex-1" />
                      <div className="text-right">
                        <span className="block text-[9px] font-black text-slate-400 uppercase tracking-tight mb-0.5">Threat Metric</span>
                        <div className={`text-xl font-black ${getRiskColor(log.riskScore)}`}>
                          {log.riskScore}<span className="text-[10px] text-slate-400 ml-0.5">/100</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950 rounded-2xl p-5 relative overflow-hidden group border border-white/5">
                      <div className="absolute top-2 right-4 opacity-20 text-[9px] font-black text-white bg-blue-600 px-2 py-0.5 rounded tracking-widest uppercase">Inspect Ingress</div>
                      <div className="flex items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-mono text-blue-400 leading-relaxed font-bold break-all">
                            {log.content}
                          </p>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-slate-500 hover:text-white hover:bg-white/10"
                              onClick={() => setSelectedLog(log)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl border-slate-800 bg-slate-950 text-white rounded-3xl">
                            <DialogHeader className="border-b border-white/10 pb-6">
                              <DialogTitle className="text-3xl font-black flex items-center gap-3 tracking-tighter uppercase italic">
                                <Shield className="w-8 h-8 text-blue-500 fill-blue-500/20" />
                                Forensics: {log.id.toUpperCase()}
                              </DialogTitle>
                            </DialogHeader>
                            {selectedLog && (
                              <div className="space-y-8 pt-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Timestamp</span>
                                    <div className="text-xs font-bold font-mono text-blue-300">{new Date(selectedLog.timestamp).toLocaleString()}</div>
                                  </div>
                                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Source</span>
                                    <div className="text-xs font-bold uppercase">{selectedLog.source}</div>
                                  </div>
                                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 col-span-2">
                                    <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Status</span>
                                    <Badge variant={selectedLog.status === 'error' ? "destructive" : "outline"} className="font-black text-[10px] uppercase border-2">
                                      {selectedLog.status === 'error' ? 'BLOCKED @ EDGE' : 'SANCTIONED FLOW'}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Reconstructed Payload</span>
                                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                      <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Integrity Verified</span>
                                    </div>
                                  </div>
                                  <div className="bg-black border border-white/10 rounded-2xl p-6 font-mono text-sm leading-relaxed text-blue-300 shadow-2xl max-h-[400px] overflow-auto border-l-4 border-l-blue-600">
                                    <div className="opacity-30 mb-4 text-[10px] uppercase font-bold tracking-widest">--- INGRESS RECONSTRUCTION START ---</div>
                                    {selectedLog.content}
                                    <div className="opacity-30 mt-4 text-[10px] uppercase font-bold tracking-widest">--- INGRESS RECONSTRUCTION END ---</div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5">
                                  <div className="flex-1">
                                    <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Threat Profile Matrix</span>
                                    <div className="flex items-center gap-6">
                                      <span className={`text-5xl font-black ${getRiskColor(selectedLog.riskScore)} tracking-tighter`}>{selectedLog.riskScore}</span>
                                      <div className="flex-1 h-4 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                        <div
                                          className={`h-full transition-all duration-1000 ${selectedLog.riskScore > 75 ? "bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]" : "bg-blue-600"
                                            }`}
                                          style={{ width: `${selectedLog.riskScore}%` }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}