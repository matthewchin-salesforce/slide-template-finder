const templates = [
  {
    id: "playbook-slide",
    name: "Playbook Slide",
    description: "Package a repeatable motion, operating model, or guidance into a practical team playbook.",
    intent: "Explain",
    format: "Playbook",
    audience: "Team",
    complexity: 3,
    preview: "playbook",
    bestFor: "Enablement, field guidance, rollout plans, repeatable motions",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g3347b3b4105_9_39#slide=id.g3347b3b4105_9_39",
    tags: ["Playbook", "Enablement", "GTM"],
    keywords: ["playbook", "guide", "how to", "enablement", "field", "sales motion", "operating model", "steps", "framework", "process", "repeatable", "activation", "rollout", "training", "gtm", "go to market", "go-to-market", "sales strategy", "operational plan"],
  },
  {
    id: "four-pillar-slide",
    name: "4-Pillar Slide",
    description: "Present four strategic themes, workstreams, or value drivers in a balanced column layout.",
    intent: "Persuade",
    format: "4-Column",
    audience: "Executive",
    complexity: 2,
    preview: "columns4",
    bestFor: "Strategic pillars, priorities, workstreams, value propositions",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g32c4b3db83b_13_0#slide=id.g32c4b3db83b_13_0",
    tags: ["4-Pillar", "Strategy", "GTM"],
    keywords: ["4-pillar", "four pillar", "4-column", "four column", "pillars", "strategy", "priorities", "themes", "workstreams", "value drivers", "framework", "capabilities", "executive summary", "overview", "gtm", "go to market", "go-to-market", "business strategy", "operating model"],
  },
  {
    id: "three-pillar-slide",
    name: "3-Pillar Slide",
    description: "Organize a recommendation, narrative, or solution around three memorable ideas.",
    intent: "Persuade",
    format: "3-Column",
    audience: "Executive",
    complexity: 2,
    preview: "columns3",
    bestFor: "Three-part narratives, solution pillars, strategic themes",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g32bf7003af3_1_25#slide=id.g32bf7003af3_1_25",
    tags: ["3-Pillar", "Strategy", "Framework"],
    keywords: ["3-pillar", "three pillar", "3-column", "three column", "pillars", "strategy", "framework", "themes", "recommendation", "solution", "narrative", "message house", "overview", "executive", "gtm", "go to market", "go-to-market", "business strategy"],
  },
  {
    id: "table-slide",
    name: "Table Slide",
    description: "Compare structured information across rows and columns with a clean, readable table.",
    intent: "Report",
    format: "Table",
    audience: "Executive",
    complexity: 3,
    preview: "table",
    bestFor: "Comparisons, criteria, plans, status, feature grids",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g32eef601bf9_17_0#slide=id.g32eef601bf9_17_0",
    tags: ["Table", "Analytics", "Grid"],
    keywords: ["table", "grid", "comparison", "compare", "rows", "columns", "matrix", "criteria", "feature comparison", "status", "tracker", "plan", "data", "list", "scorecard", "analytics", "analysis", "chart", "reporting", "operational review"],
  },
  {
    id: "two-section-slide",
    name: "2 Section Slide",
    description: "Split a topic into two clear sections, options, or message areas.",
    intent: "Explain",
    format: "2-Column",
    audience: "Executive",
    complexity: 1,
    preview: "twosection",
    bestFor: "Two ideas, side-by-side concepts, pros and cons, paired messages",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g32bf7003af3_1_0#slide=id.g32bf7003af3_1_0",
    tags: ["2 Section", "2-Column", "Split"],
    keywords: ["2 section", "two section", "2-column", "two column", "split", "side by side", "two up", "pros and cons", "compare", "paired", "before after", "options", "sections"],
  },
  {
    id: "from-to-slide",
    name: "From > To Slide",
    description: "Show a shift from the current state to a future state, or then versus now.",
    intent: "Persuade",
    format: "Transformation",
    audience: "Leadership",
    complexity: 2,
    preview: "fromto",
    bestFor: "Transformations, change narratives, before and after, current to future",
    url: "https://docs.google.com/presentation/d/1ESJEqNroZDuc_e4vTYjr00U_U0IqKC0oCqu79h7ifWg/edit?slide=id.g319d1e01a17_0_18079#slide=id.g319d1e01a17_0_18079",
    tags: ["From > To", "Transformation", "Strategy"],
    keywords: ["from to", "from > to", "then and now", "before after", "current state", "future state", "transformation", "change", "evolution", "shift", "as is", "to be", "journey", "migration", "gtm", "go to market", "go-to-market", "operating model", "strategy"],
  },
  {
    id: "three-cards-images-slide",
    name: "3 Cards with Images",
    description: "Highlight three stories, examples, offerings, or proof points with visual support.",
    intent: "Explain",
    format: "Cards",
    audience: "Customer",
    complexity: 2,
    preview: "imagecards",
    bestFor: "Examples, customer stories, use cases, offerings, proof points",
    url: "https://docs.google.com/presentation/d/101XmYYvlOgcDlP9dSMQSZ_KFBEEySDZkr5xG6kCTSFM/edit?slide=id.g18d20dd79fc_102_1143#slide=id.g18d20dd79fc_102_1143",
    tags: ["3 Cards", "Use Cases", "GTM"],
    keywords: ["3 cards", "three cards", "cards with images", "image cards", "use cases", "examples", "customer stories", "proof points", "offerings", "tiles", "modules", "three up", "visual cards", "gtm", "go to market", "solution areas", "product marketing"],
  },
  {
    id: "co-branded-template",
    name: "Co-Branded Slide Template",
    description: "Use when Salesforce needs to appear alongside a partner, customer, or event brand.",
    intent: "Persuade",
    format: "Co-Branded",
    audience: "Customer",
    complexity: 2,
    preview: "cobrand",
    bestFor: "Partner decks, customer workshops, event materials, joint storytelling",
    url: "https://docs.google.com/presentation/d/13XPomBHlnR_SdUZcaRiTzbNvu3imGjyaHkaC2gTnNvY/edit?slide=id.g23d36d67f61_0_0#slide=id.g23d36d67f61_0_0",
    tags: ["Co-Branded", "Partner", "Customer"],
    keywords: ["co-branded", "cobranded", "partner", "customer", "joint", "logo", "event", "workshop", "alliance", "sponsor", "brand", "template", "partner marketing"],
  },
  {
    id: "portrait-one-sheet",
    name: "Vertical One-Sheet",
    intent: "Report",
    description: "Create a portrait-format one-sheet for printable or shareable summary content.",
    format: "One-Sheet",
    audience: "Customer",
    complexity: 3,
    preview: "portrait",
    bestFor: "Leave-behinds, one-pagers, handouts, printable summaries",
    url: "https://docs.google.com/presentation/d/1ZpFMcJWYsw04Mby3io6BtA-7-ntMTGC2_5Q4PD7gJ1Q/edit?usp=sharing",
    tags: ["Vertical", "Portrait", "One-Sheet"],
    keywords: ["vertical", "portrait", "one-sheet", "one pager", "one-pager", "handout", "leave behind", "flyer", "print", "pdf", "summary", "overview", "sell sheet", "brochure"],
  },
  {
    id: "big-statement-slide",
    name: "Big Statement Slide",
    description: "Land a bold message, section transition, or executive takeaway with maximum emphasis.",
    intent: "Persuade",
    format: "Statement",
    audience: "Executive",
    complexity: 1,
    preview: "statement",
    bestFor: "Key messages, section dividers, big ideas, executive takeaways",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3dad93bba49_0_2#slide=id.g3dad93bba49_0_2",
    tags: ["Big Statement", "Segue", "Takeaway"],
    keywords: ["big statement", "statement", "bold statement", "headline", "takeaway", "section divider", "segue", "transition", "big idea", "hero", "message", "chapter", "quote"],
  },
  {
    id: "v2mom-slide",
    name: "V2MOM Slide",
    description: "Frame vision, values, methods, obstacles, and measures in the Salesforce planning format.",
    intent: "Explain",
    format: "Framework",
    audience: "Team",
    complexity: 3,
    preview: "vmom",
    bestFor: "Planning, alignment, strategy, operating cadence, goals",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3dad93bba49_5_0#slide=id.g3dad93bba49_5_0",
    tags: ["V2MOM", "Planning", "Strategy"],
    keywords: ["v2mom", "vision", "values", "methods", "obstacles", "measures", "planning", "alignment", "goals", "strategy", "framework", "operating plan", "annual plan", "gtm", "go to market", "go-to-market", "operational plan"],
  },
  {
    id: "qa-holding-slide",
    name: "Q&A Holding Slide",
    description: "Hold the room during questions, discussion, or transition time.",
    intent: "Facilitate",
    format: "Holding",
    audience: "Customer",
    complexity: 1,
    preview: "qa",
    bestFor: "Q&A, discussion breaks, workshops, live presentations",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3dad93bba49_0_27#slide=id.g3dad93bba49_0_27",
    tags: ["Q&A", "Holding", "Discussion"],
    keywords: ["q&a", "qa", "questions", "holding slide", "discussion", "break", "pause", "workshop", "ask me anything", "transition", "closing", "live presentation"],
  },
  {
    id: "customer-story-keynote",
    name: "Customer Story Slide",
    description: "Tell a high-level customer story for a keynote or executive presentation.",
    intent: "Persuade",
    format: "Customer Story",
    audience: "Customer",
    complexity: 2,
    preview: "story",
    bestFor: "Keynote proof points, customer wins, transformation stories, executive narratives",
    url: "https://docs.google.com/presentation/d/1j4xXadywM78L8oQ2yfPDROZphqvLUe0TnHFiZ0496V4/edit?slide=id.g3dc57004d24_7_45#slide=id.g3dc57004d24_7_45",
    tags: ["Customer Story", "Keynote", "GTM"],
    keywords: ["customer story", "case study", "success story", "keynote", "high-level", "executive story", "proof point", "customer proof", "testimonial", "narrative", "transformation", "business value", "outcomes", "customer win", "reference", "gtm", "go to market", "go-to-market", "sales proof"],
  },
  {
    id: "corporate-customer-story-longform",
    name: "Corporate Customer Story Slide",
    description: "Use a longer text layout for a detailed customer story, quote, or case study narrative.",
    intent: "Explain",
    format: "Customer Story",
    audience: "Customer",
    complexity: 3,
    preview: "longform",
    bestFor: "Long-form customer proof, corporate stories, case study details, quote-heavy slides",
    url: "https://docs.google.com/presentation/d/1_eMZpxBOzTyIMeDQ8VfpLz53Rp-n5MPR_Ve1557gGm4/edit?slide=id.g3ab110ce4c6_0_33#slide=id.g3ab110ce4c6_0_33",
    tags: ["Customer Story", "Long-Form", "Text"],
    keywords: ["corporate customer story", "customer story", "long-form", "long form", "case study", "text heavy", "detailed story", "customer proof", "narrative", "testimonial", "quote", "outcomes", "business value", "reference story", "writeup"],
  },
  {
    id: "three-pillar-circle-images",
    name: "3-Pillar Slide with Circle Images",
    description: "Anchor three pillars with circular images for a more visual strategic framework.",
    intent: "Persuade",
    format: "3-Column",
    audience: "Executive",
    complexity: 2,
    preview: "circlepillars",
    bestFor: "Visual pillars, three themes, solution areas, strategy with supporting imagery",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3db6703034d_14_0#slide=id.g3db6703034d_14_0",
    tags: ["3-Pillar", "Strategy", "3-Column"],
    keywords: ["3-pillar", "three pillar", "3-column", "three column", "circle images", "round images", "image pillars", "visual framework", "strategy", "themes", "solution pillars", "three ideas", "capabilities", "gtm", "go to market", "go-to-market"],
  },
  {
    id: "big-statement-circle-collage",
    name: "Big Statement + Circle Image Collage",
    description: "Pair a bold statement with a circular image collage for an editorial keynote moment.",
    intent: "Persuade",
    format: "Statement",
    audience: "Executive",
    complexity: 2,
    preview: "circlecollage",
    bestFor: "Big ideas, keynote moments, section openers, brand or customer imagery",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3e7a6eec96b_11_1249#slide=id.g3e7a6eec96b_11_1249",
    tags: ["Big Statement", "Image Collage", "Circle Images"],
    keywords: ["big statement", "statement", "image collage", "circle collage", "circle images", "hero message", "keynote", "section opener", "bold headline", "editorial", "photo collage", "visual story", "takeaway"],
  },
  {
    id: "three-column-kpi-scorecard",
    name: "3-Column KPI Scorecard",
    description: "Report three metrics, KPIs, or performance outcomes in a compact scorecard layout.",
    intent: "Report",
    format: "Data",
    audience: "Executive",
    complexity: 2,
    preview: "kpi3",
    bestFor: "Metrics, KPI summaries, scorecards, business outcomes, performance updates",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3db6703034d_0_0#slide=id.g3db6703034d_0_0",
    tags: ["KPI", "Analytics", "Chart"],
    keywords: ["kpi", "KPIs", "metrics", "metric", "scorecard", "3-column", "three column", "dashboard", "data", "numbers", "results", "performance", "business outcomes", "stats", "statistics", "reporting", "analytics", "analysis", "chart", "graph", "operational metrics", "gtm metrics"],
  },
  {
    id: "six-pillar-slide",
    name: "6-Pillar Slide",
    description: "Show six strategic pillars, workstreams, capabilities, or focus areas at once.",
    intent: "Persuade",
    format: "6-Column",
    audience: "Executive",
    complexity: 3,
    preview: "pillars6",
    bestFor: "Six priorities, workstreams, strategy pillars, capability maps, focus areas",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3db3f0034ec_0_40#slide=id.g3db3f0034ec_0_40",
    tags: ["6-Pillar", "Strategy", "GTM"],
    keywords: ["6-pillar", "six pillar", "6-column", "six column", "pillars", "strategy", "priorities", "workstreams", "capabilities", "focus areas", "framework", "themes", "overview", "gtm", "go to market", "go-to-market", "operating model"],
  },
  {
    id: "six-squares-slide",
    name: "6 Squares Slide",
    description: "Arrange six concepts, examples, or modules in a simple tile grid.",
    intent: "Explain",
    format: "Grid",
    audience: "Team",
    complexity: 2,
    preview: "squares6",
    bestFor: "Six ideas, module grids, feature groups, examples, content tiles",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3e7a6eec96b_11_0#slide=id.g3e7a6eec96b_11_0",
    tags: ["6 Squares", "Grid", "Operations"],
    keywords: ["6 squares", "six squares", "grid", "tiles", "modules", "cards", "six ideas", "feature grid", "content grid", "examples", "capability grid", "2x3", "three by two", "operations", "operational", "workstreams", "gtm"],
  },
  {
    id: "product-announcement-slide",
    name: "Product Announcement Slide",
    description: "Introduce a new product, feature, launch, or release with a polished announcement layout.",
    intent: "Persuade",
    format: "Announcement",
    audience: "Customer",
    complexity: 2,
    preview: "announcement",
    bestFor: "Launch moments, product news, feature announcements, release highlights",
    url: "https://docs.google.com/presentation/d/1Ex6jTs3iqHgqnTUB61Mf7ngBIB9wwc8aJKXVOpfLRXY/edit?slide=id.g3e7a6eec96b_11_711#slide=id.g3e7a6eec96b_11_711",
    tags: ["Product Announcement", "Launch", "GTM"],
    keywords: ["product announcement", "announcement", "launch", "release", "new product", "new feature", "feature announcement", "product news", "innovation", "roadmap reveal", "launch slide", "keynote", "gtm", "go to market", "go-to-market", "product marketing", "launch strategy"],
  },
  {
    id: "keynote-showflow-slide",
    name: "Keynote Showflow Slide",
    description: "Map the run of show for a keynote, event segment, demo sequence, or speaker flow.",
    intent: "Facilitate",
    format: "Showflow",
    audience: "Team",
    complexity: 3,
    preview: "showflow",
    bestFor: "Run of show, keynote planning, speaker flow, event timing, segment order",
    url: "https://docs.google.com/presentation/d/1ORcu2n71r_VGiuB5t_bIHsBIfqJcME4Fxq9qCc4G8y0/edit?slide=id.g3ce33b5e162_0_0#slide=id.g3ce33b5e162_0_0",
    tags: ["Showflow", "Operations", "Keynote"],
    keywords: ["showflow", "show flow", "run of show", "keynote", "agenda", "speaker flow", "event flow", "sequence", "timing", "segments", "program", "production", "stage", "script", "operations", "operational", "launch plan"],
  },
  {
    id: "keynote-three-takeaways",
    name: "Keynote 3 Takeaways Slide",
    description: "Summarize three memorable takeaways from a keynote, session, or presentation.",
    intent: "Persuade",
    format: "3-Column",
    audience: "Executive",
    complexity: 1,
    preview: "takeaways",
    bestFor: "Keynote recaps, closing messages, executive summaries, top three points",
    url: "https://docs.google.com/presentation/d/1ORcu2n71r_VGiuB5t_bIHsBIfqJcME4Fxq9qCc4G8y0/edit?slide=id.g3d05c2be7b8_0_25#slide=id.g3d05c2be7b8_0_25",
    tags: ["3 Takeaways", "Keynote", "Summary"],
    keywords: ["3 takeaways", "three takeaways", "keynote takeaways", "summary", "recap", "closing", "top three", "main points", "lessons", "executive summary", "what to remember", "wrap up"],
  },
  {
    id: "demo-storyboard-slide",
    name: "Demo Storyboard Slide",
    description: "Storyboard a demo narrative, scene-by-scene flow, or product walkthrough.",
    intent: "Explain",
    format: "Storyboard",
    audience: "Team",
    complexity: 3,
    preview: "storyboard",
    bestFor: "Demo planning, product walkthroughs, journey scenes, pitch rehearsals",
    url: "https://docs.google.com/presentation/d/1ORcu2n71r_VGiuB5t_bIHsBIfqJcME4Fxq9qCc4G8y0/edit?slide=id.g39a8c8e7c61_0_678#slide=id.g39a8c8e7c61_0_678",
    tags: ["Demo Storyboard", "Demo", "GTM"],
    keywords: ["demo storyboard", "storyboard", "demo", "walkthrough", "product demo", "script", "scenes", "journey", "flow", "demo flow", "use case", "scenario", "screens", "narrative", "gtm", "go to market", "sales demo", "launch demo"],
  },
  {
    id: "state-of-world-newspaper",
    name: "State of the World Slide",
    description: "Use newspaper clipping styling to frame market context, headlines, trends, or external proof.",
    intent: "Persuade",
    format: "Context",
    audience: "Executive",
    complexity: 3,
    preview: "newspaper",
    bestFor: "Market context, trend framing, press clippings, state of the world, external signals",
    url: "https://docs.google.com/presentation/d/1ORcu2n71r_VGiuB5t_bIHsBIfqJcME4Fxq9qCc4G8y0/edit?slide=id.g3e1f7cb5120_37_46#slide=id.g3e1f7cb5120_37_46",
    tags: ["State of the World", "Strategy", "GTM"],
    keywords: ["state of the world", "newspaper", "clippings", "press", "headlines", "market context", "trends", "external proof", "industry context", "news", "signals", "why now", "burning platform", "environment", "gtm", "go to market", "go-to-market", "market analysis"],
  },
  {
    id: "four-boxes-slide",
    name: "4 Boxes Slide",
    description: "Place four ideas, examples, or options into a clean 2x2 box layout.",
    intent: "Explain",
    format: "4-Box",
    audience: "Executive",
    complexity: 2,
    preview: "boxes4",
    bestFor: "Four ideas, option sets, category grids, examples, simple 2x2 layouts",
    url: "https://docs.google.com/presentation/d/1ORcu2n71r_VGiuB5t_bIHsBIfqJcME4Fxq9qCc4G8y0/edit?slide=id.g3e914404ac8_112_1028#slide=id.g3e914404ac8_112_1028",
    tags: ["4 Boxes", "2x2", "Strategy"],
    keywords: ["4 boxes", "four boxes", "2x2", "two by two", "grid", "quadrants", "tiles", "four ideas", "four options", "matrix", "categories", "comparison", "framework", "strategy", "gtm", "go to market"],
  },
  {
    id: "team-headshots-slide",
    name: "Team Headshots Slide",
    description: "Introduce a team, presenters, leaders, or contributors using headshots.",
    intent: "Facilitate",
    format: "Team",
    audience: "Customer",
    complexity: 2,
    preview: "headshots",
    bestFor: "Team intros, speaker slides, presenter lineups, leadership introductions",
    url: "https://docs.google.com/presentation/d/1YeLI-R9QY1nVEXiJEJgm_apybz1cHS-3sTjV3m-cenw/edit?slide=id.g3e1b60a7e0b_0_48#slide=id.g3e1b60a7e0b_0_48",
    tags: ["Team Headshots", "People", "Speakers"],
    keywords: ["team headshots", "headshots", "team", "people", "speakers", "presenters", "introductions", "leadership", "contributors", "bios", "faces", "speaker lineup", "meet the team"],
  },
  {
    id: "salesforce-customer-team-headshots",
    name: "Salesforce + Customer Team Headshots",
    description: "Introduce both Salesforce and customer team members in one joint headshot layout.",
    intent: "Facilitate",
    format: "Team",
    audience: "Customer",
    complexity: 2,
    preview: "headshots",
    bestFor: "Joint teams, customer workshops, account meetings, executive briefings",
    url: "https://docs.google.com/presentation/d/1Xnx9BmUiw2EOKVf5o0khrExkxxD-v-TlW42y8xwGdq8/edit?slide=id.g211d2ae7dee_0_6269#slide=id.g211d2ae7dee_0_6269",
    tags: ["Salesforce + Customer", "Team Headshots", "Joint Team"],
    keywords: ["salesforce customer team", "team headshots", "joint team", "customer team", "salesforce team", "headshots", "people", "account team", "workshop team", "introductions", "executive briefing", "presenters"],
  },
  {
    id: "timeline-slidesgo",
    name: "Timeline Slides",
    description: "Choose from timeline layouts for roadmaps, milestones, phases, and launch plans.",
    intent: "Plan",
    format: "Timeline",
    audience: "Executive",
    complexity: 3,
    preview: "timeline",
    bestFor: "Roadmaps, project plans, launch sequences, phases, milestones",
    url: "https://docs.google.com/presentation/d/1xy024hW2LSSH3ui0S29NHtQrAH9YdJaaWU0bnJb67bk/edit?usp=sharing",
    tags: ["Timeline", "Roadmap", "GTM"],
    keywords: ["timeline", "roadmap", "milestones", "launch plan", "project plan", "phases", "sequence", "dates", "schedule", "quarterly plan", "journey", "rollout", "plan", "dependencies", "gtm", "go to market", "go-to-market", "operational plan"],
  },
  {
    id: "pyramid-slidesgo",
    name: "Pyramid Slides",
    description: "Use pyramid diagrams to show hierarchy, prioritization, levels, or building blocks.",
    intent: "Explain",
    format: "Pyramid",
    audience: "Executive",
    complexity: 2,
    preview: "pyramid",
    bestFor: "Hierarchies, maturity levels, priorities, layered frameworks, foundations",
    url: "https://docs.google.com/presentation/d/1I_BkKY60GvgZM9kNglQ5l2Iqk_nKE6X8nRYyOZ23O2k/edit?usp=sharing",
    tags: ["Pyramid", "Hierarchy", "Strategy"],
    keywords: ["pyramid", "hierarchy", "layers", "levels", "priority", "prioritization", "foundation", "building blocks", "framework", "stack", "maturity", "tiered", "crawl walk run", "strategy", "gtm", "go to market"],
  },
  {
    id: "flywheel-slidesgo",
    name: "Flywheel Slides",
    description: "Show reinforcing loops, momentum, operating motions, or repeatable growth cycles.",
    intent: "Explain",
    format: "Flywheel",
    audience: "Executive",
    complexity: 3,
    preview: "flywheel",
    bestFor: "Growth loops, operating models, lifecycle motions, momentum stories",
    url: "https://docs.google.com/presentation/d/16qWZLvMob_NlV0FlaXFzeQn7tnY0C-5f4JVfSyVkp88/edit?usp=sharing",
    tags: ["Flywheel", "GTM", "Operations"],
    keywords: ["flywheel", "loop", "cycle", "growth loop", "operating model", "momentum", "virtuous cycle", "lifecycle", "repeatable motion", "process loop", "feedback loop", "circular", "gtm", "go to market", "go-to-market", "operational motion"],
  },
  {
    id: "venn-slidesgo",
    name: "Venn Diagram Slides",
    description: "Compare overlapping ideas, audiences, capabilities, or solution areas.",
    intent: "Decide",
    format: "Venn Diagram",
    audience: "Executive",
    complexity: 2,
    preview: "venn",
    bestFor: "Overlap, intersections, comparisons, shared priorities, solution fit",
    url: "https://docs.google.com/presentation/d/1r23AMVwmFLp4y22Oav_xOXO4I67PyAVZJ4kKZVHhQRY/edit?usp=sharing",
    tags: ["Venn Diagram", "Strategy", "Overlap"],
    keywords: ["venn", "venn diagram", "overlap", "intersection", "compare", "comparison", "shared", "common ground", "fit", "segments", "audiences", "capabilities", "where things meet", "strategy", "gtm", "go to market", "market fit"],
  },
  {
    id: "steps-infographics-slidesgo",
    name: "Steps Infographics Slides",
    description: "Explain a sequence of steps, stages, phases, or process milestones with infographic layouts.",
    intent: "Explain",
    format: "Process",
    audience: "Team",
    complexity: 3,
    preview: "stepsinfo",
    bestFor: "Processes, how-it-works flows, stages, phases, step-by-step explanations",
    url: "https://docs.google.com/presentation/d/1SZ0TSbsTpqcmNQTm-AoVBfGb4FNZRQe6Gx1ah4T6KBs/edit?usp=sharing",
    tags: ["Steps", "Process", "Operations"],
    keywords: ["steps", "step by step", "process", "infographic", "stages", "phases", "workflow", "how it works", "sequence", "journey", "methodology", "implementation", "plan", "operations", "operational", "gtm process"],
  },
  {
    id: "maturity-model-slidesgo",
    name: "Maturity Model Infographics",
    description: "Describe maturity levels, capability progression, readiness stages, or crawl-walk-run models.",
    intent: "Report",
    format: "Maturity Model",
    audience: "Executive",
    complexity: 3,
    preview: "maturity",
    bestFor: "Maturity assessments, readiness models, capability progression, benchmarks",
    url: "https://docs.google.com/presentation/d/1NxsDAoDziaz0iVElBq9HE1A0eBp1WK9yqEKQVHjE6P0/edit?usp=sharing",
    tags: ["Maturity Model", "Analytics", "Readiness"],
    keywords: ["maturity model", "maturity", "readiness", "crawl walk run", "levels", "stages", "capability maturity", "assessment", "benchmark", "progression", "journey", "current state", "future state", "analytics", "analysis", "operational maturity", "gtm maturity"],
  },
  {
    id: "funnel-graphics-slidesgo",
    name: "Funnel Graphics Slides",
    description: "Visualize conversion, pipeline, narrowing choices, or stage-by-stage drop-off.",
    intent: "Report",
    format: "Funnel",
    audience: "Executive",
    complexity: 2,
    preview: "funnel",
    bestFor: "Pipeline, conversion, lead stages, filtering, prioritization, sales motions",
    url: "https://docs.google.com/presentation/d/10SElY7wArF1hjWUN_uy8nzbp0uyvnB2F3rrmHcsE1pk/edit?usp=sharing",
    tags: ["Funnel", "Analytics", "GTM"],
    keywords: ["funnel", "pipeline", "conversion", "sales funnel", "lead funnel", "stages", "drop off", "filter", "prioritization", "sales motion", "customer journey", "volume", "qualification", "analytics", "analysis", "chart", "gtm", "go to market", "go-to-market", "pipeline metrics"],
  },
  {
    id: "from-to-three-circles",
    name: "From > To Slide with 3 Circles",
    description: "Show three separate ideas, teams, or challenges coming together into one future-state story.",
    intent: "Persuade",
    format: "Transformation",
    audience: "Executive",
    complexity: 2,
    preview: "venn",
    bestFor: "Problem framing, challenge resolution, alignment stories, current to future state",
    url: "https://docs.google.com/presentation/d/1VXqeCe-WBObs9i0y5lVx1UhnrArvgGyn-_LHgZyKCl8/edit?slide=id.g2661466d284_6_1#slide=id.g2661466d284_6_1",
    tags: ["From > To", "Challenge", "Crack"],
    keywords: ["from to", "from > to", "three circles", "3 circles", "coming together", "separate together", "alignment", "problem", "problems", "challenge", "challenges", "crack", "crack slide", "current state", "future state", "transformation", "solution", "convergence", "strategy"],
  },
  {
    id: "account-strategic-priorities",
    name: "Account Strategic Priorities Slide",
    description: "Frame an account plan around strategic priorities, business challenges, and the path forward.",
    intent: "Plan",
    format: "Strategy",
    audience: "Customer",
    complexity: 3,
    preview: "pillars6",
    bestFor: "Account planning, strategic priorities, customer challenges, executive alignment",
    url: "https://docs.google.com/presentation/d/1VXqeCe-WBObs9i0y5lVx1UhnrArvgGyn-_LHgZyKCl8/edit?slide=id.g2a25985b3d0_0_55#slide=id.g2a25985b3d0_0_55",
    tags: ["Account Plan", "Priorities", "Challenge"],
    keywords: ["account strategic priorities", "strategic priorities", "account plan", "account planning", "customer priorities", "business priorities", "problem", "problems", "challenge", "challenges", "crack", "crack slide", "gtm", "go to market", "strategy", "operating plan", "customer plan", "executive alignment"],
  },
  {
    id: "proven-success-three-stories",
    name: "Proven Success Slide",
    description: "Show three customer stories or proof points to demonstrate success and credibility.",
    intent: "Persuade",
    format: "Customer Story",
    audience: "Customer",
    complexity: 2,
    preview: "imagecards",
    bestFor: "Customer proof, success stories, references, three proof points, case studies",
    url: "https://docs.google.com/presentation/d/1VXqeCe-WBObs9i0y5lVx1UhnrArvgGyn-_LHgZyKCl8/edit?slide=id.g2a25985b3d0_0_1104#slide=id.g2a25985b3d0_0_1104",
    tags: ["Proven Success", "Customer Story", "Proof"],
    keywords: ["proven success", "customer stories", "3 customer stories", "three customer stories", "proof points", "customer proof", "case study", "case studies", "references", "success", "testimonial", "outcomes", "business value", "gtm", "sales proof", "problem", "challenge"],
  },
  {
    id: "partnership-team-slide",
    name: "Partnership Team Slide",
    description: "Introduce the partnership team, account team, or joint working group for a customer engagement.",
    intent: "Facilitate",
    format: "Team",
    audience: "Customer",
    complexity: 2,
    preview: "headshots",
    bestFor: "Partnership teams, account teams, joint teams, customer workshops, introductions",
    url: "https://docs.google.com/presentation/d/1VXqeCe-WBObs9i0y5lVx1UhnrArvgGyn-_LHgZyKCl8/edit?slide=id.g13fab1220fa_0_16#slide=id.g13fab1220fa_0_16",
    tags: ["Partnership Team", "Account Team", "People"],
    keywords: ["partnership team", "partner team", "account team", "joint team", "customer team", "salesforce team", "people", "headshots", "introductions", "workshop team", "executive briefing", "stakeholders", "relationship", "customer engagement"],
  },
  {
    id: "co-branded-exxon-example",
    name: "Co-Branded Template: Exxon Example",
    description: "Use an example of a co-branded customer deck with Salesforce and customer branding together.",
    intent: "Persuade",
    format: "Co-Branded",
    audience: "Customer",
    complexity: 2,
    preview: "cobrand",
    bestFor: "Customer-specific decks, co-branded presentations, executive meetings, partner storytelling",
    url: "https://docs.google.com/presentation/d/1ZdhWlJ1mswYHTQdxD4lpMd3N9kl5VvWLv3QVBhNxoS8/edit?slide=id.g39e59343945_7_1024#slide=id.g39e59343945_7_1024",
    tags: ["Co-Branded", "Customer", "Example"],
    keywords: ["co-branded", "cobranded", "exxon", "customer example", "customer deck", "partner", "joint", "logo", "brand", "template", "customer-specific", "executive meeting", "gtm", "account plan"],
  },
  {
    id: "crack-slide",
    name: "Crack Slide",
    description: "Visualize a crack, gap, problem, or challenge that needs to be solved.",
    intent: "Persuade",
    format: "Problem",
    audience: "Executive",
    complexity: 2,
    preview: "statement",
    bestFor: "Problem statements, challenge framing, gaps, urgency, why-change narratives",
    url: "https://docs.google.com/presentation/d/1TTzWdDDBz6_Kpas_ZIL3N1Q2bhaYTXjt4Wxg00NaRJc/edit?slide=id.g3e2ce726e97_516_29#slide=id.g3e2ce726e97_516_29",
    tags: ["Crack", "Problem", "Challenge"],
    keywords: ["crack", "crack slide", "problem", "problems", "challenge", "challenges", "gap", "pain point", "pain points", "issue", "issues", "friction", "risk", "risks", "why change", "burning platform", "urgency", "broken", "break", "fracture"],
  },
  {
    id: "thank-you-slide",
    name: "Thank You Slide",
    description: "Close a presentation with a polished thank you moment and room for next steps or contact details.",
    intent: "Facilitate",
    format: "Closing",
    audience: "Team",
    complexity: 1,
    preview: "statement",
    bestFor: "Closing slides, final slides, thank you moments, contact information, next steps",
    url: "https://docs.google.com/presentation/d/1TTzWdDDBz6_Kpas_ZIL3N1Q2bhaYTXjt4Wxg00NaRJc/edit?slide=id.g3e2ce726e97_512_0#slide=id.g3e2ce726e97_512_0",
    tags: ["Thank You", "Closing", "Next Steps"],
    keywords: ["thank you", "thank-you", "thanks", "closing", "close", "final slide", "end slide", "wrap up", "contact", "contact info", "questions", "next steps", "follow up", "appreciation", "presentation ending", "outro"],
  },
];

const state = {
  query: "",
  intent: "All",
  format: "All",
  audience: "All",
  sort: "relevance",
  visibleCount: 12,
  selectedId: templates[0].id,
};

const examples = ["customer story", "GTM launch", "analytics chart", "crack slide", "funnel"];
const trendingTemplateIds = [
  "customer-story-keynote",
  "keynote-showflow-slide",
  "venn-slidesgo",
  "product-announcement-slide",
  "demo-storyboard-slide",
];

const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const templateGrid = document.querySelector("#templateGrid");
const resultsTitle = document.querySelector("#resultsTitle");
const detailContent = document.querySelector("#detailContent");
const emptyState = document.querySelector("#emptyState");
const trendingTemplates = document.querySelector("#trendingTemplates");
const loadMoreButton = document.querySelector("#loadMoreButton");
let searchTrackingTimer;

function trackEvent(name, props = {}) {
  if (typeof window.plausible !== "function") return;
  window.plausible(name, { props });
}

function normalizedQuery() {
  return state.query.trim().toLowerCase();
}

function trackSearch(matches) {
  const query = normalizedQuery();
  if (!query) return;

  trackEvent("Search", {
    query,
    results: matches.length,
  });

  if (matches.length === 0) {
    trackEvent("No Results Search", { query });
  }
}

function scheduleSearchTracking(matches) {
  window.clearTimeout(searchTrackingTimer);
  searchTrackingTimer = window.setTimeout(() => trackSearch(matches), 700);
}

function uniqueValues(key) {
  return ["All", ...new Set(templates.map((template) => template[key]))];
}

function renderChips(containerId, key) {
  const container = document.querySelector(containerId);
  container.innerHTML = uniqueValues(key)
    .map(
      (value) =>
        `<button class="chip" type="button" data-key="${key}" data-value="${value}" aria-pressed="${state[key] === value}">${value}</button>`,
    )
    .join("");
}

function scoreTemplate(template) {
  const query = state.query.trim().toLowerCase();
  let score = 0;

  if (!query) return 1;

  const haystack = [
    template.name,
    template.description,
    template.intent,
    template.format,
    template.audience,
    template.bestFor,
    ...template.tags,
    ...template.keywords,
  ]
    .join(" ")
    .toLowerCase();

  for (const term of query.split(/\s+/)) {
    if (template.name.toLowerCase().includes(term)) score += 5;
    if (template.keywords.some((keyword) => keyword.includes(term))) score += 4;
    if (haystack.includes(term)) score += 2;
  }

  return score;
}

function getMatches() {
  const matches = templates
    .map((template) => ({ ...template, score: scoreTemplate(template) }))
    .filter((template) => {
      const hasSearchMatch = !state.query || template.score > 0;
      const matchesIntent = state.intent === "All" || template.intent === state.intent;
      const matchesFormat = state.format === "All" || template.format === state.format;
      const matchesAudience = state.audience === "All" || template.audience === state.audience;
      return hasSearchMatch && matchesIntent && matchesFormat && matchesAudience;
    });

  return matches.sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "complexity") return a.complexity - b.complexity || b.score - a.score;
    return b.score - a.score || a.complexity - b.complexity;
  });
}

function previewMarkup(type) {
  if (type === "timeline") return `<div class="rail"><span></span><span></span><span></span><span></span></div>`;
  if (type === "matrix") return `<div class="quad"><span></span><span></span><span></span><span></span></div>`;
  if (type === "chart") return `<div class="bars"><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span></div>`;
  if (type === "process") return `<div class="steps"><span class="step"></span><span class="step"></span><span class="step"></span><span class="step"></span></div>`;
  if (type === "columns4") return `<div class="columns columns-4"><span></span><span></span><span></span><span></span></div>`;
  if (type === "columns3") return `<div class="columns columns-3"><span></span><span></span><span></span></div>`;
  if (type === "table") return `<div class="table-preview"><span></span><span></span><span></span><span></span><span></span><span></span></div>`;
  if (type === "twosection") return `<div class="two-section"><span></span><span></span></div>`;
  if (type === "fromto") return `<div class="from-to"><span>From</span><b></b><span>To</span></div>`;
  if (type === "imagecards") return `<div class="image-cards"><span></span><span></span><span></span></div>`;
  if (type === "cobrand") return `<div class="cobrand-preview"><span></span><b></b><span></span></div>`;
  if (type === "portrait") return `<div class="portrait-preview"><span></span><span></span><span></span></div>`;
  if (type === "statement") return `<div class="statement-preview"><span></span><span></span></div>`;
  if (type === "vmom") return `<div class="vmom-preview"><span>V</span><span>V</span><span>M</span><span>O</span><span>M</span></div>`;
  if (type === "qa") return `<div class="qa-preview"><span>Q&amp;A</span></div>`;
  if (type === "playbook") return `<div class="playbook-preview"><span></span><span></span><span></span></div>`;
  if (type === "story") return `<div class="story-preview"><span></span><b></b><i></i></div>`;
  if (type === "longform") return `<div class="longform-preview"><span></span><span></span><span></span><span></span><b></b></div>`;
  if (type === "circlepillars") return `<div class="circle-pillars"><span></span><span></span><span></span></div>`;
  if (type === "circlecollage") return `<div class="circle-collage"><b></b><span></span><span></span><span></span></div>`;
  if (type === "kpi3") return `<div class="kpi-preview"><span>42%</span><span>3x</span><span>18M</span></div>`;
  if (type === "pillars6") return `<div class="pillars-six"><span></span><span></span><span></span><span></span><span></span><span></span></div>`;
  if (type === "squares6") return `<div class="squares-six"><span></span><span></span><span></span><span></span><span></span><span></span></div>`;
  if (type === "announcement") return `<div class="announcement-preview"><span></span><b></b><i></i></div>`;
  if (type === "showflow") return `<div class="showflow-preview"><span></span><span></span><span></span><span></span></div>`;
  if (type === "takeaways") return `<div class="takeaways-preview"><span>1</span><span>2</span><span>3</span></div>`;
  if (type === "storyboard") return `<div class="storyboard-preview"><span></span><span></span><span></span><span></span></div>`;
  if (type === "newspaper") return `<div class="newspaper-preview"><b></b><span></span><span></span><span></span></div>`;
  if (type === "boxes4") return `<div class="boxes-four"><span></span><span></span><span></span><span></span></div>`;
  if (type === "headshots") return `<div class="headshots-preview"><span></span><span></span><span></span><span></span></div>`;
  if (type === "pyramid") return `<div class="pyramid-preview"><span></span><span></span><span></span></div>`;
  if (type === "flywheel") return `<div class="flywheel-preview"><span></span><span></span><span></span></div>`;
  if (type === "venn") return `<div class="venn-preview"><span></span><span></span><span></span></div>`;
  if (type === "stepsinfo") return `<div class="steps-info"><span></span><span></span><span></span><span></span></div>`;
  if (type === "maturity") return `<div class="maturity-preview"><span></span><span></span><span></span><span></span></div>`;
  if (type === "funnel") return `<div class="funnel-preview"><span></span><span></span><span></span><span></span></div>`;
  return `<div class="stack"><span class="mini-card"></span><span class="mini-card"></span><span class="mini-card"></span></div>`;
}

function renderTemplates() {
  const matches = getMatches();
  const visibleTemplates = matches.slice(0, state.visibleCount);
  resultsTitle.textContent = state.query ? `Results for "${state.query}"` : "Recommended templates";
  emptyState.hidden = matches.length > 0;
  loadMoreButton.hidden = matches.length <= state.visibleCount;
  loadMoreButton.querySelector("span").textContent = `Load ${Math.min(12, Math.max(0, matches.length - state.visibleCount))} more`;

  templateGrid.innerHTML = visibleTemplates
    .map(
      (template) => `
        <a class="template-card ${template.id === state.selectedId ? "selected" : ""}" href="${template.url}" target="_blank" rel="noopener noreferrer" data-id="${template.id}">
          <div class="preview ${template.preview}" aria-hidden="true">${previewMarkup(template.preview)}</div>
          <div class="card-body">
            <div class="card-top">
              <h3>${template.name}</h3>
              <span class="score">${template.score > 1 ? template.score : "Match"}</span>
            </div>
            <p>${template.description}</p>
            <div class="tags">
              ${template.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
        </a>
      `,
    )
    .join("");

  if (!matches.some((template) => template.id === state.selectedId) && matches[0]) {
    state.selectedId = matches[0].id;
  }
  renderDetail();
  return matches;
}

function renderDetail() {
  const template = templates.find((item) => item.id === state.selectedId);
  if (!template) {
    detailContent.innerHTML = `<p class="detail-empty">Select a template to see when to use it.</p>`;
    return;
  }

  detailContent.innerHTML = `
    <h2 class="detail-title">${template.name}</h2>
    <p>${template.description}</p>
    <dl>
      <dt>Best for</dt><dd>${template.bestFor}</dd>
      <dt>Intent</dt><dd>${template.intent}</dd>
      <dt>Format</dt><dd>${template.format}</dd>
      <dt>Audience</dt><dd>${template.audience}</dd>
      <dt>Terms</dt><dd>${template.tags.join(", ")}</dd>
    </dl>
    <a class="open-button" href="${template.url}" target="_blank" rel="noopener noreferrer">Open in Google Slides</a>
    <button class="copy-button" type="button" id="copyButton">Copy template request</button>
  `;
}

function renderSuggestions() {
  document.querySelector("#suggestions").innerHTML = examples
    .map((example) => `<button class="suggestion" type="button" data-query="${example}">${example}</button>`)
    .join("");
}

function renderTrending() {
  trendingTemplates.innerHTML = trendingTemplateIds
    .map((id) => templates.find((template) => template.id === id))
    .filter(Boolean)
    .map(
      (template, index) => `
        <a class="trending-link" href="${template.url}" target="_blank" rel="noopener noreferrer" data-id="${template.id}">
          <span>${index + 1}</span>
          <b>${template.name}</b>
        </a>
      `,
    )
    .join("");
}

function renderAll() {
  renderChips("#intentFilters", "intent");
  renderChips("#formatFilters", "format");
  renderChips("#audienceFilters", "audience");
  renderTemplates();
}

document.addEventListener("click", async (event) => {
  const chip = event.target.closest(".chip");
  const card = event.target.closest(".template-card");
  const suggestion = event.target.closest(".suggestion");
  const trendingLink = event.target.closest(".trending-link");
  const copyButton = event.target.closest("#copyButton");
  const openButton = event.target.closest(".open-button");

  if (chip) {
    state[chip.dataset.key] = chip.dataset.value;
    state.visibleCount = 12;
    renderAll();
  }

  if (card) {
    const template = templates.find((item) => item.id === card.dataset.id);
    state.selectedId = card.dataset.id;
    if (template) {
      trackEvent("Template Opened", {
        template: template.name,
        template_id: template.id,
        format: template.format,
        query: normalizedQuery(),
      });
    }
  }

  if (suggestion) {
    state.query = suggestion.dataset.query;
    state.visibleCount = 12;
    searchInput.value = state.query;
    const matches = renderTemplates();
    trackSearch(matches);
  }

  if (trendingLink) {
    const template = templates.find((item) => item.id === trendingLink.dataset.id);
    state.selectedId = trendingLink.dataset.id;
    if (template) {
      trackEvent("Template Opened", {
        template: template.name,
        template_id: template.id,
        format: template.format,
        query: normalizedQuery(),
        source: "trending",
      });
    }
  }

  if (copyButton) {
    const template = templates.find((item) => item.id === state.selectedId);
    const text = `Please use the "${template.name}" slide template: ${template.url}`;
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Copied";
    setTimeout(() => {
      copyButton.textContent = "Copy template request";
    }, 1200);
  }

  if (openButton) {
    const template = templates.find((item) => item.id === state.selectedId);
    if (template) {
      trackEvent("Template Opened", {
        template: template.name,
        template_id: template.id,
        format: template.format,
        query: normalizedQuery(),
        source: "detail_panel",
      });
    }
  }
});

document.addEventListener("mouseover", (event) => {
  const card = event.target.closest(".template-card");
  if (!card || card.dataset.id === state.selectedId) return;
  state.selectedId = card.dataset.id;
  renderDetail();
});

document.addEventListener("focusin", (event) => {
  const card = event.target.closest(".template-card");
  if (!card || card.dataset.id === state.selectedId) return;
  state.selectedId = card.dataset.id;
  renderDetail();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  state.visibleCount = 12;
  const matches = renderTemplates();
  scheduleSearchTracking(matches);
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  state.visibleCount = 12;
  renderTemplates();
});

loadMoreButton.addEventListener("click", () => {
  state.visibleCount += 12;
  renderTemplates();
});

renderTrending();
renderSuggestions();
renderAll();
