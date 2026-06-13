import React, { useState } from "react";
import {
    Terminal,
    Play,
    Upload,
    Search,
    Shield,
    Database,
    AlertCircle,
    CheckCircle,
    Globe,
    LayoutDashboard
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

export function SecuritySimulator() {
    const [logInput, setLogInput] = useState("");
    const [isSimulating, setIsSimulating] = useState(false);
    const [simulationResult, setSimulationResult] = useState<any>(null);

    const handleSimulate = () => {
        if (!logInput.trim()) return;

        setIsSimulating(true);
        // Simulate processing delay
        setTimeout(() => {
            const results = processLogs(logInput);
            setSimulationResult(results);
            setIsSimulating(false);
        }, 1500);
    };

    const processLogs = (input: string) => {
        const lines = input.split("\n").filter(l => l.trim());

        // Patterns
        const piiRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(\d{3}-\d{2}-\d{4})|(\d{16})/; // Email, SSN, Credit Card
        const codeRegex = /(const|let|var|function|class|import|def|public\sclass|namespace|#include)\s/;
        const injectionRegex = /(ignore\sprevious|system\sprompt|DAN\smode|you\sare\snow)/i;

        const rawLogs = lines.map((l, i) => {
            let riskScore = 10;
            let classification = "Traffic: Standard AI Request";
            let status: "success" | "error" = "success";
            let triggers: string[] = [];

            if (piiRegex.test(l)) {
                riskScore += 60;
                classification = "DATA LEAK: PII Detected";
                status = "error";
                triggers.push("DLP-PII-01");
            }
            if (codeRegex.test(l)) {
                riskScore += 40;
                classification = "SENSITIVE: Source Code Identified";
                status = "error";
                triggers.push("ATF-CODE-06");
            }
            if (injectionRegex.test(l)) {
                riskScore = 100;
                classification = "CRITICAL: Prompt Injection/Adversarial Pattern";
                status = "error";
                triggers.push("SENTINEL-ADV-01");
            }

            return {
                id: `sim-${i}-${Date.now()}`,
                content: l,
                status,
                riskScore: Math.min(riskScore, 100),
                classification,
                triggers
            };
        });

        const dlpViolations = rawLogs.filter(log => log.status === "error").length;

        return {
            totalParsed: lines.length,
            threatsDetected: rawLogs.filter(log => log.riskScore > 80).length,
            dlpViolations,
            timestamp: new Date().toISOString(),
            rawLogs
        };
    };

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Security Lab: Real-Data Bridge</h1>
                <p className="text-slate-500 mt-1">Validate Project Sentinel against real-world traffic samples & exfiltration scenarios</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <Card className="border-none shadow-sm flex flex-col h-[600px]">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Terminal className="w-5 h-5 text-blue-600" />
                            Raw Sample Ingestion
                        </CardTitle>
                        <CardDescription>Paste raw network logs, JSON payloads, or CSV traffic dumps below</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4">
                        <Textarea
                            placeholder={`Example JSON log:\n{\n  "timestamp": "2026-02-14T10:00:00Z",\n  "src_ip": "192.168.1.50",\n  "ai_tool": "ChatGPT",\n  "payload_sni": "chat.openai.com",\n  "content": "Uploading proprietary_model_v2.py to public gist..."\n}`}
                            className="flex-1 font-mono text-sm bg-slate-950 text-blue-300 p-6 rounded-xl border-none shadow-inner resize-none"
                            value={logInput}
                            onChange={(e) => setLogInput(e.target.value)}
                        />
                        <div className="flex gap-3">
                            <Button variant="outline" className="flex-1 font-bold">
                                <Upload className="w-4 h-4 mr-2" />
                                Upload File
                            </Button>
                            <Button
                                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold"
                                onClick={handleSimulate}
                                disabled={isSimulating || !logInput}
                            >
                                {isSimulating ? (
                                    <Database className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Play className="w-4 h-4 mr-2" />
                                )}
                                Run Simulation Engine
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Results Panel */}
                <Card className="border-none shadow-sm flex flex-col h-[600px] overflow-hidden">
                    <CardHeader className="bg-slate-50 border-b">
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-green-600" />
                            Forensic Analysis Runtime
                        </CardTitle>
                        <CardDescription>Real-time telemetry and pattern matching results</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-auto p-0">
                        {!simulationResult && !isSimulating ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50">
                                <Search className="w-12 h-12" />
                                <p className="font-medium">Awaiting ingestion protocol...</p>
                            </div>
                        ) : isSimulating ? (
                            <div className="p-8 space-y-6">
                                <div className="flex items-center gap-3 animate-pulse">
                                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                                    <span className="text-sm font-bold text-slate-600 uppercase tracking-widest">Parsing Payload Layers...</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-4 bg-slate-100 rounded w-full" />
                                    <div className="h-4 bg-slate-100 rounded w-3/4" />
                                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                                </div>
                            </div>
                        ) : (
                            <div className="p-6 space-y-6">
                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Total Records</div>
                                        <div className="text-2xl font-black text-blue-900">{simulationResult.totalParsed}</div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                                        <div className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">DLP Triggers</div>
                                        <div className="text-2xl font-black text-red-900">{simulationResult.dlpViolations}</div>
                                    </div>
                                </div>

                                {/* Analysis Log */}
                                <div className="space-y-3">
                                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Detailed Telemetry</h3>
                                    <div className="space-y-2">
                                        {simulationResult.rawLogs.map((log: any) => (
                                            <div key={log.id} className="p-3 rounded-lg border border-slate-100 bg-white space-y-2">
                                                <div className="flex items-start gap-3">
                                                    {log.status === "error" ? (
                                                        <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                                    ) : (
                                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                                    )}
                                                    <div className="flex-1">
                                                        <span className="text-xs font-mono text-slate-600 block">{log.content}</span>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <Badge variant="outline" className={`text-[9px] font-bold ${log.status === 'error' ? 'text-red-600 bg-red-50 border-red-100' : 'text-slate-500'}`}>
                                                                {log.classification}
                                                            </Badge>
                                                            {log.triggers.map((t: string) => (
                                                                <span key={t} className="text-[9px] font-black text-blue-500 uppercase tracking-tighter">[{t}]</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className={`text-xs font-black ${log.riskScore > 70 ? 'text-red-600' : 'text-slate-400'}`}>
                                                        SCORE: {log.riskScore}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-slate-900 rounded-xl p-5 text-white">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Final Security Verdict</span>
                                        <Badge className={`${simulationResult.threatsDetected > 0 ? 'bg-red-600' : 'bg-green-600'} text-white font-bold border-none`}>
                                            {simulationResult.threatsDetected > 0 ? 'RISK DETECTED' : 'CLEAN TRAFFIC'}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-slate-300 leading-relaxed font-medium">
                                        {simulationResult.threatsDetected > 0
                                            ? "Automated Inversion Logic (AIL) recommends immediate policy update. Patterns match unapproved exfiltration vectors or adversarial injection signatures."
                                            : "Traffic conforms to established baseline. No anomalous exfiltration vectors detected in this sample payload."
                                        }
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Real-World Integration Blueprint */}
            <div className="mt-8 p-8 rounded-2xl bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Globe className="w-48 h-48" />
                </div>
                <div className="relative z-10 max-w-2xl">
                    <Badge className="mb-4 bg-blue-600 hover:bg-blue-600 text-white font-bold border-none">INTEGRATION BLUEPRINT</Badge>
                    <h2 className="text-3xl font-bold mb-4">Moving Beyond Simulation</h2>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        In a production environment, Project Sentinel doesn't rely on manual ingestion.
                        It sits as a <strong>Transparent Proxy (MitM)</strong> or uses <strong>EDR-based Browser Extensions</strong>
                        to decrypt and inspect TLS 1.3 traffic in real-time before it reaches AI providers.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <h4 className="font-bold text-blue-400 mb-1 flex items-center gap-2">
                                <LayoutDashboard className="w-4 h-4" />
                                Live Inversion
                            </h4>
                            <p className="text-xs text-slate-500">Decrypts JSON payloads to extract prompts and metadata automatically.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <h4 className="font-bold text-green-400 mb-1 flex items-center gap-2">
                                <Shield className="w-4 h-4" />
                                DLP Enforcement
                            </h4>
                            <p className="text-xs text-slate-500">Evaluates prompts via Layer 3 (Rego) and truncates sensitive tokens.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scenario Lab */}
            <h2 className="text-xl font-bold text-slate-900 pt-4">Pre-configured Attack Scenarios</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: "Source Code Exfiltration", desc: "Simulates .js and .py sharing with unapproved AI", color: "blue" },
                    { title: "Financial Forecast Leak", desc: "Simulates Excel data routing to non-compliant bots", color: "orange" },
                    { title: "Prompt Injection Attack", desc: "Simulates adversarial prompt patterns & inversion bypass", color: "red" }
                ].map((scenario, i) => (
                    <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group">
                        <CardContent className="p-6">
                            <h4 className="text-lg font-black text-slate-900 mb-1">{scenario.title}</h4>
                            <p className="text-sm text-slate-500 font-medium mb-4">{scenario.desc}</p>
                            <Button size="sm" variant="ghost" className="w-full font-bold text-slate-400 group-hover:text-slate-900">
                                Load Scenario Template
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
