import { useState } from "react";
import { Search, Filter, Download, Shield, Users, Activity, Database, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useSentinel } from "./Root";

export function AIDiscovery() {
  const { packets } = useSentinel();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRisk, setFilterRisk] = useState("all");

  // Derive discovered tools from live traffic domains
  const discoveredDomains = Array.from(new Set(packets.map(p => p.source))).map(domain => {
    const domainPackets = packets.filter(p => p.source === domain);
    const maxRisk = Math.max(...domainPackets.map(p => p.riskScore));
    const riskLevel = maxRisk > 90 ? "critical" : maxRisk > 70 ? "high" : maxRisk > 40 ? "medium" : "low";

    return {
      id: domain,
      name: domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1),
      domain: domain,
      vendor: domain.split('.')[1] || "Enterprise",
      category: "Generative AI",
      riskLevel,
      riskScore: maxRisk,
      users: 1, // Simplified for local dev
      requests: domainPackets.length,
      dataVolume: (domainPackets.reduce((acc, p) => acc + p.content.length, 0) / 1024).toFixed(1) + " KB",
      lastSeen: new Date(domainPackets[0].timestamp).toLocaleTimeString(),
      approved: false // All newly discovered via MitM are unapproved by default
    };
  });

  const filteredTools = discoveredDomains.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === "all" || tool.riskLevel === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical": return "bg-red-100 text-red-800 border-red-300";
      case "high": return "bg-orange-100 text-orange-800 border-orange-300";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const unapprovedTools = discoveredDomains.filter(t => !t.approved).length;

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Shadow AI Discovery</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Passive TLS Fingerprinting & Real-Time Agent Identification</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-900/20">
          <Activity className="w-4 h-4 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest">Discovery Engine: Latency 14ms</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Intercepted Domains</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{discoveredDomains.length}</div>
            <p className="text-[10px] text-blue-600 mt-1 font-bold uppercase">Unique Endpoints Seen</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Shadow AI Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-orange-600">{unapprovedTools}</div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Zero-Trust Violations</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Detection Bridge</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900 uppercase">Active</div>
            <p className="text-[10px] text-green-600 mt-1 font-bold uppercase uppercase tracking-widest">Sensor Integrity OK</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Risk Avg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-red-600">
              {discoveredDomains.length > 0 ? (discoveredDomains.reduce((acc, t) => acc + t.riskScore, 0) / discoveredDomains.length).toFixed(0) : 0}
            </div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Enterprise Threat Level</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="border-none shadow-sm bg-slate-900 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="Search Discovered AI Signatures..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white h-11"
              />
            </div>
            <Select value={filterRisk} onValueChange={setFilterRisk}>
              <SelectTrigger className="w-full md:w-56 bg-white/5 border-white/10 h-11">
                <SelectValue placeholder="Risk Scoring" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white">
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="critical">Critical (Score 90+)</SelectItem>
                <SelectItem value="high">High (Score 70-89)</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="default" className="bg-blue-600 hover:bg-blue-500 text-white font-black uppercase text-[10px] h-11 px-8 rounded-xl tracking-widest">
              Sync Catalog
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tools List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTools.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-400 uppercase tracking-tighter">No AI Signatures Cataloged</h3>
            <p className="text-sm text-slate-400 font-medium italic mt-1">Interception engine is scanning for unapproved AI traffic...</p>
          </div>
        ) : (
          filteredTools.map((tool) => (
            <Card key={tool.id} className="border-none shadow-sm overflow-hidden transition-all hover:shadow-md bg-white">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row items-stretch">
                  <div className={`w-1.5 h-auto ${tool.riskLevel === 'critical' ? 'bg-red-600' :
                    tool.riskLevel === 'high' ? 'bg-orange-500' : 'bg-blue-600'
                    }`} />
                  <div className="p-6 flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                          <Shield className="w-6 h-6 text-slate-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{tool.name}</h3>
                            <Badge className="bg-orange-50 text-orange-600 border-orange-200 text-[8px] font-black uppercase tracking-widest">Shadow AI</Badge>
                          </div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tool.vendor} • {tool.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                          Endpoint: {tool.domain}
                        </div>
                        <Badge className={`${getRiskColor(tool.riskLevel)} border-none font-black px-3 py-1 text-[9px]`}>
                          RISK {tool.riskScore}/100
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Detected Clients</span>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-300" />
                          <span className="text-sm font-black text-slate-900">{tool.users}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Ingress Flow</span>
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-slate-300" />
                          <span className="text-sm font-black text-slate-900">{tool.requests} requests</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Export Volume</span>
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-slate-300" />
                          <span className="text-sm font-black text-slate-900">{tool.dataVolume}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">System Timestamp</span>
                        <div className="text-sm font-black text-slate-900 italic">{tool.lastSeen}</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50/50 border-l border-slate-100 p-6 flex flex-col justify-center gap-3 lg:w-56">
                    <Button size="sm" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black h-11 rounded-xl text-[10px] uppercase">
                      Authorize App
                    </Button>
                    <Button size="sm" variant="outline" className="w-full bg-white border-red-200 text-red-600 hover:bg-red-50 font-black h-11 rounded-xl text-[10px] uppercase">
                      Hard Block
                    </Button>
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
