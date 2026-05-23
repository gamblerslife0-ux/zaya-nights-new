import { CalendarClock, MapPin, PhoneCall, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  formatDateTime,
  reservationStatusClasses,
  reservationStatusLabels,
  type Reservation,
} from "@/lib/auth";

interface UserReservationsProps {
  reservations: Reservation[];
  loading: boolean;
}

export function UserReservations({ reservations, loading }: UserReservationsProps) {
  return (
    <Card className="rounded-[2rem] border-white/10 bg-card/90 shadow-2xl shadow-violet-950/10 backdrop-blur-xl">
      <CardHeader className="space-y-3">
        <div className="inline-flex w-fit rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-sky-100">
          Οι κρατήσεις μου
        </div>
        <CardTitle className="text-2xl text-white">Η λίστα της βραδιάς σου</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-sm text-muted-foreground">
            Φορτώνουμε τις κρατήσεις σου...
          </div>
        ) : reservations.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-white/5 p-6 text-sm text-muted-foreground">
            Δεν υπάρχει ακόμη κράτηση. Κάνε την πρώτη σου παραπάνω.
          </div>
        ) : (
          <div className="grid gap-4">
            {reservations.map((reservation) => (
              <div
                key={reservation.id}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-white/10 p-2 text-fuchsia-100">
                        <UserRound className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{reservation.guest_name}</p>
                        <p className="text-sm text-muted-foreground">{reservation.destination}</p>
                      </div>
                    </div>

                    <div className="grid gap-3 text-sm text-zinc-200 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <CalendarClock className="h-4 w-4 text-fuchsia-200" />
                        <span>{formatDateTime(reservation.pickup_at)}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <PhoneCall className="h-4 w-4 text-fuchsia-200" />
                        <span>{reservation.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 sm:col-span-2">
                        <MapPin className="h-4 w-4 text-fuchsia-200" />
                        <span>{reservation.pickup_location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 md:items-end">
                    <Badge
                      className={`rounded-full border px-4 py-2 text-xs font-medium ${reservationStatusClasses[reservation.status]}`}
                    >
                      {reservationStatusLabels[reservation.status]}
                    </Badge>
                    <div className="text-right text-sm text-muted-foreground">
                      <p>{reservation.guests_count} άτομα</p>
                      {reservation.notes ? <p className="max-w-xs">{reservation.notes}</p> : null}
                    </div>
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
