import { ForecastEntry } from "@/components/ForecastEntry";
import { HowItWorks } from "@/components/HowItWorks";
import { LandingHero } from "@/components/LandingHero";
import { MetricStrip } from "@/components/MetricStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return <><SiteHeader /><main id="top"><LandingHero /><MetricStrip /><HowItWorks /><ForecastEntry /></main><SiteFooter /></>;
}
