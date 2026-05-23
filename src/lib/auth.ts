import { AuthApiError } from "@supabase/supabase-js";

export type UserRole = "customer" | "admin";

export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "on_the_way"
  | "completed"
  | "cancelled";

export interface Profile {
  id: string;
  email: string | null;
  display_name: string | null;
  role: UserRole;
  updated_at: string;
}

export interface Reservation {
  id: string;
  user_id: string;
  guest_name: string;
  phone: string;
  pickup_location: string;
  destination: string;
  guests_count: number;
  pickup_at: string;
  notes: string | null;
  status: ReservationStatus;
  created_at: string;
  updated_at: string;
}

export const reservationStatusLabels: Record<ReservationStatus, string> = {
  pending: "Σε αναμονή",
  confirmed: "Επιβεβαιωμένη",
  on_the_way: "Καθ’ οδόν",
  completed: "Ολοκληρώθηκε",
  cancelled: "Ακυρώθηκε",
};

export const reservationStatusClasses: Record<ReservationStatus, string> = {
  pending: "bg-amber-500/15 text-amber-200 border-amber-400/30",
  confirmed: "bg-emerald-500/15 text-emerald-200 border-emerald-400/30",
  on_the_way: "bg-sky-500/15 text-sky-200 border-sky-400/30",
  completed: "bg-violet-500/15 text-violet-200 border-violet-400/30",
  cancelled: "bg-rose-500/15 text-rose-200 border-rose-400/30",
};

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("el-GR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function getAuthErrorMessage(error: unknown) {
  if (error instanceof AuthApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Προέκυψε πρόβλημα με την αυθεντικοποίηση. Δοκίμασε ξανά.";
}
