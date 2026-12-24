import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StreamBandBlok } from "./StreamBandBlok";

describe("StreamBandBlok", () => {
  it("renders the stream CTA with a safe external link", () => {
    render(
      <StreamBandBlok
        blok={{
          _uid: "stream-1",
          component: "stream_band",
          eyebrow: "LIVE DEVELOPER STREAMS",
          title: "Watch the latest build sessions",
          cta_label: "Open stream kit →",
          cta_url: "https://x.com/jim_drury",
        }}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Watch the latest build sessions" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Open stream kit →" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
  });

  it("falls back to the default stream URL when the CTA href is unsafe", () => {
    render(
      <StreamBandBlok
        blok={{
          _uid: "stream-1",
          component: "stream_band",
          title: "Watch the latest build sessions",
          cta_url: "javascript:alert(1)",
        }}
      />,
    );

    expect(
      screen.getByRole("link", { name: "View stream kit →" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
  });

  it("labels the Twitter profile CTA as Twitter", () => {
    render(
      <StreamBandBlok
        blok={{
          _uid: "stream-1",
          component: "stream_band",
          title: "Watch the latest build sessions",
          cta_label: "Follow on X →",
          cta_url: "https://x.com/jim_drury",
        }}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Follow on Twitter →" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
  });

  it("returns null when the title is missing", () => {
    const { container } = render(
      <StreamBandBlok
        blok={{
          _uid: "stream-1",
          component: "stream_band",
        }}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
