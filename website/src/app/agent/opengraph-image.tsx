import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
  SpecListStage,
} from "@/lib/og-image";

export const alt = "Agent | Likoma";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderEditorialOgImage({
    headlineLines: ["Bring the agent", "you already use"],
    showDot: true,
    subtitle:
      "Claude Code, Codex, and Gemini CLI connect locally over ACP and MCP. Every edit waits for your approval.",
    footerUrl: "likoma.app/agent",
    footerNote: "Local ACP + MCP",
    stage: (
      <SpecListStage
        heading="Document tools over MCP"
        rows={[
          { label: "get_outline", value: "Read", tone: "ok" },
          { label: "search", value: "Read", tone: "ok" },
          { label: "get_text", value: "Bounded", tone: "ok" },
          { label: "render_page_image", value: "Vision + OCR", tone: "ok" },
          { label: "highlight", value: "Asks first", tone: "ask" },
          { label: "fill_form_fields", value: "Asks first", tone: "ask" },
        ]}
      />
    ),
  });
}
