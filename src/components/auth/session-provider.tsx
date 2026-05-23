import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { getAuthErrorMessage, type Profile } from "@/lib/auth";

interface SessionContextValue {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  canClaimAdmin: boolean;
  loading: boolean;
  profileLoading: boolean;
  authError: string | null;
  refreshProfile: () => Promise<Profile | null>;
  claimInitialAdmin: () => Promise<boolean>;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

function getDisplayName(user: User) {
  const metadataName = user.user_metadata?.full_name;

  if (typeof metadataName === "string" && metadataName.trim()) {
    return metadataName.trim();
  }

  return user.email?.split("@")[0] ?? "Guest";
}

async function ensureProfile(user: User) {
  const profilePayload = {
    id: user.id,
    email: user.email ?? null,
    display_name: getDisplayName(user),
  };

  const { data, error } = await supabase
    .from("profiles")
    .upsert(profilePayload)
    .select("id, email, display_name, role, updated_at")
    .single();

  if (error) {
    throw error;
  }

  return data as Profile;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [canClaimAdmin, setCanClaimAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadProfile = useCallback(async (targetUser: User | null) => {
    if (!targetUser) {
      setProfile(null);
      return null;
    }

    try {
      const profileData = await ensureProfile(targetUser);
      setProfile(profileData);
      setAuthError(null);
      return profileData;
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
      setProfile(null);
      return null;
    }
  }, []);

  const refreshAdminAvailability = useCallback(async () => {
    const { data, error } = await supabase.rpc("admin_exists");

    if (error) {
      setCanClaimAdmin(false);
      return false;
    }

    const available = !data;
    setCanClaimAdmin(available);
    return available;
  }, []);

  const syncProfileState = useCallback(
    async (targetUser: User | null) => {
      if (!targetUser) {
        setProfile(null);
        setCanClaimAdmin(false);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);

      try {
        await Promise.all([loadProfile(targetUser), refreshAdminAvailability()]);
      } catch (error) {
        setAuthError(getAuthErrorMessage(error));
      } finally {
        setProfileLoading(false);
      }
    },
    [loadProfile, refreshAdminAvailability],
  );

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      try {
        const {
          data: { session: currentSession },
        } = await supabase.auth.getSession();

        if (!active) {
          return;
        }

        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        setLoading(false);

        void syncProfileState(currentSession?.user ?? null);
      } catch (error) {
        if (active) {
          setAuthError(getAuthErrorMessage(error));
          setLoading(false);
        }
      }
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, currentSession) => {
      if (!active) {
        return;
      }

      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);

      if (event === "SIGNED_OUT") {
        setProfile(null);
        setCanClaimAdmin(false);
        setProfileLoading(false);
        setAuthError(null);
        return;
      }

      void syncProfileState(currentSession?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [syncProfileState]);

  const refreshProfile = useCallback(async () => {
    return loadProfile(user);
  }, [loadProfile, user]);

  const claimInitialAdmin = useCallback(async () => {
    const { error } = await supabase.rpc("claim_initial_admin");

    if (error) {
      setAuthError(getAuthErrorMessage(error));
      return false;
    }

    setAuthError(null);
    await Promise.all([loadProfile(user), refreshAdminAvailability()]);
    return true;
  }, [loadProfile, refreshAdminAvailability, user]);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthError(getAuthErrorMessage(error));
      return;
    }

    setAuthError(null);
    setProfile(null);
    setCanClaimAdmin(false);
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      user,
      profile,
      isAdmin: profile?.role === "admin",
      canClaimAdmin,
      loading,
      profileLoading,
      authError,
      refreshProfile,
      claimInitialAdmin,
      signOut,
    }),
    [
      authError,
      canClaimAdmin,
      claimInitialAdmin,
      loading,
      profile,
      profileLoading,
      refreshProfile,
      session,
      signOut,
      user,
    ],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSession must be used within SessionProvider");
  }

  return context;
}
