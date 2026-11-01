import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin-panel";
import { authConfigured, isAdmin } from "@/lib/admin/auth";
import { storageReady, readPortfolio } from "@/lib/admin/content-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Portfolio Admin", robots: { index: false, follow: false } };
export default async function AdminPage() {
  const ready = authConfigured() && storageReady();
  const authenticated = ready && await isAdmin();
  let snapshot = null;
  let loadError = false;
  if (authenticated) {
    try { snapshot = await readPortfolio(); } catch { loadError = true; }
  }
  return <AdminPanel ready={ready} authenticated={authenticated} initialSnapshot={snapshot} loadError={loadError} />;
}
