import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSession } from "@/components/auth/session-provider";

function GuardShell({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-card/80 p-8 text-center shadow-2xl shadow-fuchsia-950/20 backdrop-blur-xl">
        <div className="mb-4 inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-fuchsia-200">
          Zaya Nights Access
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export function AuthenticatedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useSession();

  if (loading) {
    return <GuardShell label="Γίνεται έλεγχος σύνδεσης..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export function AdminRoute({ children }: { children: ReactNode }) {
  const { user, isAdmin, loading, profileLoading } = useSession();

  if (loading || (user && profileLoading)) {
    return <GuardShell label="Γίνεται έλεγχος ρόλου διαχειριστή..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
