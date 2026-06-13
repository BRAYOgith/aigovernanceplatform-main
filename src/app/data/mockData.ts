export interface AITool {
  id: string;
  name: string;
  category: string;
  riskLevel: "critical" | "high" | "medium" | "low";
  approved: boolean;
  users: number;
  requests: number;
  dataVolume: string;
  lastSeen: string;
  vendor: string;
}

export interface PolicyViolation {
  id: string;
  timestamp: string;
  user: string;
  department: string;
  tool: string;
  violation: string;
  severity: "critical" | "high" | "medium" | "low";
  dataExposed: string;
  status: "open" | "investigating" | "resolved";
}

export interface TrafficLog {
  id: string;
  timestamp: string;
  user: string;
  destination: string;
  aiTool: string;
  payload: string;
  classification: string;
  blocked: boolean;
  riskScore: number;
}

export interface MetricData {
  date: string;
  requests: number;
  blocked: number;
  violations: number;
  uniqueTools: number;
}

export const aiTools: AITool[] = [
  {
    id: "1",
    name: "ChatGPT",
    category: "Conversational AI",
    riskLevel: "high",
    approved: false,
    users: 12450,
    requests: 845620,
    dataVolume: "145.3 GB",
    lastSeen: "2 minutes ago",
    vendor: "OpenAI",
  },
  {
    id: "2",
    name: "Claude",
    category: "Conversational AI",
    riskLevel: "high",
    approved: false,
    users: 8240,
    requests: 412800,
    dataVolume: "82.1 GB",
    lastSeen: "5 minutes ago",
    vendor: "Anthropic",
  },
  {
    id: "3",
    name: "GitHub Copilot",
    category: "Code Generation",
    riskLevel: "medium",
    approved: true,
    users: 8500,
    requests: 1240500,
    dataVolume: "312.7 GB",
    lastSeen: "1 minute ago",
    vendor: "GitHub/Microsoft",
  },
  {
    id: "4",
    name: "Midjourney",
    category: "Image Generation",
    riskLevel: "medium",
    approved: false,
    users: 2100,
    requests: 45600,
    dataVolume: "12.4 GB",
    lastSeen: "15 minutes ago",
    vendor: "Midjourney Inc",
  },
  {
    id: "5",
    name: "Gemini",
    category: "Conversational AI",
    riskLevel: "high",
    approved: false,
    users: 6400,
    requests: 215400,
    dataVolume: "94.8 GB",
    lastSeen: "3 minutes ago",
    vendor: "Google",
  },
  {
    id: "6",
    name: "Jasper AI",
    category: "Content Generation",
    riskLevel: "medium",
    approved: true,
    users: 1200,
    requests: 89300,
    dataVolume: "15.2 GB",
    lastSeen: "8 minutes ago",
    vendor: "Jasper AI",
  },
  {
    id: "7",
    name: "Perplexity AI",
    category: "Research AI",
    riskLevel: "medium",
    approved: false,
    users: 4500,
    requests: 156000,
    dataVolume: "42.9 GB",
    lastSeen: "6 minutes ago",
    vendor: "Perplexity",
  },
  {
    id: "8",
    name: "Shadow-GPT-Proxy",
    category: "Unknown/Evasive",
    riskLevel: "critical",
    approved: false,
    users: 450,
    requests: 85400,
    dataVolume: "18.6 GB",
    lastSeen: "1 hour ago",
    vendor: "Unknown",
  },
];

export const violations: PolicyViolation[] = [
  {
    id: "V001",
    timestamp: "2026-02-14 14:32:15",
    user: "sarah.chen@company.com",
    department: "Engineering",
    tool: "ChatGPT",
    violation: "Sensitive source code shared",
    severity: "critical",
    dataExposed: "Proprietary Core Lib Auth algorithm",
    status: "investigating",
  },
  {
    id: "V002",
    timestamp: "2026-02-14 14:15:42",
    user: "michael.ross@company.com",
    department: "Finance",
    tool: "Claude",
    violation: "Financial data exposure",
    severity: "critical",
    dataExposed: "FY26 Budget & Q4 projections",
    status: "open",
  },
  {
    id: "V003",
    timestamp: "2026-02-14 13:58:23",
    user: "emily.watson@company.com",
    department: "Marketing",
    tool: "Midjourney",
    violation: "Unapproved tool usage",
    severity: "medium",
    dataExposed: "Unreleased Product mockups",
    status: "resolved",
  },
  {
    id: "V004",
    timestamp: "2026-02-14 13:44:11",
    user: "james.taylor@company.com",
    department: "Legal",
    tool: "ChatGPT",
    violation: "Client PII shared",
    severity: "critical",
    dataExposed: "M&A Contract Terms - Project X",
    status: "investigating",
  },
  {
    id: "V005",
    timestamp: "2026-02-14 12:21:35",
    user: "lisa.park@company.com",
    department: "HR",
    tool: "Gemini",
    violation: "Employee data exposure",
    severity: "high",
    dataExposed: "Executive Salary spreadsheet",
    status: "resolved",
  },
  {
    id: "V006",
    timestamp: "2026-02-14 11:15:28",
    user: "david.kim@company.com",
    department: "Engineering",
    tool: "Shadow-GPT-Proxy",
    violation: "Unauthorized AI endpoint",
    severity: "critical",
    dataExposed: "Encrypted packet burst (Data Exfiltration suspect)",
    status: "open",
  },
];

export const trafficLogs: TrafficLog[] = [
  {
    id: "T001",
    timestamp: "2026-02-14 14:45:23",
    user: "john.doe@company.com",
    destination: "api.openai.com",
    aiTool: "ChatGPT",
    payload: "How do I optimize our database query for...",
    classification: "Technical Documentation",
    blocked: false,
    riskScore: 35,
  },
  {
    id: "T002",
    timestamp: "2026-02-14 14:44:58",
    user: "sarah.chen@company.com",
    destination: "api.openai.com",
    aiTool: "ChatGPT",
    payload: "Here's our authentication code: function auth...",
    classification: "Source Code - SENSITIVE",
    blocked: true,
    riskScore: 95,
  },
  {
    id: "T005",
    timestamp: "2026-02-14 14:41:47",
    user: "michael.ross@company.com",
    destination: "api.anthropic.com",
    aiTool: "Claude",
    payload: "Q4 Revenue: $45M, Projected growth...",
    classification: "Financial Data - SENSITIVE",
    blocked: true,
    riskScore: 98,
  },
];

export const metricsData: MetricData[] = [
  { date: "Feb 08", requests: 845000, blocked: 12400, violations: 450, uniqueTools: 842 },
  { date: "Feb 09", requests: 912000, blocked: 14500, violations: 480, uniqueTools: 856 },
  { date: "Feb 10", requests: 885000, blocked: 11200, violations: 420, uniqueTools: 865 },
  { date: "Feb 11", requests: 1045000, blocked: 21400, violations: 610, uniqueTools: 890 },
  { date: "Feb 12", requests: 985000, blocked: 18500, violations: 540, uniqueTools: 912 },
  { date: "Feb 13", requests: 1150000, blocked: 25400, violations: 720, uniqueTools: 945 },
  { date: "Feb 14", requests: 1285000, blocked: 28600, violations: 840, uniqueTools: 982 },
];

export const departmentData = [
  { name: "Engineering", requests: 456000, violations: 184, riskScore: 72 },
  { name: "Marketing", requests: 215000, violations: 86, riskScore: 45 },
  { name: "Sales", requests: 184000, violations: 112, riskScore: 58 },
  { name: "Finance", requests: 94000, violations: 145, riskScore: 85 },
  { name: "Legal", requests: 42000, violations: 68, riskScore: 68 },
  { name: "HR", requests: 38000, violations: 42, riskScore: 52 },
  { name: "Product", requests: 142000, violations: 94, riskScore: 64 },
];

export const riskDistribution = [
  { level: "Critical", count: 86, percentage: 11.5 },
  { level: "High", count: 184, percentage: 24.6 },
  { level: "Medium", count: 312, percentage: 41.7 },
  { level: "Low", count: 165, percentage: 22.1 },
];
