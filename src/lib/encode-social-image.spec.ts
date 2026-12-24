/** @vitest-environment node */

import { describe, expect, it } from "vitest";
import {
  encodeSocialImageJpeg,
  SOCIAL_IMAGE_JPEG_CONTENT_TYPE,
} from "./encode-social-image";

const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

describe("encodeSocialImageJpeg", () => {
  it("re-encodes a PNG response as JPEG", async () => {
    const source = new Response(PNG_1X1, {
      headers: { "content-type": "image/png" },
    });

    const encoded = await encodeSocialImageJpeg(source);
    const bytes = Buffer.from(await encoded.arrayBuffer());

    expect(encoded.headers.get("content-type")).toBe(
      SOCIAL_IMAGE_JPEG_CONTENT_TYPE,
    );
    expect(bytes.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    expect(bytes.byteLength).toBeGreaterThan(0);
  });
});
