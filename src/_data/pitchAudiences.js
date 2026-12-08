// "Who are you presenting to?" on the pitch start page (/pitch/, src/pitch-start.njk): the persona journeys' personas
// (content/personas/, in their Ordering order) plus the pitch-only audiences in pitchDecks.js. `deck` is set when the
// audience has a pitch deck.
import { loadCollection } from "../../lib/content.js";
import pitchDecks from "./pitchDecks.js";

export default () => {
  const list = loadCollection("personas").filter((p) => !p.draft).map((p) => ({ slug: p.slug, name: p.name }));
  for (const d of pitchDecks) if (!list.some((a) => a.slug === d.slug)) list.push({ slug: d.slug, name: d.name });
  return list.map((a) => ({ ...a, deck: pitchDecks.some((d) => d.slug === a.slug) }));
};
