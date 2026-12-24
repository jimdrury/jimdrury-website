import { describe, expect, it } from "vitest";
import { resolveAuroraVariant } from "./aurora-variant";

describe("resolveAuroraVariant", () => {
  it("returns a known aurora variant", () => {
    expect(resolveAuroraVariant("tealAmber")).toBe("tealAmber");
    expect(resolveAuroraVariant(" indigoCopper ")).toBe("indigoCopper");
  });

  it("falls back when the value is missing, empty, or unknown", () => {
    expect(resolveAuroraVariant(undefined)).toBe("hero");
    expect(resolveAuroraVariant("")).toBe("hero");
    expect(resolveAuroraVariant("   ")).toBe("hero");
    expect(resolveAuroraVariant("sunset")).toBe("hero");
    expect(resolveAuroraVariant(1)).toBe("hero");
  });
});
