import { Analytics } from "@vercel/analytics/next";
import {
  PrefetchCrossZoneLinks,
  PrefetchCrossZoneLinksProvider,
} from "@vercel/microfrontends/next/client";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import {
  Anton,
  Geist,
  Geist_Mono,
  Inter,
  Patrick_Hand,
} from "next/font/google";
import { draftMode } from "next/headers";
import Link from "next/link";
import { type FC, type ReactNode, Suspense } from "react";
import { SiteFooter } from "@/components/footer";
import {
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavLinks,
} from "@/components/header";
import { DEFAULT_SOCIAL_IMAGE, SITE_NAME, SITE_ORIGIN } from "@/lib/seo";
import { DraftModeRefresh } from "./_components/draft-mode-refresh/draft-mode-refresh";
import { HeaderHeight } from "./_components/header-height/header-height";
import { getCurrentYear } from "./_helpers/get-current-year";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    images: ["/twitter-image"],
  },
};

type RootLayoutProps = LayoutProps<"/"> & {
  jsonLd: ReactNode;
};

const Layout: FC<RootLayoutProps> = async ({ children, jsonLd }) => {
  const [draftState, currentYear] = await Promise.all([
    draftMode(),
    getCurrentYear(),
  ]);
  const { isEnabled } = draftState;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} ${geistSans.variable} ${geistMono.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <head>{jsonLd}</head>
      <body className="flex min-h-screen flex-col">
        <PrefetchCrossZoneLinksProvider>
          <Header data-site-header="">
            <HeaderLogo asChild>
              <Link href="/">JIMDRURY.</Link>
            </HeaderLogo>
            <HeaderNav>
              <Suspense>
                <HeaderNavLinks />
              </Suspense>
            </HeaderNav>
          </Header>
          <HeaderHeight />
          <main className="flex-1">{children}</main>
          <SiteFooter currentYear={currentYear} />
          <DraftModeRefresh isEnabled={isEnabled} />
          <Analytics />
          <SpeedInsights />
        </PrefetchCrossZoneLinksProvider>
        <PrefetchCrossZoneLinks />
      </body>
    </html>
  );
};

export default Layout;
