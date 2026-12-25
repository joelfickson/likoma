import { getLatestRelease } from "@/lib/github";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
  SpecListStage,
} from "@/lib/og-image";
import { CHECKSUMS_ASSET, PLATFORM_ASSETS } from "@/lib/site";

export const alt = "Download | Likoma";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage() {
  const latest = await getLatestRelease();
  return renderEditorialOgImage({
    headlineLines: ["Download Likoma", latest.tag],
    subtitle:
      "One native build per platform with the PDFium engine included. Signed and notarized on macOS, free under MIT.",
    footerUrl: "likoma.app/download",
    footerNote: "SHA-256 verified",
    stage: (
      <SpecListStage
        heading={`Release ${latest.tag} builds`}
        rows={[
          {
            label: "macOS Apple silicon",
            value: PLATFORM_ASSETS["macos-arm64"],
          },
          { label: "macOS Intel", value: PLATFORM_ASSETS["macos-x64"] },
          { label: "Windows x64", value: PLATFORM_ASSETS["windows-x64"] },
          { label: "Checksums", value: CHECKSUMS_ASSET, tone: "ok" },
        ]}
      />
    ),
  });
}
