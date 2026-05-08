import { prisma } from "./prisma";

export type SiteContentMap = Record<string, string>;

export async function getAllContent(): Promise<SiteContentMap> {
  const rows = await prisma.siteContent.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function pick(content: SiteContentMap, key: string, fallback = "") {
  return content[key] ?? fallback;
}
