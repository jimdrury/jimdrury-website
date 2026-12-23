import type { Mermaid, MermaidConfig } from "mermaid";
import { enlargeMermaidSvg } from "./drawing-scale";

const MERMAID_THEME_VARIABLES: NonNullable<MermaidConfig["themeVariables"]> = {
  background: "#001d29",
  fontFamily: "var(--font-instrument), ui-sans-serif, system-ui, sans-serif",
  fontSize: "16px",
  primaryColor: "#003740",
  primaryTextColor: "#fffaf3",
  primaryBorderColor: "#16616e",
  secondaryColor: "#002934",
  tertiaryColor: "#000f1b",
  lineColor: "#91ced9",
  textColor: "#fffaf3",
  mainBkg: "#003740",
  nodeBorder: "#16616e",
  clusterBkg: "#002934",
  clusterBorder: "#16616e",
  titleColor: "#fffaf3",
  edgeLabelBackground: "#001d29",
  actorBkg: "#003740",
  actorBorder: "#16616e",
  actorTextColor: "#fffaf3",
  actorLineColor: "#91ced9",
  signalColor: "#91ced9",
  signalTextColor: "#fffaf3",
  labelBoxBkgColor: "#fe6700",
  labelBoxBorderColor: "#fe6700",
  labelTextColor: "#000000",
  noteBkgColor: "#002934",
  noteTextColor: "#fffaf3",
  noteBorderColor: "#16616e",
};

let mermaidModule: Mermaid | undefined;
let mermaidLoadPromise: Promise<Mermaid> | undefined;

const loadMermaid = (): Promise<Mermaid> => {
  if (mermaidModule) {
    return Promise.resolve(mermaidModule);
  }

  if (!mermaidLoadPromise) {
    mermaidLoadPromise = import("mermaid").then((mod) => {
      const mermaid = mod.default;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        themeVariables: MERMAID_THEME_VARIABLES,
        flowchart: {
          curve: "linear",
        },
      });
      mermaidModule = mermaid;
      return mermaid;
    });
  }

  return mermaidLoadPromise;
};

export const renderMermaidSvg = async (
  source: string,
  id: string,
): Promise<string> => {
  const mermaid = await loadMermaid();
  const { svg } = await mermaid.render(id, source);
  return enlargeMermaidSvg(svg);
};

export const getMermaidErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message.split("\n")[0] ?? "Unable to render diagram";
  }

  return "Unable to render diagram";
};
