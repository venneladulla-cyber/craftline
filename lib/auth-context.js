"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";

const AuthContext = createContext(null);

// maps a Supabase user object into the {firstName, lastName, email, role}
// shape the rest of the app (Header, Login, Account) already expects
function mapUser(supabaseUser) {
  if (!supabaseUser) return null;
  const meta = supabaseUser.user_metadata || {};
  return {
    id: supabaseUser.id,
    firstName: meta.first_name || "",
    lastName: meta.last_name || "",
    phone: meta.phone || "",
    email: supabaseUser.email,
    role: meta.role || "customer",
  };
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setHydrated(true);
      return;
    }

    // restore any existing session on load
    supabase.auth.getSession().then(({ data }) => {
      setCurrentUser(mapUser(data.session?.user));
      setHydrated(true);
    });

    // keep currentUser in sync with sign-in/out happening anywhere (e.g. another tab)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(mapUser(session?.user));
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const signUp = useCallback(async ({ firstName, lastName, phone, email, password, role }) => {
    if (!isSupabaseConfigured) {
      return {
        success: false,
        error: "Supabase isn't configured yet — add your project URL and anon key to .env.local (see README).",
      };
    }

    const trimmedFirst = (firstName || "").trim();
    const trimmedLast = (lastName || "").trim();
    const trimmedPhone = (phone || "").trim();
    if (!trimmedFirst || !trimmedLast) return { success: false, error: "Enter your first and last name." };
    if (!trimmedPhone) return { success: false, error: "Enter your phone number." };
    if (!/^[0-9+\-\s()]{7,15}$/.test(trimmedPhone)) return { success: false, error: "Enter a valid phone number." };
    if (!password || password.length < 6) return { success: false, error: "Password must be at least 6 characters." };

    const { data, error } = await supabase.auth.signUp({
      email: (email || "").trim(),
      password,
      options: {
        data: { first_name: trimmedFirst, last_name: trimmedLast, phone: trimmedPhone, role: role || "customer" },
      },
    });

    if (error) return { success: false, error: error.message };

    // Supabase requires email confirmation by default — data.session is null until then
    if (!data.session) {
      return {
        success: true,
        needsEmailConfirmation: true,
        user: mapUser(data.user),
      };
    }

    const user = mapUser(data.user);
    setCurrentUser(user);
    return { success: true, user };
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    if (!isSupabaseConfigured) {
      return {
        success: false,
        error: "Supabase isn't configured yet — add your project URL and anon key to .env.local (see README).",
      };
    }
    if (!email || !password) return { success: false, error: "Enter your email and password." };

    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return { success: false, error: "Invalid email or password." };

    const user = mapUser(data.user);
    setCurrentUser(user);
    return { success: true, user };
  }, []);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut();
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, hydrated, signUp, signIn, signOut, isSupabaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
