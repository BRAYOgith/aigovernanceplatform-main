import { useState } from "react";
import { AlertTriangle, Search, Filter, CheckCircle, Clock, XCircle, Eye, Mail, MessageSquare, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useSentinel } from "./Root";

export function AlertsViolations() {
  const { packets } = useSentinel();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [filterStatus] = useState("all"); // Status is managed locally or via heuristics
  const [selectedViolation, setSelectedViolation] = useState<any | null>(null);

  // Filter only error-status packets for this view
  const violations = packets.filter(p => p.status === "error");

  const filteredViolations = violations.filter((v) => {
    const matchesSearch = v.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.classification.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.content.toLowerCase().includes(searchTerm.toLowerCase());

    // Heuristic severity mapping
    const severity = v.riskScore > 90 ? "critical" : v.riskScore > 70 ? "high" : "medium";
    const matchesSeverity = filterSeverity === "all" || severity === filterSeverity;

    return matchesSearch && matchesSeverity;
  });

  const getSeverityBadge = (score: number) => {
    if (score > 90) return <Badge className="bg-red-600 text-white border-none font-black uppercase tracking-widest text-[9px]">Critical</Badge>;
    if (score > 70) return <Badge className="bg-orange-600 text-white border-none font-black uppercase tracking-widest text-[9px]">High</Badge>;
    return <Badge className="bg-yellow-500 text-white border-none font-black uppercase tracking-widest text-[9px]">Medium</Badge>;
  };

  const totalViolations = violations.length;
  const criticalViolations = violations.filter(v => v.riskScore > 90).length;

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Alerts & Forensic Violations</h1>
          <p className="text-slate-500 mt-1 font-medium italic">High-priority policy breach detection and intervention log</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-red-600 text-white rounded-xl shadow-lg shadow-red-900/20 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest">Inversion Guard: Armed</span>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Detections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{totalViolations}</div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Active Session Breaches</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border-l-4 border-l-red-600">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Critical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-red-600 font-black">{criticalViolations}</div>
            <p className="text-[10px] text-red-500 mt-1 font-bold uppercase">Immediate Action Required</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mean Risk Factor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">
              {violations.length > 0 ? (violations.reduce((acc, v) => acc + v.riskScore, 0) / violations.length).toFixed(0) : 0}
            </div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Threat Intensity Index</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-blue-600">0%</div>
            <p className="text-[10px] text-blue-500 mt-1 font-bold uppercase">Auto-Isolation Active</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-none shadow-sm bg-slate-900 text-white">
        <CardContent className="p-6 space-y-4 md:space-y-0 md:flex gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input
              placeholder="Filter by Classification or Source URL..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-slate-600 h-11"
            />
          </div>
          <Select value={filterSeverity} onValueChange={setFilterSeverity}>
            <SelectTrigger className="w-full md:w-56 bg-white/5 border-white/10 h-11">
              <SelectValue placeholder="Severity Rank" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/10 text-white">
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical (90+ Risk)</SelectItem>
              <SelectItem value="high">High (70+ Risk)</SelectItem>
              <SelectItem value="medium">Medium Risk</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Violations List */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-slate-200 p-1 rounded-xl">
          <TabsTrigger value="all" className="rounded-lg font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white">All Breaches ({violations.length})</TabsTrigger>
          <TabsTrigger value="critical" className="rounded-lg font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-red-600 data-[state=active]:text-white">Critical ({criticalViolations})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredViolations.length === 0 ? (
            <div className="py-32 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <Shield className="w-16 h-16 text-slate-200 mx-auto mb-4" />
              <h3 className="text-xl font-black text-slate-400 uppercase tracking-tighter">Governance Engine Clear</h3>
              <p className="text-sm text-slate-400 font-medium italic mt-1">No active exfiltration attempts detected in the live stream.</p>
            </div>
          ) : (
            filteredViolations.map((violation) => (
              <Card key={violation.id} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden bg-white">
                <CardContent className="p-0">
                  <div className="flex items-stretch">
                    <div className={`w-1.5 h-auto ${violation.riskScore > 90 ? "bg-red-600" : "bg-orange-500"}`} />
                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${violation.riskScore > 90 ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'}`}>
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-black text-slate-900 uppercase tracking-tight leading-none mb-1">{violation.classification}</div>
                            <div className="text-[10px] font-mono text-slate-500">FID: {violation.id} • {new Date(violation.timestamp).toLocaleTimeString()}</div>
                          </div>
                        </div>
                        {getSeverityBadge(violation.riskScore)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Source Interface</span>
                          <span className="text-sm font-black text-slate-800 uppercase italic">{violation.source}</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-white border-2 border-red-50">
                          <span className="block text-[9px] font-black text-red-400 uppercase tracking-widest mb-1">DLP Extraction Target</span>
                          <span className="text-sm font-bold text-red-900 break-all truncate block">
                            {violation.content.substring(0, 50)}...
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900 text-white">
                          <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 text-center">Inversion Risk</span>
                          <div className="text-2xl font-black text-center text-red-500">{violation.riskScore}%</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1 font-black text-[10px] uppercase tracking-widest h-11 rounded-xl">
                              Perform Forensic Analysis
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl bg-slate-950 border-slate-800 text-white rounded-3xl">
                            <DialogHeader className="border-b border-white/10 pb-6">
                              <DialogTitle className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <Shield className="w-6 h-6 text-red-500" />
                                Violation Forensic Package
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-6 pt-6 font-mono">
                              <div className="bg-black/80 p-6 rounded-2xl border border-white/10 relative">
                                <div className="absolute top-2 right-4 text-[9px] font-black text-red-500 uppercase tracking-widest">Original Payload</div>
                                <p className="text-xs text-red-400 leading-relaxed font-bold">
                                  {violation.content}
                                </p>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                  <span className="block text-[9px] font-black text-slate-500 uppercase mb-2">Classification</span>
                                  <div className="text-xs font-bold text-white uppercase">{violation.classification}</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                  <span className="block text-[9px] font-black text-slate-500 uppercase mb-2">Risk Level</span>
                                  <div className="text-xs font-bold text-white uppercase">{violation.riskScore} / 100</div>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Add Oversight Memo</Label>
                                <Textarea placeholder="Enter incident response notes..." className="bg-white/5 border-white/10 text-xs rounded-xl h-24" />
                              </div>
                              <div className="flex gap-4">
                                <Button className="flex-1 bg-red-600 hover:bg-red-700 font-black uppercase text-[10px] h-12 rounded-2xl">Escalate to CISO</Button>
                                <Button variant="outline" className="flex-1 font-black uppercase text-[10px] h-12 rounded-2xl border-white/10">Mark Investigating</Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" className="px-6 h-11 rounded-xl text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-200">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
