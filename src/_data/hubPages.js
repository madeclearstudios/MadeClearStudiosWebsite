// Edited in Pages CMS ("Hub pages"): one file per page in content/hub-pages/. The Campaigns and Production
// hubs and the four Production sub-category pages (revised sitemap, Dec 2026). Built by src/hub.njk.
import { loadCollection } from "../../lib/content.js";

export default () => loadCollection("hub-pages").map((h) => ({ ...h, path: h.parent ? `${h.parent}/${h.slug}` : h.slug }));
