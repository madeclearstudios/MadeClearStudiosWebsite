// Edited in Pages CMS ("Hub pages"): one file per page in content/hub-pages/. The Campaigns and Production
// hubs and the four Production sub-category pages (revised sitemap, Dec 2026). Built by src/hub.njk.
import { loadCollection } from "../../lib/content.js";

// allFaqs: the page's visible question sections (questions: a heading with [[brackets]] and a full answer) followed
// by its FAQs, for the FAQPage structured data and /llms.txt.
const plainTitle = (t = "") => String(t).replace(/\[\[|\]\]/g, "");
export default () =>
  loadCollection("hub-pages").map((h) => ({
    ...h,
    path: h.parent ? `${h.parent}/${h.slug}` : h.slug,
    allFaqs: [...(h.questions || []).map((q) => ({ question: plainTitle(q.title), answer: q.body })), ...(h.faqs || [])],
  }));
