import type { MetadataRoute } from "next";
import { activeBrand } from "@/config/appBrand";
import { ACTIVE_THEME } from "@/config/themes";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: activeBrand.productName,
    short_name: activeBrand.shortName,
    description: activeBrand.pageDescription,
    start_url: "/",
    display: "standalone",
    background_color: ACTIVE_THEME === "erditAnalytics" ? "#F3F0EE" : "#ffffff",
    theme_color: ACTIVE_THEME === "erditAnalytics" ? "#F3F0EE" : "#ffffff",
  };
}
