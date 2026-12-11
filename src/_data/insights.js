// Edited in Pages CMS: one file per item in content/insights/
// Scheduled publishing (Dec 2026): an insight whose Published on date is after today (London time) is treated
// as a draft (built only on deploy previews, with a "Scheduled" banner) until that day. The daily workflow
// .github/workflows/publish-scheduled-insights.yml rebuilds the live site on the morning one is due.
import { loadCollection } from "../../lib/content.js";

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

export default () =>
  loadCollection("insights").map((i) =>
    !i.draft && i.publishedOn && String(i.publishedOn).slice(0, 10) > today ? { ...i, draft: true, scheduled: true } : i
  );
