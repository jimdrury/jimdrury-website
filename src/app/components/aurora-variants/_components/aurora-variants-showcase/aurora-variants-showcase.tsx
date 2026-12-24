import type { FC, ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Typography } from "@/components/typography";
import {
  CONTACT_PAGE_TITLE,
  PROJECTS_PAGE_DESCRIPTION,
  PROJECTS_PAGE_TITLE,
} from "@/lib/site";
import type { PreviewFrameId } from "../../_helpers/preview-selection";
import { BodyCopy } from "../body-copy/body-copy";
import { HeaderMock } from "../header-mock/header-mock";
import { VariantPreview } from "../variant-preview/variant-preview";

const VariantFrame: FC<{
  id: string;
  kicker: string;
  title: string;
  summary: string;
  children: ReactNode;
}> = ({ id, kicker, title, summary, children }) => {
  return (
    <section id={id} className="flex flex-col gap-4">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 md:px-10">
        <p className="font-[family-name:var(--font-jetbrains)] text-[12px] font-semibold tracking-[1.4px] text-[#ffbd78]">
          {kicker}
        </p>
        <h2 className="font-[family-name:var(--font-bricolage)] text-[28px] font-extrabold tracking-tight text-[#fffaf3]">
          {title}
        </h2>
        <p className="max-w-3xl text-[16px] leading-relaxed text-[#cdeff5]">
          {summary}
        </p>
      </div>
      <div className="overflow-hidden border-y border-[#16616e]">
        {children}
      </div>
    </section>
  );
};

export const AuroraVariantsShowcase: FC = () => {
  const frames: ReadonlyArray<{ id: PreviewFrameId; content: ReactNode }> = [
    {
      id: "baseline",
      content: (
        <VariantFrame
          id="variant-baseline"
          kicker="BASELINE"
          title="Current dark navy + orange aurora"
          summary="The live /contact and /projects PageHeader: #000f1b base with the signature navy and warm orange shader."
        >
          <div data-preview-banner="">
            <PageHeader
              eyebrow="CONTACT"
              title={CONTACT_PAGE_TITLE}
              subtitle="Existing live header, shown here for side-by-side comparison."
            />
          </div>
          <BodyCopy contactSocials />
        </VariantFrame>
      ),
    },
    {
      id: "a",
      content: (
        <VariantFrame
          id="variant-a"
          kicker="VARIANT A"
          title="Tonal orange inverse"
          summary="#fe6700 base with warm-only swirls from #eb5a00 to #ff8d43. Dark indigo does not cross the text column. Ink is #000f1b and #000000."
        >
          <HeaderMock
            eyebrow="CONTACT"
            title={CONTACT_PAGE_TITLE}
            subtitle="Warm tonal swirls stay in the orange family behind the headline."
            variant="tonalOrange"
            tone="inverse"
          />
          <BodyCopy contactSocials />
        </VariantFrame>
      ),
    },
    {
      id: "b",
      content: (
        <VariantFrame
          id="variant-b"
          kicker="VARIANT B"
          title="Orange + indigo inverse with left scrim"
          summary="Bright #fe6700 base with dramatic indigo swirls kept off the text column by a smooth left #fe6700 scrim. Ink sits on the scrim."
        >
          <HeaderMock
            eyebrow="PROJECTS"
            title={PROJECTS_PAGE_TITLE}
            subtitle={PROJECTS_PAGE_DESCRIPTION}
            variant="indigoOrange"
            tone="inverse"
            scrim
          />
          <BodyCopy>
            <Typography size="lg">{PROJECTS_PAGE_DESCRIPTION}</Typography>
          </BodyCopy>
        </VariantFrame>
      ),
    },
    {
      id: "c-home",
      content: (
        <VariantFrame
          id="variant-c"
          kicker="VARIANT C"
          title="Per-section dark aurora variants"
          summary="Keep the #000f1b base and the live headline, eyebrow, and lead colours. Change shader seed and secondary swirl hue by section."
        >
          <HeaderMock
            eyebrow="HOME / ABOUT"
            title="Signature navy + warm orange"
            subtitle="Same family as the live home hero, with a slightly shifted seed."
            variant="hero"
            seed={0.18}
          />
          <BodyCopy>
            <Typography size="lg">
              Home and About keep the familiar navy field and warm orange ribbon
              so the brand aurora stays recognisable.
            </Typography>
          </BodyCopy>
        </VariantFrame>
      ),
    },
    {
      id: "c-projects",
      content: (
        <VariantFrame
          id="variant-c-projects"
          kicker="VARIANT C"
          title="Projects teal and amber"
          summary="Projects shift the secondary swirl toward deep teal and cyan, with a muted amber accent."
        >
          <HeaderMock
            eyebrow="PROJECTS"
            title={PROJECTS_PAGE_TITLE}
            subtitle={PROJECTS_PAGE_DESCRIPTION}
            variant="tealAmber"
            seed={0.44}
          />
          <BodyCopy>
            <Typography size="lg">
              Projects shift the secondary swirl toward deep teal and cyan, with
              a muted amber accent.
            </Typography>
          </BodyCopy>
        </VariantFrame>
      ),
    },
    {
      id: "c-contact",
      content: (
        <VariantFrame
          id="variant-c-contact"
          kicker="VARIANT C"
          title="Contact indigo and copper"
          summary="Deep indigo and slate, with a muted copper ribbon."
        >
          <HeaderMock
            eyebrow="CONTACT"
            title={CONTACT_PAGE_TITLE}
            subtitle="Deep indigo and slate, with a muted copper ribbon."
            variant="indigoCopper"
            seed={0.91}
          />
          <BodyCopy contactSocials />
        </VariantFrame>
      ),
    },
    {
      id: "d",
      content: (
        <VariantFrame
          id="variant-d"
          kicker="VARIANT D"
          title="Clean flat utility header"
          summary="#001d29 / #002934 surface, crisp #fe6700 accent rule, and a quiet grid with grain. No WebGL aurora."
        >
          <HeaderMock
            eyebrow="UTILITY"
            title="A quieter page header"
            subtitle="Use this when the page should feel like a tool surface rather than a hero."
            flat
          />
          <BodyCopy>
            <Typography size="lg">
              Flat headers keep the orange accent as a rule rather than a moving
              field, so dense utility pages stay calm.
            </Typography>
          </BodyCopy>
        </VariantFrame>
      ),
    },
  ];

  return (
    <VariantPreview
      intro={
        <header className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-5 pt-12 md:px-10">
          <p className="font-[family-name:var(--font-jetbrains)] text-[12px] font-semibold tracking-[1.4px] text-[#ffbd78]">
            PREVIEW ONLY
          </p>
          <h1 className="font-[family-name:var(--font-bricolage)] text-[40px] font-extrabold tracking-tight text-[#fe6700] md:text-[52px]">
            Aurora header variants
          </h1>
          <p className="max-w-3xl text-[18px] leading-relaxed text-[#fffaf3]">
            Live header mocks using the real PageHeader type, colours, and
            aurora shader. Pick a variant to judge that treatment on its own, or
            show all of them together. Each banner sits under the site header
            bar and above the #001d29 body copy. This route is preview-only,
            noindex, and is not in the nav or sitemap.
          </p>
        </header>
      }
      frames={frames}
    />
  );
};
