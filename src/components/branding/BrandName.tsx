import { activeBrand } from "@/config/appBrand";

export function BrandName() {
  return <span>{activeBrand.brandName}</span>;
}
