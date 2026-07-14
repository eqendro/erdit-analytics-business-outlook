import { erditAnalyticsBrand } from "./brands/erditAnalytics";
import { privateBrand } from "@private-brand";
import { ACTIVE_THEME, type AppThemeId } from "./themes";
import type { AppBrandConfig } from "./brandTypes";

export const appBrands: Record<AppThemeId, AppBrandConfig> = {
  erditAnalytics: erditAnalyticsBrand,
  privateBrand,
};

export const activeBrand = appBrands[ACTIVE_THEME];
