import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
  SpecListStage,
} from "@/lib/og-image";

export const alt = "Privacy | Likoma";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderEditorialOgImage({
    headlineLines: ["Your documents stay", "on your computer"],
    subtitle:
      "No account, no tracking, and no cloud uploads. Only the local agent you choose reads what you share.",
    footerUrl: "likoma.app/privacy",
    footerNote: "Open source, MIT",
    stage: (
      <SpecListStage
        heading="Plain-language promises"
        rows={[
          { label: "Account required", value: "None", tone: "ok" },
          { label: "Telemetry and cookies", value: "None", tone: "ok" },
          { label: "PDF rendering", value: "Local PDFium" },
          { label: "Agent panel sharing", value: "Opt-in per tab" },
        ]}
      />
    ),
  });
}
