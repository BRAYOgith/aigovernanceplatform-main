import React from "react";
import { Terminal, Shield, AlertCircle, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useSentinel } from "./Root";

export function LiveMonitor() {
    const { packets, clearPackets, isConnected } = useSentinel();

    return (
        <div className="p-8 space-y-8 bg-slate-950 min-h-screen text-slate-200">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-white tracking-tighter flex items-center gap-3">
                        <Zap className="w-8 h-8 text-blue-500 fill-blue-500" />
                        LIVE TRAFFIC INVERSION
                    </h1>
                    <p className="text-slate-400 font-medium">Real-time interception of employee-to-AI payloads</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="text-xs bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                        onClick={clearPackets}
                    >
                        Clear Feeds
                    </Button>
                    <Badge variant="outline" className={`border-2 font-bold px-3 py-1 ${isConnected ? 'bg-green-500/10 text-green-500 border-green-500/30' : 'bg-red-500/10 text-red-500 border-red-500/30'}`}>
                        <span className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        {isConnected ? 'SENSORS ONLINE' : 'SENSORS OFFLINE'}
                    </Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Ticker */}
                <div className="lg:col-span-2 space-y-4 h-[700px] flex flex-col">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Global Interception Feed</h3>
                        <span className="text-[10px] font-bold text-blue-500 uppercase">System Bridge Active</span>
                    </div>

                    <div className="flex-1 overflow-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                        {packets.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-3xl opacity-30">
                                <Terminal className="w-12 h-12 mb-4" />
                                <p className="font-bold">Awaiting Inbound Payloads...</p>
                                <p className="text-xs">Inject Sentinel Script to start capture</p>
                            </div>
                        ) : (
                            packets.map((packet) => (
                                <div key={packet.id} className={`p-5 rounded-2xl border transition-all animate-in slide-in-from-right-4 duration-500 ${packet.status === 'error' ? 'bg-red-500/5 border-red-500/20' : 'bg-slate-900 border-slate-800'}`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${packet.status === 'error' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                                                <Shield className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-black text-white uppercase tracking-tighter">{packet.classification}</div>
                                                <div className="text-[10px] text-slate-500 truncate max-w-[200px] font-mono">{packet.source} • {new Date(packet.timestamp).toLocaleTimeString()}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`text-lg font-black ${packet.riskScore > 70 ? 'text-red-500' : 'text-slate-400'}`}>
                                                {packet.riskScore}<span className="text-[10px]">/100</span>
                                            </div>
                                            <div className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">Risk Scale</div>
                                        </div>
                                    </div>
                                    <div className="bg-black/40 p-4 rounded-xl font-mono text-sm border border-white/5 text-blue-100/80 leading-relaxed shadow-inner">
                                        <span className="text-blue-500 select-none">$</span> {packet.content}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Right: Security Analytics */}
                <div className="space-y-6">
                    <Card className="bg-slate-900 border-slate-800 text-white shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-xs font-black uppercase text-slate-500 tracking-widest">Inversion Deployment</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Zap className="w-8 h-8 text-blue-400" />
                                </div>
                                <p className="text-xs text-blue-200 font-bold mb-3 uppercase tracking-tighter">Live Verification Procedure:</p>
                                <ol className="text-[11px] space-y-2 text-slate-300 list-decimal pl-4 font-medium">
                                    <li>Navigate to <span className="text-blue-400 font-bold underline">chatgpt.com</span> or similar</li>
                                    <li>Open Dev Console (<kbd className="bg-slate-800 px-1 rounded text-[9px]">F12</kbd>)</li>
                                    <li>Inject <span className="text-blue-400 font-bold">SENTINEL_CAPTURE.js</span> logic</li>
                                    <li>Broadcast a prompt to trigger interception</li>
                                </ol>
                            </div>
                            <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black h-11 tracking-tighter shadow-lg shadow-blue-900/40">
                                EXPORT SESSION AUDIT
                            </Button>
                        </CardContent>
                    </Card>

                    <div className="p-6 rounded-3xl bg-red-600 shadow-2xl shadow-red-900/40 relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
                        <AlertCircle className="w-24 h-24 absolute -right-6 -bottom-6 opacity-20 text-white group-hover:rotate-12 transition-transform" />
                        <h3 className="text-xs font-black mb-1 uppercase tracking-widest text-red-100 opacity-80">Telemetry Count</h3>
                        <div className="text-5xl font-black mb-2 flex items-baseline gap-2">
                            {packets.length}
                            <span className="text-sm font-bold opacity-60">Interceptions</span>
                        </div>
                        <p className="text-[10px] text-red-100 font-bold leading-tight uppercase tracking-widest">
                            {packets.filter(p => p.status === 'error').length} Policy violations detected
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
