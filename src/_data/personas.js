// Edited in Pages CMS ("Site → Persona journeys"): one file per persona in content/personas/. Each is a six-slide
// journey opened from the "You are…" prompt on the hidden homepage version (/home-journeys, src/index.njk with
// src/_includes/journeys.njk). Order: Ordering → Persona journeys.
import { loadCollection } from "../../lib/content.js";

export default () => loadCollection("personas").filter((p) => !p.draft);
