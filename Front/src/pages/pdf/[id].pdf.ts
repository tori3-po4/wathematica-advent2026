import type { APIRoute, GetStaticPaths } from "astro";
import { readFile } from "node:fs/promises";
import { loadArticles } from "../../../scripts/content.ts";
import config from "../../../site.config.json";

export const getStaticPaths = (async () => {
  const { pdfFiles } = await loadArticles(process.cwd(), config.year);
  return pdfFiles.map(({ id, path }) => ({ params: { id }, props: { path } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ path: string }> = async ({ props }) =>
  new Response(await readFile(props.path), { headers: { "Content-Type": "application/pdf" } });
