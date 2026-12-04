// Shockwave Definitive MOA viewer (/definitive-moa): the film, its nine chapters (each a question) and an optional
// interstitial clip per chapter. One list drives Vidstack's chapters track (/definitive-moa-chapters.vtt), the question
// lozenges on the start screen, the Questions panel, the playhead lozenge and the interstitial cards. Times are seconds,
// from the 3 Dec combined script (≈ times there are estimates: check them against the cut).
// `sting`: leave empty for the built-in motion card, or give the path of a rendered clip (WebM with alpha, ~2.5s) to
// play it as the interstitial instead.
const film = {
  title: "Shockwave IVL mechanism of action",
  src: "https://www.dropbox.com/scl/fi/0c5kv8erxlirb5epeppgt/MOA_FULL_CompMaster_v02.mp4?rlkey=6tny512d3qe45bwage2yzmpiz&raw=1",
  end: 330,
};
const chapters = [
  { start: 0, q: "Why is it important to understand the mechanism of action?", covers: "Dr Ziad Ali on why calcium raises the stakes, the evidence base, and his handover to Camilo Perez." },
  { start: 63, q: "What is IVL?", covers: "The definition, and Shockwaves as a distinct kind of acoustic pressure wave." },
  { start: 87, q: "Why is the waveform important?", covers: "The positive peak that modifies calcium, and the negative peak that protects soft tissue." },
  { start: 107, q: "Where do the Shockwaves come from?", covers: "Generator to emitters, two spark gaps per emitter, and the spherical pressure field." },
  { start: 129, q: "Does it treat the whole lesion?", covers: "Circumferential output with no dead zones, coverage along the balloon, and shock-shock interaction." },
  { start: 163, q: "Can it reach deep calcium?", covers: "Clinically relevant output away from the emitter, for superficial and deep calcium." },
  { start: 174, q: "Is the last Shockwave as strong as the first?", covers: "Consistent output across the catheter (95 to 104% WavePower), and Camilo's summary of the mechanism." },
  { start: 219, q: "How does the mechanism show up in safety?", covers: "Complication rates, lower patient risk and low-pressure inflations." },
  { start: 252, q: "What does the clinical evidence show?", covers: "The registries, the BALI trial, the cadaveric study, and Dr Ali's close on upfront use." },
].map((c, i, all) => ({ ...c, n: i + 1, end: i < all.length - 1 ? all[i + 1].start : film.end, sting: "" }));

const ts = (s) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)].map((v) => String(v).padStart(2, "0")).join(":") + ".000";
export default {
  film,
  chapters,
  vtt: "WEBVTT\n\n" + chapters.map((c) => `${ts(c.start)} --> ${ts(c.end)}\n${c.q}`).join("\n\n") + "\n",
};
