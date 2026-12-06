import MinimalTemplate from "@/components/templates/MinimalTemplate";
import AnimatedTemplate from "@/components/templates/AnimatedTemplate";
import { demoPortfolio } from "@/data/demo";

export default function Home() {
  const data = demoPortfolio;

  return data.theme.template === "animated" ? (
    <AnimatedTemplate data={data} />
  ) : (
    <MinimalTemplate data={data} />
  );
}