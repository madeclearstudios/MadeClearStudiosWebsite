// Edited in Pages CMS: one file per item in content/case-studies/
// Each case study has a client name and a project title; the full title ("Client | Project") is built from them
// here, so page titles, lists and cards stay in step. An older item with only a "title" still works.
// Pull quotes: the "pullQuotes" list (quote + attribution); an older single pullQuote still works. pullQuote and
// pullQuoteAttribution are set from the first, for the pitch deck.
import { loadCollection } from "../../lib/content.js";
import { withProductionAreas } from "../../lib/production-areas.js";

export default () =>
  loadCollection("case-studies").map(withProductionAreas).map((cs) => {
    let pullQuotes = (cs.pullQuotes || []).filter((q) => q && q.quote && q.quote.trim());
    if (!pullQuotes.length && cs.pullQuote) pullQuotes = [{ quote: cs.pullQuote, attribution: cs.pullQuoteAttribution }];
    return {
      ...cs,
      title: [cs.clientName, cs.projectTitle].filter(Boolean).join(" | ") || cs.title || "",
      pullQuotes,
      pullQuote: pullQuotes[0] ? pullQuotes[0].quote : "",
      pullQuoteAttribution: pullQuotes[0] ? pullQuotes[0].attribution || "" : "",
    };
  });
