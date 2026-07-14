import { activeBrand } from "@/config/appBrand";

export function BrandMark() {
  return <span className="brand-mark" aria-label={activeBrand.brandName}><strong>{activeBrand.shortName}</strong><i aria-hidden="true" /><span>{activeBrand.logoText}</span></span>;
}
