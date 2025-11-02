import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { requireUser } from "@/lib/auth";
import { getDashboardBootstrap } from "@/lib/dashboard";
import { ensureProfileForUser } from "@/lib/profile";

export default async function CreateRoute() {
  const user = await requireUser();
  await ensureProfileForUser(user);

  const bootstrap = await getDashboardBootstrap(user.id);

  return (
    <DashboardPage
      initialData={{
        user: {
          id: user.id,
          email: user.email ?? "",
          avatarUrl: typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null,
          fullName: typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null,
        },
        profile: bootstrap.profile,
        brand: bootstrap.brand,
        connection: bootstrap.connection,
        products: bootstrap.products,
      }}
    />
  );
}
