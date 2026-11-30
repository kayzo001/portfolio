import { Portfolio } from "@/components/Portfolio";
import { FallbackPortfolio } from "@/components/ui/FallbackPortfolio";

export default function Home() {
  return (
    <main>
      <Portfolio />
      {/* Plain, server-rendered copy of all content for screen readers and crawlers. */}
      <FallbackPortfolio />
    </main>
  );
}
