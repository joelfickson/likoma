import { describe, expect, it } from "vitest";
import { pageMetadata, rootMetadata } from "./metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./site";

describe("rootMetadata", () => {
  it("sets metadataBase, canonical, openGraph, and large summary twitter fields", () => {
    const meta = rootMetadata();
    expect(meta.metadataBase?.toString()).toBe(`${SITE_URL}/`);
    expect(meta.title).toEqual({
      default: SITE_TITLE,
      template: `%s | ${SITE_NAME}`,
    });
    expect(meta.description).toBe(SITE_DESCRIPTION);
    expect(meta.alternates?.canonical).toBe("/");
    expect(meta.openGraph).toEqual({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: "/",
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    });
    expect(meta.twitter).toEqual({
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
    });
  });
});

describe("pageMetadata", () => {
  it("preserves openGraph siteName and formats social titles per route", () => {
    const meta = pageMetadata({
      title: "Agent",
      description: "Connect your local agent over ACP and MCP.",
      path: "/agent",
    });
    expect(meta.title).toBe("Agent");
    expect(meta.description).toBe("Connect your local agent over ACP and MCP.");
    expect(meta.alternates?.canonical).toBe("/agent");
    expect(meta.openGraph).toEqual({
      title: "Agent | Likoma",
      description: "Connect your local agent over ACP and MCP.",
      url: "/agent",
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    });
    expect(meta.twitter).toEqual({
      card: "summary_large_image",
      title: "Agent | Likoma",
      description: "Connect your local agent over ACP and MCP.",
    });
  });
});
