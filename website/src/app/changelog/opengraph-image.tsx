import type { ChangeKind } from "@/lib/changes";
import { getLatestRelease } from "@/lib/github";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderEditorialOgImage,
  SpecListStage,
  type SpecRow,
} from "@/lib/og-image";

export const alt = "Changelog | Likoma";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const MAX_LABEL_LENGTH = 36;

function trimAtWord(text: string): string {
  const cleaned = text.replace(/\s*\([^)]*\)/g, "").trim();
  if (cleaned.length <= MAX_LABEL_LENGTH) {
    return cleaned;
  }
  const slice = cleaned.slice(0, MAX_LABEL_LENGTH - 1);
  const boundary = slice.lastIndexOf(" ");
  const prefix = boundary > 16 ? slice.slice(0, boundary) : slice.trimEnd();
  return `${prefix.replace(/[,:;]+$/, "")}...`;
}

function kindLabel(kind: ChangeKind): string {
  if (kind === "new") {
    return "New";
  }
  if (kind === "fixed") {
    return "Fixed";
  }
  return "Internal";
}

export default async function OpenGraphImage() {
  const latest = await getLatestRelease();
  const notable = latest.changes.filter((change) => change.kind !== "internal");
  const source = notable.length > 0 ? notable : latest.changes;
  const recent = source.slice(-4).reverse();
  const rows: SpecRow[] =
    recent.length > 0
      ? recent.map((change) => ({
          label: trimAtWord(change.text),
          value: kindLabel(change.kind),
          tone: change.kind === "new" ? "ok" : "neutral",
        }))
      : [{ label: `Release ${latest.tag}`, value: "Latest", tone: "ok" }];

  return renderEditorialOgImage({
    headlineLines: ["What is new", `in Likoma ${latest.tag}`],
    subtitle:
      "Every release and merged pull request, generated straight from GitHub.",
    footerUrl: "likoma.app/changelog",
    footerNote: "Public release log",
    stage: (
      <SpecListStage heading={`Release ${latest.tag} highlights`} rows={rows} />
    ),
  });
}
