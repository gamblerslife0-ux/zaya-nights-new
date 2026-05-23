import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarClock, LogOut, ShieldCheck, TimerReset } from "lucide-react";
import { toast } from "sonner";
import { AdminReservationsTable } from "@/components/admin/admin-reservations-table";
import { ZayaSiteBackground } from "@/components/brand/zaya-site-background";
import { useSession } from "@/components/auth/session-provider";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import type { Reservation, ReservationStatus } from "@/lib/auth";

const Admin = () => {
  const { profile, signOut } = useSession();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReservations = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .order("pickup_at", { ascending: true });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setReservations((data ?? []) as Reservation[]);
  }, []);

  useEffect(() => {
    void loadReservations();
  }, [loadReservations]);

  const handleStatusChange = async (
    reservationId: string,
    status: ReservationStatus,
  ) => {
    const { error } = await supabase
      .from("reservations")
      .update({ status })
      .eq("id", reservationId);

    if (error) {
      toast.error(error.message);
      return;
    }

    setReservations((current) =>
      current.map((reservation) =>
        reservation.id === reservationId ? { ...reservation, status } : reservation,
      ),
    );
    toast.success("Η κατάσταση ενημερώθηκε.");
  };

  const stats = useMemo(() => {
    return {
      total: reservations.length,
      pending: reservations.filter((reservation) => reservation.status === "pending").length,
      active: reservations.filter((reservation) =>
        ["confirmed", "on_the_way"].includes(reservation.status),
      ).length,
    };
  }, [reservations]);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Έγινε αποσύνδεση.");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <ZayaSiteBackground />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6">

        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-card/85 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-emerald-100">
              <ShieldCheck className="h-4 w-4" />
              Admin Area
            </div>
            <h1 className="text-3xl font-semibold text-white">Διαχείριση κρατήσεων Zaya Nights</h1>
            <p className="text-sm text-muted-foreground">Συνδεδεμένος ως {profile?.email ?? profile?.display_name}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="outline" className="h-11 rounded-full border-white/10 bg-transparent px-5 text-white hover:bg-white/5 hover:text-white">
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Dashboard πελάτη
              </Link>
            </Button>
            <Button onClick={handleSignOut} className="h-11 rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">
              <LogOut className="mr-2 h-4 w-4" />
              Αποσύνδεση
            </Button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
            <CardContent className="p-5">
              <div className="mb-3 w-fit rounded-full bg-fuchsia-500/10 p-3 text-fuchsia-100">
                <CalendarClock className="h-5 w-5" />
              </div>
              <p className="text-sm text-zinc-300">Σύνολο κρατήσεων</p>
              <p className="mt-2 text-3xl font-semibold text-white">{stats.total}</p>
            </CardContent>
          </Card>
          <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
            <CardContent className="p-5">
              <div className="mb-3 w-fit rounded-full bg-amber-500/10 p-3 text-amber-100">
                <TimerReset className="h-5 w-5" />
              </div>
              <p className="text-sm text-zinc-300">Σε αναμονή</p>
              <p className="mt-2 text-3xl font-semibold text-white">{stats.pending}</p>
            </CardContent>
          </Card>
          <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
            <CardContent className="p-5">
              <div className="mb-3 w-fit rounded-full bg-emerald-500/10 p-3 text-emerald-100">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-sm text-zinc-300">Ενεργές διαδρομές</p>
              <p className="mt-2 text-3xl font-semibold text-white">{stats.active}</p>
            </CardContent>
          </Card>
        </section>

        <AdminReservationsTable
          reservations={reservations}
          loading={loading}
          onStatusChange={handleStatusChange}
        />
      </div>
    </div>
  );
};

export default Admin;
