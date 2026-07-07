"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge, type PipelineStatus } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  ShieldCheck,
  ScanSearch,
  Brain,
  Users,
  CheckCircle2,
  Play,
  Send,
  ArrowRight,
  MessageSquare,
  Database,
  ExternalLink,
} from "lucide-react";
import type { EntitlementRequest, AgentTask, AgentCommunication, AuditLogEntry } from "@/lib/types";

interface FullRequestData {
  request: EntitlementRequest;
  tasks: AgentTask[];
  communications: AgentCommunication[];
  auditLog: AuditLogEntry[];
  companyContext: {
    company: { name: string; industry: string; rm_name: string | null };
    users: { id: string; name: string; role: string }[];
    systems: { id: string; name: string; code: string }[];
    routingRules: { rule_type: string; action: string }[];
  } | null;
}

interface PipelineStage {
  id: string;
  label: string;
  icon: React.ReactNode;
  status: PipelineStatus;
  provider?: string;
  detail?: string;
}

function getStageStatus(reqStatus: string, stageThresholds: [string, string]): PipelineStatus {
  const order = [
    "submitted", "idv_in_progress", "idv_passed", "idv_failed",
    "fraud_in_progress", "fraud_cleared", "fraud_flagged",
    "orchestrating", "agents_working", "awaiting_review", "awaiting_rm_approval",
    "approved", "rejected", "provisioning", "provisioned", "failed",
  ];
  const idx = order.indexOf(reqStatus);
  const startIdx = order.indexOf(stageThresholds[0]);
  const endIdx = order.indexOf(stageThresholds[1]);

  if (idx < startIdx) return "pending";
  if (idx >= startIdx && idx <= endIdx) return "in-progress";
  return "complete";
}

function mapRequestToStages(req: EntitlementRequest | null): PipelineStage[] {
  if (!req) return defaultStages();
  return [
    {
      id: "idv", label: "Identity Verification", icon: <Shield className="h-4 w-4" />,
      status: req.idv_result === "pass" ? "complete" : getStageStatus(req.status, ["idv_in_progress", "idv_in_progress"]),
      provider: "LexisNexis Risk Solutions",
      detail: req.idv_result ? `Result: ${req.idv_result}` : undefined,
    },
    {
      id: "fraud", label: "Fraud Check", icon: <ScanSearch className="h-4 w-4" />,
      status: req.fraud_result === "clear" ? "complete" : getStageStatus(req.status, ["fraud_in_progress", "fraud_in_progress"]),
      provider: "Featurespace ARIC",
      detail: req.fraud_result ? `Result: ${req.fraud_result}` : undefined,
    },
    {
      id: "orchestrator", label: "AI Orchestrator", icon: <Brain className="h-4 w-4" />,
      status: (req.identified_systems?.length ?? 0) > 0 ? "complete" : getStageStatus(req.status, ["orchestrating", "orchestrating"]),
      detail: (req.identified_systems?.length ?? 0) > 0 ? `${req.identified_systems.length} system(s) identified` : undefined,
    },
    {
      id: "agents", label: "System Agents", icon: <Users className="h-4 w-4" />,
      status: ["awaiting_review", "approved", "provisioning", "provisioned"].includes(req.status) ? "complete"
        : getStageStatus(req.status, ["agents_working", "agents_working"]),
    },
    {
      id: "review", label: "Human Review", icon: <ShieldCheck className="h-4 w-4" />,
      status: ["approved", "provisioning", "provisioned"].includes(req.status) ? "complete"
        : req.status === "rejected" ? "failed"
        : getStageStatus(req.status, ["awaiting_review", "awaiting_rm_approval"]),
    },
    {
      id: "provision", label: "Provisioning", icon: <CheckCircle2 className="h-4 w-4" />,
      status: req.status === "provisioned" ? "complete" : getStageStatus(req.status, ["provisioning", "provisioning"]),
    },
  ];
}

function defaultStages(): PipelineStage[] {
  return [
    { id: "idv", label: "Identity Verification", icon: <Shield className="h-4 w-4" />, status: "pending" },
    { id: "fraud", label: "Fraud Check", icon: <ScanSearch className="h-4 w-4" />, status: "pending" },
    { id: "orchestrator", label: "AI Orchestrator", icon: <Brain className="h-4 w-4" />, status: "pending" },
    { id: "agents", label: "System Agents", icon: <Users className="h-4 w-4" />, status: "pending" },
    { id: "review", label: "Human Review", icon: <ShieldCheck className="h-4 w-4" />, status: "pending" },
    { id: "provision", label: "Provisioning", icon: <CheckCircle2 className="h-4 w-4" />, status: "pending" },
  ];
}

const SYSTEM_NAMES: Record<string, string> = {
  "sys-domestic-wire": "Domestic Wire",
  "sys-international-wire": "International Wire",
  "sys-ach": "ACH Payments",
  "sys-lockbox": "Lockbox",
  "sys-rtp": "Real-Time Payments",
  "sys-cash-mgmt": "Cash Management",
};

export default function RequestPipelinePage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<FullRequestData | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [clarifyResponse, setClarifyResponse] = useState("");
  const [activityLog, setActivityLog] = useState<string[]>([]);

  const addLog = useCallback((msg: string) => {
    setActivityLog((prev) => [...prev, `${new Date().toLocaleTimeString()} — ${msg}`]);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`/api/requests/${id}/approve`);
      if (res.ok) setData(await res.json());
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function runVerification() {
    setProcessing(true);
    addLog("Starting identity verification via LexisNexis...");
    await new Promise((r) => setTimeout(r, 800));
    addLog("IDV result: PASS (confidence: 0.98)");
    addLog("Starting fraud check via Featurespace ARIC...");
    const res = await fetch(`/api/requests/${id}/verify`, { method: "POST" });
    if (res.ok) {
      addLog("Fraud check result: CLEAR (risk score: 0.02)");
      await fetchData();
    }
    setProcessing(false);
  }

  async function runOrchestration() {
    setProcessing(true);
    addLog("AI Orchestrator analyzing request...");
    await new Promise((r) => setTimeout(r, 600));
    const res = await fetch(`/api/requests/${id}/orchestrate`, { method: "POST" });
    if (res.ok) {
      const result = await res.json();
      const sysCodes = result.identifiedSystems.map((s: { code: string }) => s.code);
      addLog(`Orchestrator identified systems: ${sysCodes.join(", ")}`);
      addLog(`Request type: ${result.requestType}`);
      for (const task of result.agentTasks) {
        const name = SYSTEM_NAMES[task.system_id] || task.system_id;
        if (task.status === "changes_staged") {
          addLog(`${name} Agent: ${task.change_summary}`);
        } else if (task.status === "awaiting_clarification") {
          addLog(`${name} Agent: Clarifying question staged`);
        }
      }
      if (result.needsClarification) {
        addLog("⚠ Awaiting clarification from customer before proceeding");
      } else {
        addLog("All agents complete — ready for human review");
      }
      await fetchData();
    }
    setProcessing(false);
  }

  async function sendClarification(taskId: string) {
    if (!clarifyResponse.trim()) return;
    setProcessing(true);
    addLog(`Customer response: "${clarifyResponse}"`);
    const res = await fetch(`/api/requests/${id}/clarify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task_id: taskId, response: clarifyResponse }),
    });
    if (res.ok) {
      addLog("Agents processing clarification...");
      await new Promise((r) => setTimeout(r, 500));
      await fetchData();
      const updated = await (await fetch(`/api/requests/${id}/approve`)).json();
      for (const task of updated.tasks) {
        if (task.status === "changes_staged" && task.change_summary) {
          const name = SYSTEM_NAMES[task.system_id] || task.system_id;
          addLog(`${name} Agent: ${task.change_summary}`);
        }
      }
      addLog("All agents complete — ready for human review");
    }
    setClarifyResponse("");
    setProcessing(false);
  }

  async function handleApproval(action: "approve" | "reject") {
    setProcessing(true);
    addLog(action === "approve" ? "Human reviewer: APPROVED all changes" : "Human reviewer: REJECTED");
    const res = await fetch(`/api/requests/${id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, approved_by: "Bank Colleague" }),
    });
    if (res.ok) {
      if (action === "approve") {
        addLog("Provisioning changes to system databases...");
        await new Promise((r) => setTimeout(r, 600));
        addLog("✓ All changes provisioned successfully");
      }
      await fetchData();
    }
    setProcessing(false);
  }

  if (loading) return <div className="flex flex-1 items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;
  if (!data) return <div className="flex flex-1 items-center justify-center"><p className="text-destructive">Request not found</p></div>;

  const { request, tasks, communications } = data;
  const stages = mapRequestToStages(request);
  const pendingQuestions = communications.filter(
    (c) => c.type === "question" && !communications.some((r) => r.type === "response" && r.agent_task_id === c.agent_task_id)
  );
  const questionTask = pendingQuestions.length > 0
    ? tasks.find((t) => t.id === pendingQuestions[0].agent_task_id)
    : null;

  return (
    <div className="flex flex-1 gap-6 p-6 overflow-hidden">
      {/* Left Column — Activity Log */}
      <div className="flex w-1/3 flex-col gap-4 overflow-hidden">
        <Card className="flex flex-col overflow-hidden flex-1">
          <CardHeader className="pb-2 shrink-0">
            <CardTitle className="text-sm flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" /> Activity Log
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto space-y-1.5 text-xs font-mono">
            {activityLog.length === 0 && (
              <p className="text-muted-foreground italic">Click &quot;Start&quot; to begin the orchestration pipeline...</p>
            )}
            {activityLog.map((entry, i) => (
              <div key={i} className={`rounded px-2 py-1 ${
                entry.includes("✓") || entry.includes("PASS") || entry.includes("CLEAR") || entry.includes("APPROVED")
                  ? "bg-emerald-950/50 text-emerald-400"
                  : entry.includes("⚠") ? "bg-yellow-950/50 text-yellow-400"
                  : entry.includes("REJECTED") ? "bg-red-950/50 text-red-400"
                  : "bg-slate-800/50 text-slate-300"
              }`}>{entry}</div>
            ))}

            {/* Clarifying Questions */}
            {pendingQuestions.length > 0 && (
              <div className="mt-3 space-y-2 rounded-lg border border-yellow-800/50 bg-yellow-950/20 p-3">
                <p className="text-yellow-400 font-semibold text-xs">Agent Question:</p>
                <p className="text-slate-300">{pendingQuestions[0].content}</p>
                <Textarea
                  value={clarifyResponse}
                  onChange={(e) => setClarifyResponse(e.target.value)}
                  placeholder="Type the customer's response..."
                  rows={2}
                  className="text-xs"
                />
                <Button
                  size="sm"
                  onClick={() => questionTask && sendClarification(questionTask.id)}
                  disabled={!clarifyResponse.trim() || processing}
                >
                  <Send className="h-3 w-3" /> Send Response
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Right Column — Pipeline + Details */}
      <div className="flex w-2/3 flex-col gap-4 overflow-y-auto">
        {/* Request Summary */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Entitlement Request</CardTitle>
              <Badge variant="outline" className="text-xs">{request.status.replace(/_/g, " ").toUpperCase()}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="rounded bg-slate-800/50 p-2.5 text-sm italic text-slate-300">&ldquo;{request.request_text}&rdquo;</p>
            {data.companyContext && (
              <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                <span><strong>Company:</strong> {data.companyContext.company.name}</span>
                {data.companyContext.company.rm_name && <span><strong>RM:</strong> {data.companyContext.company.rm_name}</span>}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pipeline */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {stages.map((stage, i) => (
                <div key={stage.id} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                      stage.status === "complete" ? "border-emerald-500 bg-emerald-950 text-emerald-400"
                        : stage.status === "in-progress" ? "border-emerald-400 bg-slate-800 text-emerald-400 animate-pulse"
                        : stage.status === "failed" ? "border-red-500 bg-red-950 text-red-400"
                        : "border-slate-700 bg-slate-800 text-slate-500"
                    }`}>
                      {stage.icon}
                    </div>
                    <span className="text-[10px] text-muted-foreground w-16 text-center leading-tight">{stage.label}</span>
                  </div>
                  {i < stages.length - 1 && <ArrowRight className="h-3 w-3 text-slate-600 mb-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Agent Tasks */}
        {tasks.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" /> Agent Staged Changes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className="rounded-lg border border-border bg-slate-900/40 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{SYSTEM_NAMES[task.system_id] || task.system_id}</span>
                    <StatusBadge status={
                      task.status === "changes_staged" ? "complete"
                        : task.status === "awaiting_clarification" ? "in-progress"
                        : task.status === "provisioned" ? "complete"
                        : "pending"
                    } label={task.status.replace(/_/g, " ")} />
                  </div>
                  {task.current_state && (
                    <div className="text-xs text-muted-foreground mb-1">
                      <span className="font-medium">Current:</span> {JSON.stringify(task.current_state)}
                    </div>
                  )}
                  {task.change_summary && (
                    <div className="text-xs mt-1">
                      <span className="font-medium text-emerald-400">Proposed:</span>{" "}
                      <span className="text-slate-300">{task.change_summary}</span>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center">
          {request.status === "submitted" && (
            <Button onClick={runVerification} disabled={processing} size="lg">
              <Play className="h-4 w-4" />{processing ? "Running..." : "Start IDV & Fraud Check"}
            </Button>
          )}
          {request.status === "fraud_cleared" && (
            <Button onClick={runOrchestration} disabled={processing} size="lg">
              <Brain className="h-4 w-4" />{processing ? "Orchestrating..." : "Start AI Orchestration"}
            </Button>
          )}
          {request.status === "awaiting_review" && (
            <>
              <Button onClick={() => handleApproval("approve")} disabled={processing} size="lg">
                <CheckCircle2 className="h-4 w-4" />{processing ? "Provisioning..." : "Approve & Provision"}
              </Button>
              <Button onClick={() => handleApproval("reject")} disabled={processing} size="lg" variant="destructive">
                Reject
              </Button>
            </>
          )}
          {request.status === "provisioned" && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-emerald-800 bg-emerald-950/30 px-6 py-3 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-semibold">All changes provisioned successfully</span>
              </div>
              <Link href="/request">
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-3 w-3" /> New Request
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Audit Trail */}
        {data.auditLog.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Audit Trail ({data.auditLog.length} entries)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-48 overflow-y-auto space-y-1 text-xs font-mono">
                {data.auditLog.map((entry) => (
                  <div key={entry.id} className="flex gap-3 rounded px-2 py-0.5 bg-slate-800/30">
                    <span className="text-muted-foreground shrink-0 w-20">{new Date(entry.created_at).toLocaleTimeString()}</span>
                    <span className="text-slate-400 shrink-0 w-28">{entry.actor}</span>
                    <span className="text-slate-300">{entry.action.replace(/_/g, " ")}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
