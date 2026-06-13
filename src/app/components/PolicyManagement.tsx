import { useState, useEffect } from "react";
import { Shield, Plus, Edit2, Trash2, Save, X, AlertCircle, Users, Activity, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface Policy {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: "critical" | "high" | "medium" | "low";
  action: "block" | "alert" | "log";
  conditions: string[];
  appliesTo: string[];
}

export function PolicyManagement() {
  const [policies, setPolicies] = useState<Policy[]>([]); // Start with 0 records as requested
  const [isCreating, setIsCreating] = useState(false);

  const togglePolicy = (id: string) => {
    setPolicies(policies.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  const deletePolicy = (id: string) => {
    setPolicies(policies.filter(p => p.id !== id));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-100 text-red-800 border-red-300";
      case "high": return "bg-orange-100 text-orange-800 border-orange-300";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low": return "bg-blue-100 text-blue-800 border-blue-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "block": return "bg-red-600";
      case "alert": return "bg-orange-500";
      case "log": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const criticalPolicies = policies.filter(p => p.severity === "critical" && p.enabled).length;

  return (
    <div className="p-8 space-y-8 bg-slate-50/50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Governance Vault</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Declarative OPA/Rego Enforcement & MitM Logic Control</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-blue-600 text-white border-none font-black px-4 py-2 rounded-xl shadow-lg shadow-blue-900/20">
            <Shield className="w-3.5 h-3.5 mr-1.5" />
            ENFORCEMENT: ACTIVE
          </Badge>
          <Dialog open={isCreating} onOpenChange={setIsCreating}>
            <DialogTrigger asChild>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white font-black h-11 px-6 rounded-xl">
                <Plus className="w-4 h-4 mr-2" />
                Draft Logic Pulse
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl border-slate-800 bg-slate-950 text-white rounded-3xl">
              <DialogHeader className="border-b border-white/10 pb-6">
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Rego Policy Compiler</DialogTitle>
                <DialogDescription className="text-slate-400">Define real-time interception logic for the Sentinel bridge</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 pt-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500">Pulse Identity</Label>
                    <Input placeholder="sentinel.rule.id" className="bg-white/5 border-white/10 text-blue-300 font-mono" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500">Impact Factor</Label>
                    <Select defaultValue="medium">
                      <SelectTrigger className="bg-white/5 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/10 text-white">
                        <SelectItem value="critical">CRITICAL (Hard Drop)</SelectItem>
                        <SelectItem value="high">HIGH (Quarantine)</SelectItem>
                        <SelectItem value="medium">MEDIUM (Log Alert)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2 font-mono">
                  <Label className="text-[10px] font-black uppercase text-slate-500">Rego Fragment</Label>
                  <Textarea className="bg-black border border-white/10 text-blue-400 h-48 rounded-2xl p-6" placeholder="package sentinel.auth\n\ndefault allow = false\n..." />
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <Button variant="outline" onClick={() => setIsCreating(false)} className="border-white/10 font-black h-11 rounded-xl uppercase text-[10px]">Cancel</Button>
                  <Button className="bg-blue-600 hover:bg-blue-500 text-white font-black h-11 px-8 rounded-xl uppercase text-[10px]">Commit Pulse</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Pulses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">{policies.length}</div>
            <p className="text-[10px] text-blue-600 mt-1 font-bold uppercase tracking-widest">Global Governance Set</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Decision Latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900">0.4ms</div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">Decision overhead</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border-l-4 border-l-red-600">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hard Guards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-red-600">{criticalPolicies}</div>
            <p className="text-[10px] text-red-500 mt-1 font-bold uppercase tracking-widest">Immediate Mitigation Enabled</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="pb-3">
            <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sync Integrity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-green-600">100%</div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase tracking-widest">Global Vault Consensus</p>
          </CardContent>
        </Card>
      </div>

      {/* Policy List */}
      <div className="space-y-4">
        {policies.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <Lock className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-400 uppercase tracking-tighter">Governance Vault Empty</h3>
            <p className="text-sm text-slate-400 font-medium italic mt-1">No custom enforcement pulses defined. System currently running on global defaults.</p>
          </div>
        ) : (
          policies.map((policy) => (
            <Card key={policy.id} className="border-none shadow-sm">
              {/* Simplified policy card for space */}
              <CardContent className="p-6">
                {policy.name}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Templates */}
      <div className="pt-8">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-6">Governance Blueprints</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm bg-slate-900 text-white p-6 hover:scale-[1.02] transition-transform cursor-pointer">
            <Shield className="w-8 h-8 text-blue-500 mb-4" />
            <h4 className="text-lg font-black uppercase tracking-tight mb-1">GDPR Sovereign</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 italic">EU Personas & Cross-border AI restrictions.</p>
            <Button size="sm" className="w-full bg-blue-600 text-[10px] font-black uppercase tracking-widest h-10 rounded-xl">Instantiate</Button>
          </Card>
          <Card className="border-none shadow-sm bg-slate-900 text-white p-6 hover:scale-[1.02] transition-transform cursor-pointer">
            <Shield className="w-8 h-8 text-orange-500 mb-4" />
            <h4 className="text-lg font-black uppercase tracking-tight mb-1">PII Extraction Guard</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 italic">Detects SSNs, CCs, and custom PII patterns.</p>
            <Button size="sm" className="w-full bg-orange-600 text-[10px] font-black uppercase tracking-widest h-10 rounded-xl">Instantiate</Button>
          </Card>
          <Card className="border-none shadow-sm bg-slate-900 text-white p-6 hover:scale-[1.02] transition-transform cursor-pointer">
            <Shield className="w-8 h-8 text-purple-500 mb-4" />
            <h4 className="text-lg font-black uppercase tracking-tight mb-1">Source Code DLP</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 italic">Blocks logic extraction of local codebases.</p>
            <Button size="sm" className="w-full bg-purple-600 text-[10px] font-black uppercase tracking-widest h-10 rounded-xl">Instantiate</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
