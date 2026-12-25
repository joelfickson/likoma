import { describe, expect, it } from "vitest";
import {
  HomeReaderStage,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
  SpecListStage,
} from "./og-image";

function readPngDimensions(bytes: Uint8Array): {
  width: number;
  height: number;
} {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return {
    width: view.getUint32(16, false),
    height: view.getUint32(20, false),
  };
}

describe("renderEditorialOgImage", () => {
  it("renders a valid 1200x630 PNG for the home reader stage", async () => {
    const response = await renderEditorialOgImage({
      headlineLines: ["The PDF reader that", "reads with you"],
      showDot: true,
      subtitle:
        "Fast, native Rust reader for macOS and Windows. Your own AI agents read, cite, and highlight beside you.",
      footerUrl: "likoma.app",
      footerNote: "macOS and Windows, MIT",
      stage: <HomeReaderStage />,
    });
    expect(response.headers.get("content-type")).toBe(OG_CONTENT_TYPE);
    const bytes = new Uint8Array(await response.arrayBuffer());
    expect(Array.from(bytes.slice(0, 8))).toEqual([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
    expect(readPngDimensions(bytes)).toEqual(OG_SIZE);
  });

  it("renders a valid 1200x630 PNG for unframed route spec lists", async () => {
    const response = await renderEditorialOgImage({
      headlineLines: ["Bring the agent", "you already use"],
      showDot: true,
      subtitle: "Local ACP and MCP tools with approval before edits.",
      footerUrl: "likoma.app/agent",
      footerNote: "Local ACP + MCP",
      stage: (
        <SpecListStage
          heading="Document tools over MCP"
          rows={[
            { label: "get_outline", value: "Read", tone: "ok" },
            { label: "highlight", value: "Asks first", tone: "ask" },
          ]}
        />
      ),
    });
    const bytes = new Uint8Array(await response.arrayBuffer());
    expect(readPngDimensions(bytes)).toEqual(OG_SIZE);
  });
});
