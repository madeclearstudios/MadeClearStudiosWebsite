// Video lab chapters (placeholders): one list for Vidstack's chapters track (/video-lab-chapters.vtt, which marks the
// chapters on the player's progress bar, names the current one in the controls and lists them in its settings menu)
// and for the page's own overlay (lozenges, Chapters menu). Times are seconds.
const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.";
const chapters = ["one", "two", "three", "four", "five", "six"].map((n, i) => ({ name: `Chapter ${n}`, start: i * 8, end: (i + 1) * 8, text: lorem }));
const ts = (s) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)].map((v) => String(v).padStart(2, "0")).join(":") + ".000";
export default {
  chapters,
  vtt: "WEBVTT\n\n" + chapters.map((c) => `${ts(c.start)} --> ${ts(c.end)}\n${c.name}`).join("\n\n") + "\n",
};
