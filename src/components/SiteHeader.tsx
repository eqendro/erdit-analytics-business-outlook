import { BrandMark } from "@/components/branding/BrandMark";
import { activeBrand } from "@/config/appBrand";
import { Container } from "./Container";

export function SiteHeader() {
  return <header className="site-header"><Container className="header-inner"><a className="logo" href="#top"><BrandMark /></a><nav className="desktop-nav" aria-label="Primary navigation">{activeBrand.navigation.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}</nav><a className="header-cta" href="#forecast-start">Start forecast</a><details className="mobile-menu"><summary aria-label="Open navigation menu"><span /><span /></summary><nav aria-label="Mobile navigation">{activeBrand.navigation.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}</nav></details></Container></header>;
}
