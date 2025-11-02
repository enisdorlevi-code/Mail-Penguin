import { prisma } from "@/lib/prisma";

export const getDashboardBootstrap = async (userId: string) => {
  const [profile, brand, connection, products] = await Promise.all([
    prisma.profile.findUnique({
      where: { userId },
    }),
    prisma.shopifyUserData.findUnique({
      where: { userId },
    }),
    prisma.shopifyConnection.findUnique({
      where: { userId },
    }),
    prisma.shopifyProduct.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      take: 60,
    }),
  ]);

  const sanitizedProfile = profile
    ? {
        id: profile.id,
        userId: profile.userId,
        email: profile.email,
        displayName: profile.displayName,
        avatarUrl: profile.avatarUrl,
        shopDomain: profile.shopDomain,
        onboardedAt: profile.onboardedAt ? profile.onboardedAt.toISOString() : null,
        createdAt: profile.createdAt.toISOString(),
        updatedAt: profile.updatedAt.toISOString(),
      }
    : null;

  const sanitizedBrand = brand
    ? {
        id: brand.id,
        userId: brand.userId,
        brandName: brand.brandName,
        shopUrl: brand.shopUrl,
        logoUrl: brand.logoUrl,
        primaryColor: brand.primaryColor,
        backgroundColor: brand.backgroundColor,
        tones: brand.tones,
        additionalPrefs: brand.additionalPrefs,
        createdAt: brand.createdAt.toISOString(),
        updatedAt: brand.updatedAt.toISOString(),
        archivedAt: brand.archivedAt ? brand.archivedAt.toISOString() : null,
      }
    : null;

  const sanitizedConnection = connection
    ? {
        id: connection.id,
        userId: connection.userId,
        shopDomain: connection.shopDomain,
        scopes: connection.scopes,
        expiresAt: connection.expiresAt ? connection.expiresAt.toISOString() : null,
        createdAt: connection.createdAt.toISOString(),
        updatedAt: connection.updatedAt.toISOString(),
      }
    : null;

  return {
    profile: sanitizedProfile,
    brand: sanitizedBrand,
    connection: sanitizedConnection,
    products: products.map((product) => ({
      id: product.id.toString(),
      title: product.title,
      description: product.description,
      price: product.price ? product.price.toString() : null,
      currency: product.currency,
      status: product.status,
      imageUrl: product.imageUrl,
      inventoryCount: product.inventoryCount ?? null,
      productHandle: product.productHandle,
      tags: product.tags,
      updatedAt: product.updatedAt.toISOString(),
      createdAt: product.createdAt.toISOString(),
    })),
  } as const;
};
