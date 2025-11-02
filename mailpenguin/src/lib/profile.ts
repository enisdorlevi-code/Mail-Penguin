import type { User } from "@supabase/supabase-js";

import { prisma } from "@/lib/prisma";

export const ensureProfileForUser = async (user: User) => {
  if (!user.email) {
    throw new Error("Authenticated Supabase user does not have an email address");
  }

  return prisma.profile.upsert({
    where: {
      userId: user.id,
    },
    update: {
      email: user.email,
      displayName: typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null,
      avatarUrl: typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null,
    },
    create: {
      userId: user.id,
      email: user.email,
      displayName: typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null,
      avatarUrl: typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null,
    },
  });
};
