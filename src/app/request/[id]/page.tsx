"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge, type PipelineStatus } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import {
  Shield,
  ShieldCheck,
  ScanSearch,
  Brain,
  Users,
  CheckCircle2,
  Play,
} from "lucide-react";
import type { EntitlementRequest } from "@/lib/types";

interface PipelineStage {
  id: string;
  label: string;
  icon: React.ReactNode;
  status: PipelineStatus;
  provider?: string;
  detail?: string;
}

function mapRequestToStages(req: EntitlementRequest | null): PipelineStage[] {
  if (!req) {
    return getDefaultStages();
  }

  const statusOrder = [
    "submitted",
    "idv_in_progress",
    "idv_passed",
    "fraud_in_progress",
    "fraud_cleared",
    "orchestrating",
    "agents_working",
    "awaiting_review",
    "approved",
    "provisioning",
    "provisioned",
  ];
  const idx = statusOrder.indexOf(req.status);

  return [
    {
      id: "idv",
      label: "Identity Verification",
      icon: <Shield className="h-4 w-4" />,
      status:
        idx < 1 ? "pending" : idx === 1 ? "in-progress" : req.idv_result === "pass" ? "complete" : "failed",
      provider: "LexisNexis Risk Solutions",
      detail: req.idv_result ? `Result: ${req.idv_result}` : undefined,
    },
    {
      id: "fraud",
      label: "Fraud Check",
      icon: <ScanSearch className="h-4 w-4" />,
      status:
        idx < 3 ? "pending" : idx === 3 ? "in-progress" : req.fraud_result === "clear" ? "complete" : "failed",
      provider: "Featurespace ARIC",
      detail: req.fraud_result ? `Result: ${req.fraud_result}` : undefined,
    },
    {
      id: "orchestrator",
      label: "AI Orchestrator",
      icon: <Brain className="h-4 w-4" />,
      status: idx < 5 ? "pending" : idx === 5 ? "in-progress" : idx > 5 ? "complete" : "pending",
      detail:
        req.identified_systems.length > 0
          ? `${req.identified_systems.length} systems identified`
          : undefined,
    },
    {
      id: "agents",
      label: "System Agents",
      icon: <Users className="h-4 w-4" />,
      status: idx < 6 ? "pending" : idx === 6 ? "in-progress" : idx > 6 ? "complete" : "pending",
    },
    {
      id: "review",
      label: "Human Review",
      icon: <ShieldCheck className="h-4 w-4" />,
      status:
        idx < 7
          ? "pending"
          : idx === 7
          ? "in-progress"
          : idx > 7
          ? "complete"
          : "pending",
    },
    {
      id: "provision",
      label: "Provisioning",
      icon: <CheckCircle2 className="h-4 w-4" />,
      status:
        idx < 9
          ? "pending"
          : idx === 9
          ? "in-progress"
          : idx > 9
          ? "complete"
          : "pending",
    },
  ];
}

function getDefaultStages(): PipelineStage[] {
  return [
    { id: "idv", label: "Identity Verification", icon: <Shield className="h-4 w-4" />, status: "pending" },
    { id: "fraud", label: "Fraud Check", icon: <ScanSearch className="h-4 w-4" />, status: "pending" },
    { id: "orchestrator", label: "AI Orchestrator", icon: <Brain className="h-4 w-4" />, status: "pending" },
    { id: "agents", label: "System Agents", icon: <Users className="h-4 w-4" />, status: "pending" },
    { id: "review", label: "Human Review", icon: <ShieldCheck className="h-4 w-4" />, status: "pending" },
    { id: "provision", label: "Provisioning", icon: <CheckCircle2 className="h-4 w-4" />, status: "pending" },
  ];
}

export default function RequestPipelinePage() {
  const { id } = useParams<{ id: string }>();
  const [request, setRequest] = useState<EntitlementRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);

  const fetchRequest = useCallback(async () => {
    try {
      const res = await fetch(`/api/requests/${id}`);
      if (res.ok) {
        setRequest(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRequest();
  }, [fetchRequest]);

  async function runVerification() {
    setVerifying(true);
    try {
      const res = await fetch(`/api/requests/${id}/verify`, { method: "POST" });
      if (res.ok) {
        await fetchRequest();
      }
    } finally {
      setVerifying(false);
    }
  }

  const stages = mapRequestToStages(request);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-muted-foreground">Loading request...</p>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-destructive">Request not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-8">
      {/* Request Summary */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Entitlement Request</CardTitle>
            <Badge variant="outline" className="text-xs">
              {request.status.replace(/_/g, " ").toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="rounded-md bg-slate-800/50 p-3 text-sm italic text-slate-300">
            &ldquo;{request.request_text}&rdquo;
          </p>
        </CardContent>
      </Card>

      {/* Pipeline Stages */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Pipeline Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stages.map((stage) => (
              <div
                key={stage.id}
                className="flex items-center gap-4 rounded-lg border border-border bg-slate-900/30 p-3 transition-all"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-slate-800">
                  {stage.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{stage.label}</span>
                    {stage.provider && (
                      <span className="text-xs text-muted-foreground">
                        via {stage.provider}
                      </span>
                    )}
                  </div>
                  {stage.detail && (
                    <p className="text-xs text-muted-foreground">
                      {stage.detail}
                    </p>
                  )}
                </div>
                <StatusBadge status={stage.status} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      {request.status === "submitted" && (
        <div className="flex justify-center">
          <Button onClick={runVerification} disabled={verifying} size="lg">
            <Play className="h-4 w-4" />
            {verifying ? "Running Verification..." : "Start IDV & Fraud Check"}
          </Button>
        </div>
      )}

      {request.status === "fraud_cleared" && (
        <div className="flex justify-center">
          <Button
            onClick={() => {
              // Will be wired to orchestrator in F-004
              alert("Orchestration will be implemented in F-004");
            }}
            size="lg"
          >
            <Brain className="h-4 w-4" />
            Start Orchestration
          </Button>
        </div>
      )}
    </div>
  );
}
