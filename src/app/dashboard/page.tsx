"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { FileText, Building2, Clock } from "lucide-react";
import type { EntitlementRequest } from "@/lib/types";

export default function DashboardPage() {
  const [requests, setRequests] = useState<EntitlementRequest[]>([]);

  useEffect(() => {
    fetch("/api/requests")
      .then((r) => r.json())
      .then(setRequests)
      .catch(() => {});
  }, []);

  const active = requests.filter((r) => !["provisioned", "rejected", "failed"].includes(r.status));
  const completed = requests.filter((r) => ["provisioned", "rejected"].includes(r.status));

  return (
    <div className="flex flex-1 flex-col gap-6 p-8">
      <div>
        <h1 className="text-2xl font-semibold">Orchestration Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor and manage entitlement change requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <FileText className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold">{requests.length}</p>
              <p className="text-xs text-muted-foreground">Total Requests</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Clock className="h-8 w-8 text-yellow-400" />
            <div>
              <p className="text-2xl font-bold">{active.length}</p>
              <p className="text-xs text-muted-foreground">Active / Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Building2 className="h-8 w-8 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold">{completed.length}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Request List */}
      {requests.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-3">No requests yet</p>
            <Link href="/request" className="text-primary hover:underline text-sm">
              Submit a new request →
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">All Requests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {requests.map((req) => (
              <Link key={req.id} href={`/request/${req.id}`}>
                <div className="flex items-center justify-between rounded-lg border border-border bg-slate-900/30 p-3 hover:bg-slate-800/50 transition-colors cursor-pointer">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate text-slate-300">&ldquo;{req.request_text}&rdquo;</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {new Date(req.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    {(req.identified_systems?.length ?? 0) > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {req.identified_systems.length} system(s)
                      </Badge>
                    )}
                    <StatusBadge
                      status={
                        req.status === "provisioned" ? "complete"
                          : req.status === "rejected" ? "failed"
                          : ["submitted"].includes(req.status) ? "pending"
                          : "in-progress"
                      }
                      label={req.status.replace(/_/g, " ")}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
