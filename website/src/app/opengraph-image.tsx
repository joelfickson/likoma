import {
  HomeReaderStage,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
} from "@/lib/og-image";
import { SITE_TITLE } from "@/lib/site";

export const alt = SITE_TITLE;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderEditorialOgImage({
    headlineLines: ["The PDF reader that", "reads with you"],
    showDot: true,
    subtitle:
      "Fast, native Rust reader for macOS and Windows. Your own AI agents read, cite, and highlight beside you.",
    footerUrl: "likoma.app",
    footerNote: "macOS and Windows, MIT",
    stage: <HomeReaderStage />,
  });
}
