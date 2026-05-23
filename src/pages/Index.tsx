import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarClock,
  CarFront,
  ChevronRight,
  Instagram,
  LogOut,
  MapPinned,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { toast } from "sonner";
import { ZayaLogoBackdrop } from "@/components/brand/zaya-logo-backdrop";
import { ZayaSiteBackground } from "@/components/brand/zaya-site-background";
import { BookingForm } from "@/components/reservations/booking-form";
import { UserReservations } from "@/components/reservations/user-reservations";

import { useSession } from "@/components/auth/session-provider";
import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import type { Reservation } from "@/lib/auth";

const Index = () => {
  const { profile, user, isAdmin, canClaimAdmin, claimInitialAdmin, signOut } = useSession();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loadingReservations, setLoadingReservations] = useState(true);

  const loadReservations = useCallback(async () => {
    if (!user) {
      setReservations([]);
      setLoadingReservations(false);
      return;
    }

    setLoadingReservations(true);

    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .eq("user_id", user.id)
      .order("pickup_at", { ascending: true });

    setLoadingReservations(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setReservations((data ?? []) as Reservation[]);
  }, [user]);

  useEffect(() => {
    void loadReservations();
  }, [loadReservations]);

  const stats = useMemo(() => {
    const upcoming = reservations.filter(
      (reservation) => new Date(reservation.pickup_at).getTime() > Date.now(),
    );

    return {
      total: reservations.length,
      upcoming: upcoming.length,
      pending: reservations.filter((reservation) => reservation.status === "pending").length,
    };
  }, [reservations]);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Έγινε αποσύνδεση.");
  };

  const handleClaimAdmin = async () => {
    const claimed = await claimInitialAdmin();

    if (claimed) {
      toast.success("Ο λογαριασμός σου έγινε ο αρχικός admin.");
      return;
    }

    toast.error("Δεν ήταν δυνατή η ενεργοποίηση του admin ρόλου.");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <ZayaSiteBackground />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">

        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-card/80 p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <p className="font-serif text-3xl tracking-[0.12em] text-white">Zaya Nights</p>
            <p className="text-[11px] uppercase tracking-[0.5em] text-zinc-400">Premium Night Transfers</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-zinc-100">
              {profile?.display_name ?? user?.email}
            </Badge>
            {isAdmin ? (
              <Button asChild className="h-11 rounded-full bg-emerald-500 px-5 text-white hover:bg-emerald-500/90">
                <Link to="/admin">
                  Admin κρατήσεις
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : null}
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="h-11 rounded-full border-white/10 bg-transparent px-5 text-white hover:bg-white/5 hover:text-white"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Αποσύνδεση
            </Button>
          </div>
        </header>

        <ZayaLogoBackdrop contentClassName="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="max-w-3xl rounded-[2rem] border border-white/10 bg-black/45 p-6 backdrop-blur-xl sm:p-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.35em] text-zinc-100 backdrop-blur">
                <Sparkles className="h-4 w-4 text-fuchsia-200" />
                VIP Van Service
              </div>
              <div className="space-y-3">
                <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Κλείσε τη διαδρομή σου προς το Zaya Nights με λίγα clicks.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-zinc-200/90 sm:text-lg">
                  Η κράτησή σου πηγαίνει κατευθείαν στο admin dashboard, ώστε η ομάδα του club να οργανώσει άμεσα την παραλαβή σου.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <Card className="rounded-[1.75rem] border-white/10 bg-black/45 backdrop-blur-xl">
              <CardContent className="p-5">
                <div className="mb-3 w-fit rounded-full bg-fuchsia-500/15 p-3 text-fuchsia-100">
                  <CarFront className="h-5 w-5" />
                </div>
                <p className="text-sm text-zinc-300">Σύνολο κρατήσεων</p>
                <p className="mt-2 text-3xl font-semibold text-white">{stats.total}</p>
              </CardContent>
            </Card>
            <Card className="rounded-[1.75rem] border-white/10 bg-black/45 backdrop-blur-xl">
              <CardContent className="p-5">
                <div className="mb-3 w-fit rounded-full bg-sky-500/15 p-3 text-sky-100">
                  <CalendarClock className="h-5 w-5" />
                </div>
                <p className="text-sm text-zinc-300">Επερχόμενες</p>
                <p className="mt-2 text-3xl font-semibold text-white">{stats.upcoming}</p>
              </CardContent>
            </Card>
            <Card className="rounded-[1.75rem] border-white/10 bg-black/45 backdrop-blur-xl">
              <CardContent className="p-5">
                <div className="mb-3 w-fit rounded-full bg-amber-500/15 p-3 text-amber-100">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <p className="text-sm text-zinc-300">Σε αναμονή</p>
                <p className="mt-2 text-3xl font-semibold text-white">{stats.pending}</p>
              </CardContent>
            </Card>
          </div>
        </ZayaLogoBackdrop>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            {canClaimAdmin && !isAdmin ? (
              <Card className="rounded-[2rem] border-emerald-400/20 bg-emerald-500/10">
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-emerald-100">Initial admin setup</p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-100">
                      Δεν υπάρχει ακόμη admin λογαριασμός. Αν αυτό είναι το πρώτο setup του app, πάτησε εδώ για να κάνεις τον τωρινό λογαριασμό admin.
                    </p>
                  </div>
                  <Button onClick={handleClaimAdmin} className="h-11 rounded-full bg-emerald-500 px-5 text-white hover:bg-emerald-500/90">
                    Γίνε αρχικός admin
                  </Button>
                </CardContent>
              </Card>
            ) : null}
            <BookingForm onCreated={loadReservations} />
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
                <CardContent className="p-5">
                  <div className="mb-3 w-fit rounded-full bg-white/5 p-3 text-fuchsia-100">
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <p className="text-base font-medium text-white">Ακριβές pickup</p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    Βάλε σημείο παραλαβής και ειδικές οδηγίες για πιο γρήγορη εξυπηρέτηση.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
                <CardContent className="p-5">
                  <div className="mb-3 w-fit rounded-full bg-white/5 p-3 text-sky-100">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <p className="text-base font-medium text-white">Instagram</p>
                  <a
                    href="https://www.instagram.com/zaya.night"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-sm leading-7 text-sky-300 transition hover:text-sky-200"
                  >
                    @zaya.night
                  </a>
                </CardContent>
              </Card>
              <Card className="rounded-[1.75rem] border-white/10 bg-card/90">
                <CardContent className="p-5">
                  <div className="mb-3 w-fit rounded-full bg-white/5 p-3 text-amber-100">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <p className="text-base font-medium text-white">Επικοινωνία</p>
                  <a
                    href="tel:6974249537"
                    className="mt-2 block text-sm leading-7 text-amber-200 transition hover:text-amber-100"
                  >
                    6974249537
                  </a>
                </CardContent>
              </Card>
            </div>

          </div>

          <UserReservations reservations={reservations} loading={loadingReservations} />
        </section>
      </div>
    </div>
  );
};

export default Index;
