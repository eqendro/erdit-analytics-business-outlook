export type AppThemeId = "erditAnalytics" | "privateBrand";

export const ACTIVE_THEME: AppThemeId = process.env.PRIVATE_BRAND_AVAILABLE === "true"
  ? "privateBrand"
  : "erditAnalytics";
