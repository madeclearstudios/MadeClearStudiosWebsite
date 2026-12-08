// Client proposals, edited in Pages CMS (Pitch > Proposals): one file per proposal in content/proposals/.
// Each becomes a password-protected deck at /pitch/p/<slug>/ (src/proposal.njk). Drafts aren't built.
import { loadCollection } from "../../lib/content.js";

export default () => loadCollection("proposals").filter((p) => !p.draft && p.slug);
