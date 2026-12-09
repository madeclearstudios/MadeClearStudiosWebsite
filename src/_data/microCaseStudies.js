// Edited in Pages CMS: one file per item in content/micro-case-studies/
import { loadCollection } from "../../lib/content.js";
import { withProductionAreas } from "../../lib/production-areas.js";

export default () => loadCollection("micro-case-studies").map(withProductionAreas);
