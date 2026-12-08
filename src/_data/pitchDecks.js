// Persona pitch decks (/pitch/for/<slug>/, src/pitch-persona.njk), chosen on the pitch start page (/pitch/,
// src/pitch-start.njk) from "Who are you presenting to?". The list there is the persona journeys' personas
// (content/personas/) plus any audience below; an audience with a deck here opens it, the rest show as "deck to come".
// Each deck is the same six parts: cover, why us, what we do, selected work (pick case studies in Contents), the case
// studies, and the close, with copy for that audience. Every claim must stay checkable on the site.
export default [
  {
    slug: "cardiology-marketing-team",
    name: "Cardiology marketing team",
    // Cover: "Made Clear is an award-winning <word> content agency.", the home page lead, and these case studies'
    // Home hero clips (heroVideo) stacked on the right, playing on a loop
    coverWord: "cardiology",
    coverVideos: ["philips-ice-in-the-heart", "why-hca-uk"],
    // Why us: [[brackets]] mark the yellow word; the KOL card, "Deep roots in cardiology" and a wide "Clients include"
    // row of client logos
    partnerTitle: "A studio dedicated to [[cardiology]] content",
    partnerLead: "Cardiology isn't one sector among many for us. It's where our roots are: coronary calcium, intracardiac imaging, renal denervation and the interventional teams who use them every day.",
    closeText: "Tell us your science and we'll tell the world your story."
  }
];
