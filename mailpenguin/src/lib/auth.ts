import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export const getServerSession = async () => {
  const supabase = createSupabaseServerClient();
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    console.error("Failed to fetch Supabase session", error);
    return null;
  }

  return session;
};

export const requireSession = async () => {
  const session = await getServerSession();

  if (!session) {
    redirect("/auth");
  }

  return session;
};

export const getServerUser = async () => {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error("Failed to fetch Supabase user", error);
    return null;
  }

  return user;
};

export const requireUser = async () => {
  const user = await getServerUser();

  if (!user) {
    redirect("/auth");
  }

  return user;
};
