import { cache } from "react";
import { PortfolioView } from "@/components/portfolio-view";
import { readPortfolio } from "@/lib/admin/content-store";

const loadPortfolio = cache(readPortfolio);

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { content } = await loadPortfolio();
  return { title: `${content.profile.name} | ${content.profile.role}`, description: content.profile.bio };
}

export default async function Home() {
  const snapshot = await loadPortfolio();
  return <PortfolioView content={snapshot.content} />;
}
