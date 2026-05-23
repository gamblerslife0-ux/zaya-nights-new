import { Navigate } from "react-router-dom";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { Instagram, PhoneCall, Sparkles } from "lucide-react";

import { ZayaLogoBackdrop } from "@/components/brand/zaya-logo-backdrop";
import { ZayaSiteBackground } from "@/components/brand/zaya-site-background";
import { useSession } from "@/components/auth/session-provider";

import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

function Login() {
  const { user, authError } = useSession();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10">
      <ZayaSiteBackground />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-stretch gap-6 lg:grid-cols-[1.2fr_0.8fr]">

        <ZayaLogoBackdrop className="sm:p-10 lg:p-14" contentClassName="flex h-full flex-col justify-between gap-10">
          <div className="max-w-2xl rounded-[2rem] border border-white/10 bg-black/45 p-6 backdrop-blur-xl sm:p-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.35em] text-zinc-200 backdrop-blur">
                <Sparkles className="h-4 w-4 text-fuchsia-200" />
                Night Transfer Experience
              </div>

              <div className="space-y-4">
                <p className="font-serif text-4xl tracking-[0.12em] text-white sm:text-5xl lg:text-6xl">
                  Zaya Nights
                </p>
                <p className="text-xs uppercase tracking-[0.55em] text-zinc-300 sm:text-sm">
                  Premium Night Transfers
                </p>
              </div>

              <div className="max-w-2xl space-y-4">
                <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Κρατήσεις van για premium άφιξη στο club.
                </h1>
                <p className="max-w-xl text-base leading-8 text-zinc-200/90 sm:text-lg">
                  Οι πελάτες κλείνουν online παραλαβή, ενώ οι διαχειριστές βλέπουν σε πραγματικό χρόνο όλα τα αιτήματα και οργανώνουν τις διαδρομές.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
              <p className="mb-2 flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-fuchsia-200">
                <PhoneCall className="h-4 w-4" />
                Επικοινωνία
              </p>
              <a
                href="tel:6974249537"
                className="text-sm leading-7 text-zinc-200 transition hover:text-white"
              >
                6974249537
              </a>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
              <p className="mb-2 flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-emerald-200">
                <Instagram className="h-4 w-4" />
                Instagram
              </p>
              <a
                href="https://www.instagram.com/zaya.night"
                target="_blank"
                rel="noreferrer"
                className="text-sm leading-7 text-zinc-200 transition hover:text-white"
              >
                @zaya.night
              </a>
            </div>
          </div>

        </ZayaLogoBackdrop>

        <Card className="flex items-center rounded-[2.5rem] border-white/10 bg-card/95 shadow-2xl shadow-fuchsia-950/10 backdrop-blur-xl">
          <CardContent className="w-full p-6 sm:p-8">
            <div className="mb-8 space-y-3">
              <div className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-fuchsia-100">
                Login / Sign Up
              </div>
              <h2 className="text-3xl font-semibold text-white">Σύνδεση στο Zaya Nights Service</h2>
              <p className="text-sm leading-7 text-muted-foreground">
                Δημιούργησε λογαριασμό ή συνδέσου για να κάνεις κράτηση παραλαβής με van.
              </p>

              {authError ? (
                <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {authError}
                </div>
              ) : null}
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-black/20 p-4 sm:p-6">
              <Auth
                supabaseClient={supabase}
                providers={[]}
                appearance={{
                  theme: ThemeSupa,
                  variables: {
                    default: {
                      colors: {
                        brand: "hsl(322 72% 60%)",
                        brandAccent: "hsl(322 72% 53%)",
                        inputBackground: "rgba(255,255,255,0.04)",
                        inputText: "#f5f3ff",
                        inputBorder: "rgba(255,255,255,0.08)",
                        inputBorderHover: "rgba(255,255,255,0.16)",
                      },
                      radii: {
                        buttonBorderRadius: "999px",
                        inputBorderRadius: "18px",
                      },
                    },
                  },
                }}
                theme="dark"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Login;
