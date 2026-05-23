import { Eye, PhoneCall, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  formatDateTime,
  reservationStatusClasses,
  reservationStatusLabels,
  type Reservation,
  type ReservationStatus,
} from "@/lib/auth";

interface AdminReservationsTableProps {
  reservations: Reservation[];
  loading: boolean;
  onStatusChange: (reservationId: string, status: ReservationStatus) => Promise<void>;
}

const statuses: ReservationStatus[] = [
  "pending",
  "confirmed",
  "on_the_way",
  "completed",
  "cancelled",
];

export function AdminReservationsTable({
  reservations,
  loading,
  onStatusChange,
}: AdminReservationsTableProps) {
  return (
    <Card className="rounded-[2rem] border-white/10 bg-card/90 shadow-2xl shadow-fuchsia-950/10 backdrop-blur-xl">
      <CardHeader className="space-y-3">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-emerald-100">
          <ShieldCheck className="h-4 w-4" />
          Admin Console
        </div>
        <CardTitle className="text-2xl text-white">Όλες οι κρατήσεις van</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-sm text-muted-foreground">
            Φορτώνουμε τις κρατήσεις...
          </div>
        ) : reservations.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-white/5 p-6 text-sm text-muted-foreground">
            Δεν υπάρχουν κρατήσεις ακόμη.
          </div>
        ) : (
          <div className="grid gap-4">
            {reservations.map((reservation) => (
              <div
                key={reservation.id}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5"
              >
                <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr_0.7fr] xl:items-center">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-lg font-semibold text-white">{reservation.guest_name}</p>
                      <Badge
                        className={`rounded-full border px-4 py-2 text-xs font-medium ${reservationStatusClasses[reservation.status]}`}
                      >
                        {reservationStatusLabels[reservation.status]}
                      </Badge>
                    </div>
                    <div className="grid gap-2 text-sm text-zinc-200">
                      <p>{formatDateTime(reservation.pickup_at)}</p>
                      <p>{reservation.pickup_location}</p>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <PhoneCall className="h-4 w-4 text-fuchsia-200" />
                        <span>{reservation.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-sm text-zinc-200">
                    <div className="flex items-center gap-2 text-zinc-100">
                      <Eye className="h-4 w-4 text-sky-200" />
                      Λεπτομέρειες
                    </div>
                    <p>Άτομα: {reservation.guests_count}</p>
                    <p>Προορισμός: {reservation.destination}</p>
                    <p>{reservation.notes ? `Σημειώσεις: ${reservation.notes}` : "Χωρίς σημειώσεις"}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-zinc-100">Αλλαγή κατάστασης</p>
                    <Select
                      value={reservation.status}
                      onValueChange={(value) =>
                        onStatusChange(reservation.id, value as ReservationStatus)
                      }
                    >
                      <SelectTrigger className="h-12 rounded-2xl border-white/10 bg-white/5 text-white">
                        <SelectValue placeholder="Διάλεξε κατάσταση" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-white/10 bg-zinc-950 text-white">
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {reservationStatusLabels[status]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
