import { Analytics } from "@vercel/analytics/next";
import {
  PrefetchCrossZoneLinks,
  PrefetchCrossZoneLinksProvider,
} from "@vercel/microfrontends/next/client";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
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
import { RSS_PATH } from "@/lib/rss";
import { DEFAULT_SOCIAL_IMAGE, SITE_NAME, SITE_ORIGIN } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-settings";
import { DraftModeRefresh } from "./_components/draft-mode-refresh/draft-mode-refresh";
import { HeaderHeight } from "./_components/header-height/header-height";
import { SkipLink } from "./_components/skip-link/skip-link";
import { getCurrentYear } from "./_helpers/get-current-year";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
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
  alternates: {
    types: {
      "application/rss+xml": RSS_PATH,
    },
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
  const settings = await getSiteSettings(isEnabled ? "draft" : "published");
  const headerLinks = settings.headerLinks.map(({ href, label }) => ({
    href,
    label,
  }));
  const footerLinks = settings.footerLinks.map(({ href, label }) => ({
    href,
    label,
  }));
  const footerSocials = settings.socialLinks.filter((link) => link.inFooter);

  return (
    <html
      lang="en-GB"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Jim Drury RSS"
          href={RSS_PATH}
        />
        {jsonLd}
      </head>
      <body className="flex min-h-screen flex-col bg-[var(--bg-void)] text-[var(--text-primary)]">
        <SkipLink />
        <PrefetchCrossZoneLinksProvider>
          <Header data-site-header="">
            <HeaderLogo asChild>
              <Link href="/">
                JIMDRURY
                <span className="text-[var(--text-headline)]">.</span>
              </Link>
            </HeaderLogo>
            <HeaderNav>
              <Suspense>
                <HeaderNavLinks links={headerLinks} />
              </Suspense>
            </HeaderNav>
          </Header>
          <HeaderHeight />
          <div className="flex-1">{children}</div>
          <SiteFooter
            currentYear={currentYear}
            footerLinks={footerLinks}
            socialLinks={footerSocials}
          />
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
