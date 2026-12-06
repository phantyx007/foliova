import PortfolioPreview from "@/components/PortfolioPreview";
import { demoPortfolio } from "@/data/demo";

export default function Home() {
  return <PortfolioPreview initial={demoPortfolio} />;
}