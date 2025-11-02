"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type SupabaseContextValue = {
  client: SupabaseClient<Database>;
};

const SupabaseContext = createContext<SupabaseContextValue | null>(null);

export const SupabaseProvider = ({ children }: { children: ReactNode }) => {
  const [client] = useState(() => createSupabaseBrowserClient());

  const value = useMemo(() => ({ client }), [client]);

  return (
    <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>
  );
};

export const useSupabase = () => {
  const context = useContext(SupabaseContext);

  if (!context) {
    throw new Error("useSupabase must be used within a SupabaseProvider");
  }

  return context.client;
};
