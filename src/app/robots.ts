import type { MetadataRoute } from "next";
import { clinica } from "@/data/clinica";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${clinica.site}/sitemap.xml` };
}
