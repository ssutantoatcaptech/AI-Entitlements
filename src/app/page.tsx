import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold text-foreground">
        AI Entitlements Engine
      </h1>
      <p className="max-w-lg text-center text-muted-foreground">
        AI-powered orchestration for commercial banking entitlement provisioning.
        Submit requests in natural language and watch agents work in real-time.
      </p>
      <div className="flex gap-3">
        <StatusBadge status="pending" label="Pending" />
        <StatusBadge status="in-progress" label="In Progress" />
        <StatusBadge status="complete" label="Complete" />
        <StatusBadge status="failed" label="Failed" />
      </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-lg">Get Started</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Navigate to{" "}
            <Link href="/request" className="text-primary hover:underline">
              New Request
            </Link>{" "}
            to submit an entitlement change, or visit the{" "}
            <Link href="/dashboard" className="text-primary hover:underline">
              Dashboard
            </Link>{" "}
            to review pending requests.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
