import type { Metadata } from "next";
import { activeBrand } from "@/config/appBrand";
import { ACTIVE_THEME } from "@/config/themes";
import "./globals.css";
import "@private-theme";

export const metadata: Metadata = {
  title: activeBrand.pageTitle,
  description: activeBrand.pageDescription,
  applicationName: activeBrand.brandName,
  openGraph: { title: activeBrand.pageTitle, description: activeBrand.socialDescription, type: "website" },
  twitter: { card: "summary", title: activeBrand.pageTitle, description: activeBrand.socialDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme={ACTIVE_THEME}><body suppressHydrationWarning>{children}</body></html>;
}
