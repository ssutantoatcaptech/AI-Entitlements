"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import type { Company, CompanyUser } from "@/lib/types";

export default function RequestPage() {
  const router = useRouter();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [users, setUsers] = useState<CompanyUser[]>([]);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedRequestor, setSelectedRequestor] = useState("");
  const [selectedTarget, setSelectedTarget] = useState("");
  const [requestText, setRequestText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/companies")
      .then((r) => r.json())
      .then(setCompanies)
      .catch(() => setError("Failed to load companies"));
  }, []);

  useEffect(() => {
    if (!selectedCompany) {
      setUsers([]);
      setSelectedRequestor("");
      setSelectedTarget("");
      return;
    }
    fetch(`/api/companies/${selectedCompany}`)
      .then((r) => r.json())
      .then((ctx) => {
        setUsers(ctx.users || []);
        setSelectedRequestor("");
        setSelectedTarget("");
      })
      .catch(() => setError("Failed to load company users"));
  }, [selectedCompany]);

  const authorizedSigners = users.filter((u) => u.is_authorized_signer);
  const canSubmit =
    selectedCompany &&
    selectedRequestor &&
    selectedTarget &&
    requestText.trim().length > 0 &&
    !submitting;

  async function handleSubmit() {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_id: selectedCompany,
          requestor_id: selectedRequestor,
          target_user_id: selectedTarget,
          request_text: requestText,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }

      const request = await res.json();
      router.push(`/request/${request.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 items-start justify-center p-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-xl">New Entitlement Request</CardTitle>
          <CardDescription>
            Submit an entitlement change request in natural language. The AI
            orchestrator will parse your request, identify the relevant systems,
            and route to the appropriate agents.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Company Selector */}
          <div className="space-y-1.5">
            <label
              htmlFor="company"
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Customer Company
            </label>
            <select
              id="company"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="" className="bg-slate-900">
                Select a company...
              </option>
              {companies.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Requestor */}
          <div className="space-y-1.5">
            <label
              htmlFor="requestor"
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Requestor (Authorized Signer)
            </label>
            <select
              id="requestor"
              value={selectedRequestor}
              onChange={(e) => setSelectedRequestor(e.target.value)}
              disabled={!selectedCompany}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="" className="bg-slate-900">
                {selectedCompany ? "Select authorized signer..." : "Select a company first"}
              </option>
              {authorizedSigners.map((u) => (
                <option key={u.id} value={u.id} className="bg-slate-900">
                  {u.name} — {u.role}
                </option>
              ))}
            </select>
          </div>

          {/* Target User */}
          <div className="space-y-1.5">
            <label
              htmlFor="target"
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Target User (Who is this change for?)
            </label>
            <select
              id="target"
              value={selectedTarget}
              onChange={(e) => setSelectedTarget(e.target.value)}
              disabled={!selectedCompany}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="" className="bg-slate-900">
                {selectedCompany ? "Select target user..." : "Select a company first"}
              </option>
              {users.map((u) => (
                <option key={u.id} value={u.id} className="bg-slate-900">
                  {u.name} — {u.role}
                </option>
              ))}
            </select>
          </div>

          {/* Request Text */}
          <div className="space-y-1.5">
            <label
              htmlFor="request-text"
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Request (Natural Language)
            </label>
            <Textarea
              id="request-text"
              placeholder='e.g., "I just hired Nathan. He needs access to domestic wires and ACH payments. Wire limit should be $15,000."'
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button onClick={handleSubmit} disabled={!canSubmit} className="w-full">
            {submitting ? (
              <>Processing...</>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit Request
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
