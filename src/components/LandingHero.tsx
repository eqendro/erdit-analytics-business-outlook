import { PrimaryButton, SecondaryTextLink } from "./Buttons";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { ForecastVisual } from "./ForecastVisual";
import { TrustItem } from "./TrustItem";
import { activeBrand } from "@/config/appBrand";

export function LandingHero() {
  return <section className="hero" aria-labelledby="hero-title"><Container className="hero-grid"><div className="hero-copy"><Eyebrow>{activeBrand.heroEyebrow}</Eyebrow><p className="hero-model-label">{activeBrand.descriptor}</p><h1 id="hero-title">{activeBrand.heroTitle}<em>{activeBrand.heroEmphasis}</em></h1><p className="hero-intro">{activeBrand.heroBody}</p><ul className="trust-list"><TrustItem>Takes around two minutes</TrustItem><TrustItem>No detailed accounts required</TrustItem><TrustItem>Three illustrative scenarios</TrustItem></ul><div className="hero-actions"><PrimaryButton href="#forecast-start">Build my outlook</PrimaryButton><SecondaryTextLink href="#how-it-works">{activeBrand.secondaryAction}</SecondaryTextLink></div></div><ForecastVisual /></Container></section>;
}
