import { BrandMark } from "@/components/branding/BrandMark";
import { activeBrand } from "@/config/appBrand";
import { ACTIVE_THEME } from "@/config/themes";
import { Container } from "./Container";

export function SiteFooter() {
  if (ACTIVE_THEME === "erditAnalytics") return <footer className="site-footer site-footer--editorial"><Container><div className="editorial-footer-intro"><p className="footer-logo"><BrandMark /></p><h2>Forecasting should begin with a clearer conversation.</h2></div><div className="footer-columns"><div><h3>Product</h3><a href="#forecast-start">Build outlook</a><a href="#methodology">Methodology</a><a href="#">Scenarios</a></div><div><h3>Resources</h3><a href="#how-it-works">How it works</a><a href="#">Privacy</a><a href="#">Terms</a></div><div><h3>About</h3><a href="#top">Erdit Analytics</a><a href="#">{activeBrand.contactLabel}</a></div><div><h3>Prototype</h3><span>Internal prototype</span><span>No external data storage</span><span>Local demonstration</span></div></div><div className="footer-bottom"><span>© 2026 {activeBrand.copyrightName}</span><nav aria-label="Legal navigation"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a></nav></div></Container></footer>;
  return <footer className="site-footer"><Container><div className="footer-top"><div><p className="footer-logo"><BrandMark /></p><p>{activeBrand.footerDescriptor}</p></div><nav aria-label="Footer navigation"><a href="#methodology">Methodology</a><a href="#">Privacy</a><a href="#">Terms</a><a href="#">{activeBrand.contactLabel}</a></nav></div><div className="footer-bottom"><span>© 2026 {activeBrand.copyrightName}</span><span>{activeBrand.internalPrototypeLabel}</span></div></Container></footer>;
}
