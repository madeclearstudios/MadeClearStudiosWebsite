// Agency pages: indexed landing pages for buyers searching by who they are ("medical device marketing agency",
// "cardiology marketing agency"), built by src/agency-page.njk, one page per entry, at /<slug>.
// Not in the main menu. Every claim must stay checkable on the site: name only published case studies,
// clients and testimonials, and keep numbers to ones the site already states. In copy, {kols} becomes the
// published KOL count and {cardioKols} the cardiology KOL count, both rounded down to 10s.
// Every mention of a case study in body copy links to it (see CLAUDE.md).
export default [
  {
    slug: "medical-device-marketing-agency",
    title: "Medical device marketing agency",
    metaTitle: "Medical Device Marketing Agency UK | Made Clear",
    metaDescription:
      "Made Clear is a UK medical device marketing agency for medtech: strategy, KOL content, medical video production, animation, VR and congress campaigns.",
    serviceName: "Medical device marketing",
    serviceType: "Medical device and medtech marketing agency",
    audience: "Medical device and medtech companies",
    eyebrow: "Medtech",
    heading: "Medical device [[marketing agency]]",
    intro:
      "<p>Made Clear is a UK medical device marketing agency, based in Oxford, working with medtech teams across Europe and the US. We turn clinical evidence into film, animation, VR and campaigns that cardiologists, cath lab teams, hospital buyers and patients remember.</p>",
    heroButton: "Talk to us about your device",
    whyTitle: "What a medtech marketing agency [[should do]]",
    whyBody:
      "<p>Medical devices are hard to market well. The evidence is complex, the people who use a device are rarely the people who buy it, physicians trust their peers more than any brochure, and every word passes medical, legal and regulatory review. A good medical device marketing agency has to understand the science, the procedure and the audience before it makes anything.</p>" +
      "<p>We're a medtech content agency first, with strategy, creative, production and distribution under one roof and deep roots in interventional cardiology. For iVascular, <a href=\"/case-study/big-discrepancies-big-solutions\">Big discrepancies. Big solutions.</a> explained a stent launch with a KOL interview, transparent artery models and stop-motion animation. For Medtronic, <a href=\"/case-study/htn-rdn\">HTN:RDN</a> became a two-year renal denervation programme with a documentary series.</p>",
    pullQuote:
      "“Now prospects arrive already convinced: they've seen the content, they feel something about it, and the conversation starts on second base.”",
    pullQuoteAttribution: "Sam Hart, Sales, RadCare Medical Services",
    pullQuoteCaseStudy: "clean-those-leads",
    panelsTitle: "What we [[do]]",
    panelsIntro: "Everything we make for medtech sits in one of two places.",
    production:
      "For product, education and congress teams who need a device explained. Procedure and device films, KOL interviews, mechanism of action and 3D animation, live cases and VR, made by our own crew.",
    campaigns:
      "For marketing teams with a market to move. We start with the commercial problem and run the campaign from strategy and creative through production and distribution to the results you report upwards.",
    questions: [
      {
        title: "Specialist or [[generalist]] agency?",
        body:
          "<p>A generalist agency can make a good-looking film. A specialist knows which part of the procedure the film has to show, which KOL a cath lab team will listen to and what your reviewers will cut. Most of our work is in interventional cardiology, so we start a medtech brief already knowing the language of the procedure, the evidence and the congress floor.</p>" +
          "<p>If your device is used by cardiologists, see our <a href=\"/cardiology-marketing-agency\">cardiology marketing agency</a> page.</p>",
      },
      {
        title: "Production or a [[campaign]]?",
        body:
          "<p>If you know what you need to explain and who to, you need <a href=\"/production\">production</a>: a film, an animation, a live case or a VR experience, planned around your launch or congress. If you have a commercial problem and aren't sure what will move it, you need a <a href=\"/campaigns\">campaign</a>: we work out who has to change their mind, then make and distribute what changes it. For RadCare Medical Services, <a href=\"/case-study/clean-those-leads\">Clean Those Leads</a> became a documentary series, an influencer programme, a congress stand and a campaign hub.</p>",
      },
    ],
    process: [
      { title: "Understand", text: "We start with your evidence, your device and your audience: who uses it, who buys it, who feels the problem, and what each of them needs to believe." },
      { title: "Plan", text: "We agree the story, the messages, the formats and the channels, and scope it all in a written statement of work before production starts." },
      { title: "Make", text: "Scripts and storyboards are agreed with your medical, legal and regulatory reviewers first. Then we film, animate and build, with KOLs who know the procedure." },
      { title: "Get it seen", text: "We cut the work for congresses, sales teams, education platforms and social, plan where it goes, and track what lands." },
    ],
    caseStudies: ["htn-rdn", "big-discrepancies-big-solutions", "philips-ice-in-the-heart", "the-curious-case-of-coronary-calcium", "clean-those-leads"],
    testimonials: ["medtronic", "ivascular", "philips", "radcare-medical-services", "egg-medical"],
    whyTitle2: "Why medtech teams choose [[Made Clear]]",
    why: [
      "<strong>Specialists, not generalists.</strong> Our roots are in interventional cardiology, so we already speak the language of the procedure, the evidence and the cath lab.",
      "<strong>A KOL network.</strong> We've filmed and worked with more than {kols} key opinion leaders, from interventional cardiologists to structural heart specialists. Meet them in the <a href=\"/kol-hub\">KOL Hub</a>.",
      "<strong>Congress experience.</strong> We've filmed at TCT, ACC, SCAI, EuroPCR, ESC and CIRSE, on the booth and in studios nearby.",
      "<strong>One team, start to finish.</strong> Strategy, creative, production and distribution under one roof, so the idea survives all the way to the clinician.",
      "<strong>Built for review.</strong> Scripts and storyboards are agreed before production, so medical, legal and regulatory review doesn't derail the timeline.",
      "<strong>Award-winning work.</strong> <a href=\"/case-study/calc-agency\">The CALC Agency</a> won the Rx Club's VR prize.",
    ],
    formIntro: "Tell us about your device, who needs to understand it and when you launch. We'll come back with how we'd approach it.",
    faqs: [
      {
        question: "What does a medical device marketing agency do?",
        answer: "<p>A medical device marketing agency helps medtech companies explain what their devices do, why the evidence matters and how to use them, to the people who choose and use them: physicians, cath lab teams, hospital buyers and patients. At Made Clear that covers campaign and brand strategy, creative, film, animation, VR, KOL content, congress production and distribution.</p>",
      },
      {
        question: "Do you only work in cardiology?",
        answer: "<p>Our roots are in interventional cardiology, from coronary calcium and renal denervation to structural heart, and most of our work is there. We also work across healthcare more widely: patient education films for HCA Healthcare UK, and radiation safety campaigns for ORSIF and RadCare Medical Services.</p>",
      },
      {
        question: "Where are you based, and do you work outside the UK?",
        answer: "<p>We're based in Oxford, UK. We work with medtech teams in Europe and the US, and film at the congresses where cardiology meets, including TCT, ACC, SCAI, EuroPCR, ESC and CIRSE.</p>",
      },
      {
        question: "How do you price and scope a project?",
        answer: "<p>Every project is scoped and costed in a written statement of work before it starts, from a single film or animation to a year-long programme. Tell us about your launch, congress or campaign and we'll come back with how we'd approach it.</p>",
      },
      {
        question: "Can you work with our medical, legal and regulatory review?",
        answer: "<p>Yes. We agree scripts and storyboards with your team before production starts, so medical, legal and regulatory (MLR) review happens at the stage where changes are cheap, and we build content to pass it.</p>",
      },
      {
        question: "Do you work with key opinion leaders?",
        answer: "<p>Yes. We've filmed and worked with more than {kols} KOLs, from interventional cardiologists to structural heart specialists. See the <a href=\"/kol-hub\">KOL Hub</a> and our <a href=\"/services/kol-content\">KOL content</a> service.</p>",
      },
    ],
  },
  {
    slug: "cardiology-marketing-agency",
    title: "Cardiology marketing agency",
    metaTitle: "Cardiology Marketing Agency UK | Made Clear",
    metaDescription:
      "Made Clear is a UK cardiology marketing agency: KOL films, procedure animation, live cases, VR and congress campaigns for interventional cardiology medtech.",
    serviceName: "Cardiology marketing",
    serviceType: "Cardiology and cardiovascular medtech marketing agency",
    audience: "Cardiology and cardiovascular medical device companies",
    eyebrow: "Cardiology",
    heading: "Cardiology [[marketing agency]]",
    intro:
      "<p>Made Clear is a UK content agency with deep roots in interventional cardiology. We make films, animation, VR, live cases and campaigns that help cardiologists and cath lab teams understand a device, trust the evidence and use it well.</p>",
    heroButton: "Tell us about your device",
    whyTitle: "Why cardiology needs a [[specialist]]",
    whyBody:
      "<p>Cardiology is a small, expert and busy audience. Interventional cardiologists already know the anatomy, they've seen every stock animation of a stent, and they decide what to believe from the evidence and from their peers. Content that works for them has to get the procedure right, put the right KOL in front of it, and still give a time-poor clinician a reason to watch.</p>" +
      "<p>That's the work we do most. For Shockwave we took physicians inside a calcified artery with <a href=\"/case-study/the-curious-case-of-coronary-calcium\">The Curious Case of Coronary Calcium</a>, a 25-minute VR experience, and ran <a href=\"/case-study/the-calcium-masterclass\">The Calcium Masterclass</a>, which more than 5,500 cardiologists took. For Philips, <a href=\"/case-study/philips-ice-in-the-heart\">Ice in the Heart</a> launched the VeriSight Pro ICE catheter with live procedure films, KOL interviews and animation for structural heart teams.</p>",
    pullQuote: "“I knew the data. But watching this, I believed it.”",
    pullQuoteAttribution: "A cardiologist after The Curious Case of Coronary Calcium, our VR experience for Shockwave",
    pullQuoteCaseStudy: "the-curious-case-of-coronary-calcium",
    panelsTitle: "What we make for [[cardiology]]",
    panelsIntro: "Everything we make sits in one of two places.",
    production:
      "For product managers, education leads and congress teams. Procedure and device films, mechanism of action animation, KOL interviews, live cases from the cath lab and VR that puts a cardiologist inside the artery.",
    campaigns:
      "For cardiology marketing teams with a market to move. We work out who in the cath lab has to change their mind, then take it from strategy and creative through production and distribution to results.",
    questions: [
      {
        title: "What does a cardiology marketing agency [[do]]?",
        body:
          "<p>A cardiology marketing agency helps cardiovascular medtech companies explain their devices and their evidence to interventional cardiologists, cath lab teams, hospital buyers and patients. At Made Clear that means KOL films, procedure and mechanism of action animation, live cases, VR, congress production and campaigns, planned around launches and the congress calendar.</p>",
      },
      {
        title: "Which areas of cardiology do [[we know]]?",
        body:
          "<ul>" +
          "<li><strong>Calcium and intravascular lithotripsy, coronary and peripheral</strong>, for Shockwave: <a href=\"/case-study/the-curious-case-of-coronary-calcium\">The Curious Case of Coronary Calcium</a>, <a href=\"/case-study/calc-agency\">The CALC Agency</a>, <a href=\"/case-study/the-calcium-masterclass\">The Calcium Masterclass</a> and <a href=\"/case-study/shockwave-medical-dottering-vr\">Dottering to Shocking</a>.</li>" +
          "<li><strong>Renal denervation and hypertension</strong>, for Medtronic: <a href=\"/case-study/htn-rdn\">HTN:RDN</a>.</li>" +
          "<li><strong>Intracardiac echocardiography</strong>, for Philips: <a href=\"/case-study/philips-ice-in-the-heart\">Ice in the Heart</a>.</li>" +
          "<li><strong>Coronary stents</strong>, for iVascular: <a href=\"/case-study/big-discrepancies-big-solutions\">Big discrepancies. Big solutions.</a></li>" +
          "<li><strong>Radiation safety for cath lab teams and healthcare workers</strong>: <a href=\"/case-study/the-radiation-problem\">The Radiation Problem</a> for Egg Medical, <a href=\"/case-study/clean-those-leads\">Clean Those Leads</a> for RadCare Medical Services and <a href=\"/case-study/orsif-is-not-here\">Is Not Here</a> for ORSIF.</li>" +
          "</ul>",
      },
      {
        title: "Production or a [[campaign]]?",
        body:
          "<p>If you know what cardiologists need to understand, you need <a href=\"/production\">production</a>: a procedure film, an animation, a <a href=\"/production/live\">live case</a> or a <a href=\"/production/immersive-and-interactive\">VR experience</a>, ready for your launch or congress. If you have a commercial problem and aren't sure what will move it, you need a <a href=\"/campaigns\">campaign</a>. For RadCare, <a href=\"/case-study/clean-those-leads\">Clean Those Leads</a> made the cath lab teams wearing dirty lead aprons feel the problem, and reached 5.5 million views.</p>",
      },
    ],
    process: [
      { title: "Understand", text: "We start with your device, your evidence and the procedure: who in the cath lab uses it, who signs it off, and what each of them needs to believe." },
      { title: "Plan", text: "We agree the story, the KOLs, the formats and the congresses, and scope it all in a written statement of work before production starts." },
      { title: "Make", text: "Scripts and storyboards are agreed with your medical, legal and regulatory reviewers first. Then we film, animate and build with cardiologists who know the procedure." },
      { title: "Get it seen", text: "We cut the work for congresses, sales teams, education platforms and social, plan where it goes, and track what lands." },
    ],
    caseStudies: [
      "the-curious-case-of-coronary-calcium",
      "philips-ice-in-the-heart",
      "htn-rdn",
      "the-calcium-masterclass",
      "big-discrepancies-big-solutions",
      "calc-agency",
      "shockwave-medical-dottering-vr",
      "the-radiation-problem",
      "clean-those-leads",
    ],
    testimonials: ["philips", "medtronic", "ivascular", "egg-medical", "radcare-medical-services", "orsif"],
    whyTitle2: "Why cardiology teams choose [[Made Clear]]",
    why: [
      "<strong>Cardiology is our home ground.</strong> Most of our work is in interventional cardiology, from coronary calcium and renal denervation to intracardiac echo and stents.",
      "<strong>Cardiology KOLs.</strong> Our KOL Hub lists more than {cardioKols} cardiologists and cardiac specialists we've filmed and worked with. Meet them in the <a href=\"/kol-hub\">KOL Hub</a>.",
      "<strong>On the congress floor.</strong> We've filmed at TCT, ACC, SCAI, EuroPCR, ESC and CIRSE, on the booth and in studios nearby.",
      "<strong>Education that gets taken.</strong> More than 5,500 cardiologists took <a href=\"/case-study/the-calcium-masterclass\">The Calcium Masterclass</a>, spending 28 minutes on average.",
      "<strong>Built for review.</strong> Scripts and storyboards are agreed before production, so medical, legal and regulatory review doesn't derail the timeline.",
      "<strong>Award-winning VR.</strong> <a href=\"/case-study/calc-agency\">The CALC Agency</a> won the Rx Club's VR prize.",
    ],
    formIntro: "Tell us about your device, the procedure and when you launch. We'll come back with questions and a plan.",
    faqs: [
      {
        question: "Do you work with cardiology KOLs?",
        answer: "<p>Yes. Our <a href=\"/kol-hub\">KOL Hub</a> lists more than {cardioKols} cardiologists and cardiac specialists we've filmed and worked with, most of them interventional cardiologists. See our <a href=\"/services/kol-content\">KOL content</a> service.</p>",
      },
      {
        question: "Which cardiology congresses do you work at?",
        answer: "<p>We've filmed at TCT, ACC, SCAI, EuroPCR, ESC and CIRSE, on the booth and in studios nearby, and built congress experiences such as <a href=\"/case-study/calc-agency\">The CALC Agency</a>, which launched at EuroPCR 2026.</p>",
      },
      {
        question: "Can you film live cases from the cath lab?",
        answer: "<p>Yes. We film and broadcast live cases from the cath lab and produce live webinars and masterclasses from our London studio or on location. See <a href=\"/production/live\">Live</a> and <a href=\"/services/live-cases\">Live cases</a>.</p>",
      },
      {
        question: "Can you work with our medical, legal and regulatory review?",
        answer: "<p>Yes. We agree scripts and storyboards with your team before production starts, so medical, legal and regulatory (MLR) review happens at the stage where changes are cheap, and we build content to pass it.</p>",
      },
      {
        question: "Do you work outside cardiology?",
        answer: "<p>Yes. Cardiology is where most of our work is, but we also make patient education and brand films for hospital groups such as HCA Healthcare UK, and work across medtech more widely. See our <a href=\"/medical-device-marketing-agency\">medical device marketing agency</a> page.</p>",
      },
      {
        question: "Where are you based?",
        answer: "<p>We're based in Oxford, UK, with a studio in London for webinars and masterclasses. We work with cardiology teams in Europe and the US.</p>",
      },
    ],
  },
];
