import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../lib/labels";

export const GET: APIRoute = async () => {
  const tasks = await getCollection("tasks");
  const essays = await getCollection("essays");

  const staticRoutes = ["/", "/tasks", "/essays", "/methodology", "/about"];
  const taskRoutes = tasks.map((task) => "/tasks/" + task.data.slug);
  const essayRoutes = essays.map((essay) => "/essays/" + essay.data.slug);
  const routes = [...staticRoutes, ...taskRoutes, ...essayRoutes];

  const urls = routes
    .map((path) => {
      const loc = path === "/" ? SITE.url + "/" : SITE.url + path;
      return "<url><loc>" + loc + "</loc></url>";
    })
    .join("");

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls +
    "</urlset>";

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
