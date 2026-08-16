import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE, reliabilityLine, verdictLabel } from "../lib/labels";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const GET: APIRoute = async () => {
  const tasks = (await getCollection("tasks")).sort(
    (a, b) => b.data.published.valueOf() - a.data.published.valueOf(),
  );

  const items = tasks
    .map((task) => {
      const link = SITE.url + "/tasks/" + task.data.slug;
      const desc =
        task.data.summary +
        " " +
        verdictLabel(task.data.verdict) +
        ". " +
        reliabilityLine(task.data.runs_success, task.data.runs_total) +
        ".";
      return [
        "<item>",
        "<title>" + escapeXml(task.data.title) + "</title>",
        "<link>" + escapeXml(link) + "</link>",
        "<guid>" + escapeXml(link) + "</guid>",
        "<pubDate>" + task.data.published.toUTCString() + "</pubDate>",
        "<description>" + escapeXml(desc) + "</description>",
        "</item>",
      ].join("");
    })
    .join("");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '<channel>',
    '<title>' + escapeXml(SITE.title) + '</title>',
    '<link>' + escapeXml(SITE.url) + '</link>',
    '<description>' + escapeXml(SITE.description) + '</description>',
    items,
    '</channel>',
    '</rss>',
  ].join('');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
