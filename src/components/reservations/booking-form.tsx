import { useEffect, useState } from "react";
import { CarFront, Clock3, MapPinned, Phone, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/components/auth/session-provider";
import { supabase } from "@/integrations/supabase/client";

interface BookingFormProps {
  onCreated: () => Promise<void> | void;
}

const defaultDestination = "Zaya Nights";

export function BookingForm({ onCreated }: BookingFormProps) {

  const { user, profile } = useSession();
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination] = useState(defaultDestination);
  const [guestsCount, setGuestsCount] = useState("2");
  const [pickupAt, setPickupAt] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!guestName && profile?.display_name) {
      setGuestName(profile.display_name);
    }
  }, [guestName, profile?.display_name]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      toast.error("Πρέπει να συνδεθείς για να κάνεις κράτηση.");
      return;
    }

    if (!guestName || !phone || !pickupLocation || !pickupAt) {
      toast.error("Συμπλήρωσε όλα τα υποχρεωτικά πεδία.");
      return;
    }

    const pickupDate = new Date(pickupAt);

    if (Number.isNaN(pickupDate.getTime()) || pickupDate.getTime() <= Date.now()) {
      toast.error("Διάλεξε έγκυρη ώρα παραλαβής στο μέλλον.");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("reservations").insert({
      user_id: user.id,
      guest_name: guestName.trim(),
      phone: phone.trim(),
      pickup_location: pickupLocation.trim(),
      destination,
      guests_count: Number(guestsCount),
      pickup_at: pickupDate.toISOString(),
      notes: notes.trim() || null,
    });

    setSubmitting(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Η κράτησή σου καταχωρήθηκε επιτυχώς.");
    setPhone("");
    setPickupLocation("");
    setGuestsCount("2");
    setPickupAt("");
    setNotes("");
    await onCreated();
  };

  return (
    <Card className="rounded-[2rem] border-white/10 bg-card/90 shadow-2xl shadow-fuchsia-950/10 backdrop-blur-xl">
      <CardHeader className="space-y-4 pb-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-100">
          <CarFront className="h-4 w-4" />
          Κράτηση Van
        </div>
        <CardTitle className="text-2xl text-white">Κλείσε παραλαβή για τη βραδιά σου</CardTitle>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          Συμπλήρωσε την τοποθεσία και την ώρα σου και η ομάδα του Zaya Nights θα δει άμεσα το αίτημα παραλαβής.
        </p>
      </CardHeader>

      <CardContent>
        <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="guestName" className="text-zinc-200">
              Όνομα κράτησης
            </Label>
            <div className="relative">
              <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-200/80" />
              <Input
                id="guestName"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder="Π.χ. Νίκος Παπαδόπουλος"
                className="h-12 rounded-2xl border-white/10 bg-white/5 pl-11 text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-zinc-200">
              Τηλέφωνο
            </Label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-200/80" />
              <Input
                id="phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="69XXXXXXXX"
                className="h-12 rounded-2xl border-white/10 bg-white/5 pl-11 text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="pickupLocation" className="text-zinc-200">
              Σημείο παραλαβής
            </Label>
            <div className="relative">
              <MapPinned className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-fuchsia-200/80" />
              <Textarea
                id="pickupLocation"
                value={pickupLocation}
                onChange={(event) => setPickupLocation(event.target.value)}
                placeholder="Π.χ. Παραλιακή 214, Βούλα"
                className="min-h-[96px] rounded-2xl border-white/10 bg-white/5 pl-11 pt-3 text-white placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pickupAt" className="text-zinc-200">
              Ώρα παραλαβής
            </Label>
            <div className="relative">
              <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-200/80" />
              <Input
                id="pickupAt"
                type="datetime-local"
                value={pickupAt}
                onChange={(event) => setPickupAt(event.target.value)}
                className="h-12 rounded-2xl border-white/10 bg-white/5 pl-11 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guestsCount" className="text-zinc-200">
              Άτομα
            </Label>
            <Input
              id="guestsCount"
              type="number"
              min={1}
              max={12}
              value={guestsCount}
              onChange={(event) => setGuestsCount(event.target.value)}
              className="h-12 rounded-2xl border-white/10 bg-white/5 text-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination" className="text-zinc-200">
              Προορισμός
            </Label>
            <Input
              id="destination"
              value={destination}
              disabled
              className="h-12 rounded-2xl border-white/10 bg-white/5 text-zinc-300 opacity-100"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="notes" className="text-zinc-200">
              Σημειώσεις
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Οδηγίες εισόδου, όνομα παρέας, ειδικό request..."
              className="min-h-[110px] rounded-2xl border-white/10 bg-white/5 text-white placeholder:text-zinc-500"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-100">Γρήγορη επιβεβαίωση</p>
              <p className="text-sm text-muted-foreground">Οι admins βλέπουν σε πραγματικό χρόνο όλα τα αιτήματα και διαχειρίζονται τις διαδρομές.</p>
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="h-12 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {submitting ? "Καταχώρηση..." : "Υποβολή κράτησης"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
