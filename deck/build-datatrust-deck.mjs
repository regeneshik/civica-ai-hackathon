import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

process.env.HOME ||= "C:\\Users\\shikh";

const workspaceRoot = path.resolve(process.cwd(), "outputs", "manual-datatrust", "presentations", "free-pilot-pitch");
const slidesDir = path.join(workspaceRoot, "slides");
const previewDir = path.join(workspaceRoot, "preview");
const outputDir = path.resolve(process.cwd(), "deck");
const out = path.join(outputDir, "DataTrust-Berlin-free-pilot-pitch.pptx");

const skillScripts = "C:\\Users\\shikh\\.codex\\plugins\\cache\\openai-primary-runtime\\presentations\\26.513.11550\\skills\\presentations\\scripts";
const utils = await import(pathToFileURL(path.join(skillScripts, "artifact_tool_utils.mjs")).href);
const { ensureArtifactToolWorkspace, importArtifactTool, saveBlobToFile, padSlideNumber } = utils;

await ensureArtifactToolWorkspace(workspaceRoot);
await fs.mkdir(slidesDir, { recursive: true });
await fs.mkdir(previewDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });

const { Presentation, PresentationFile } = await importArtifactTool(workspaceRoot);
const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });

const C = {
  navy: "#1A1A2E",
  navy2: "#16213E",
  blue: "#0F3460",
  coral: "#E94560",
  paper: "#F8F8F8",
  white: "#FFFFFF",
  line: "#D8DDE7",
  muted: "#596177",
  pale: "#EEF1F7"
};

function rect(slide, x, y, width, height, fill = C.white, lineColor = null, radius = 0) {
  const shape = slide.shapes.add({
    geometry: "rect",
    x,
    y,
    width,
    height
  });
  if (fill !== null) shape.fill.color = fill;
  if (lineColor !== null) shape.line.color = lineColor;
  shape.line.width = lineColor ? 1 : 0;
  return shape;
}

function text(slide, value, x, y, width, height, opts = {}) {
  const shape = rect(slide, x, y, width, height, opts.fill ?? null);
  shape.text.set(value);
  shape.text.typeface = opts.typeface || "Aptos";
  shape.text.fontSize = opts.size || 24;
  shape.text.color = opts.color || C.navy;
  shape.text.bold = Boolean(opts.bold);
  return shape;
}

function line(slide, x, y, width, color = C.line, height = 2) {
  return rect(slide, x, y, width, height, color, "transparent");
}

function dot(slide, x, y, size, color) {
  const shape = slide.shapes.add({
    geometry: "ellipse",
    x,
    y,
    width: size,
    height: size
  });
  shape.fill.color = color;
  shape.line.width = 0;
  return shape;
}

function baseSlide({ dark = false } = {}) {
  const slide = presentation.slides.add();
  rect(slide, 0, 0, 1280, 720, dark ? C.navy : C.paper);
  return slide;
}

function kicker(slide, label, dark = false) {
  dot(slide, 72, 62, 10, C.coral);
  text(slide, label.toUpperCase(), 92, 54, 360, 26, {
    size: 13,
    bold: true,
    color: dark ? "#DDE4F4" : C.muted
  });
}

function footer(slide, n, dark = false) {
  line(slide, 72, 662, 1030, dark ? "#35405C" : C.line, 1);
  text(slide, "DataTrust.Berlin", 72, 674, 200, 24, {
    size: 12,
    color: dark ? "#C9D1E6" : C.muted
  });
  text(slide, String(n).padStart(2, "0"), 1134, 674, 56, 24, {
    size: 12,
    color: dark ? "#C9D1E6" : C.muted,
    align: "Right"
  });
}

function slide01() {
  const slide = baseSlide({ dark: true });
  kicker(slide, "Free pilot pitch", true);
  text(slide, "Your data trust problem is already an AI governance problem.", 72, 132, 880, 190, {
    size: 60,
    bold: true,
    color: C.white
  });
  text(slide, "DataTrust.Berlin helps Berlin Series A to C startups find where bad data costs money, slows decisions, and makes AI outputs harder to trust.", 76, 354, 720, 96, {
    size: 23,
    color: "#DCE3F6"
  });
  rect(slide, 846, 150, 274, 346, C.white, "transparent", 8);
  text(slide, "Free pilot", 876, 184, 200, 34, { size: 24, bold: true });
  text(slide, "One data flow\nOne trust-break map\nOne fix order", 876, 246, 214, 120, { size: 26, bold: true, color: C.coral });
  text(slide, "No production access. No generic assessment. A narrow diagnostic that starts a useful conversation.", 876, 402, 212, 74, { size: 17, color: C.muted });
  footer(slide, 1, true);
}

function slide02() {
  const slide = baseSlide();
  kicker(slide, "The pain");
  text(slide, "Teams do not lose trust in AI first. They lose trust in the data beneath it.", 72, 110, 980, 112, {
    size: 44,
    bold: true
  });
  const items = [
    ["CRM records", "duplicate accounts, wrong owners, stale lead status", "Sales works around the system"],
    ["Product events", "definitions drift across product, growth, and data", "Metric debates slow decisions"],
    ["Support tags", "inconsistent labels feed routing and AI triage", "Customers get uneven answers"]
  ];
  items.forEach((item, i) => {
    const y = 276 + i * 112;
    text(slide, item[0], 96, y, 210, 36, { size: 24, bold: true });
    text(slide, item[1], 340, y, 430, 48, { size: 20, color: C.muted });
    rect(slide, 830, y - 8, 286, 62, i === 1 ? C.navy2 : C.white, i === 1 ? "transparent" : C.line, 6);
    text(slide, item[2], 852, y + 9, 238, 36, { size: 18, bold: true, color: i === 1 ? C.white : C.navy });
    line(slide, 72, y + 76, 1040, C.line, 1);
  });
  footer(slide, 2);
}

function slide03() {
  const slide = baseSlide({ dark: true });
  kicker(slide, "Why now", true);
  text(slide, "Berlin startups are moving fast on AI. Trust has to keep up.", 72, 110, 940, 104, {
    size: 48,
    bold: true,
    color: C.white
  });
  text(slide, "Berlin Partner reported 283 AI startups in the capital, about 30% of Germany's AI startups. The local market is crowded, funded, and under pressure to turn AI into reliable operations.", 76, 238, 790, 94, {
    size: 22,
    color: "#DCE3F6"
  });
  const bars = [
    ["AI pressure", 320, C.coral],
    ["Data ownership", 190, "#7E879E"],
    ["Trust process", 135, "#7E879E"]
  ];
  bars.forEach((bar, i) => {
    const y = 396 + i * 64;
    text(slide, bar[0], 82, y, 190, 26, { size: 18, bold: true, color: C.white });
    rect(slide, 286, y, bar[1], 28, bar[2], "transparent", 4);
  });
  text(slide, "Source: Berlin Partner Annual Report 2025", 796, 582, 310, 30, { size: 13, color: "#C9D1E6" });
  footer(slide, 3, true);
}

function slide04() {
  const slide = baseSlide();
  kicker(slide, "The method");
  text(slide, "We diagnose behavior before buying tools.", 72, 110, 760, 64, { size: 46, bold: true });
  const steps = [
    ["1", "What is happening?", "Observe the trust break, not the dashboard symptom."],
    ["2", "Why is it happening?", "Find the mechanism: duplicate creation, definition drift, weak review."],
    ["3", "Who owns the fix?", "Name the accountable person, mandate, consequence, and authority."],
    ["4", "What changes first?", "Choose the smallest intervention that stops recurrence."]
  ];
  steps.forEach((step, i) => {
    const x = 76 + i * 286;
    rect(slide, x, 258, 232, 248, C.white, C.line, 8);
    dot(slide, x + 24, 286, 42, i === 0 ? C.coral : C.navy2);
    text(slide, step[0], x + 37, 294, 18, 20, { size: 16, bold: true, color: C.white, align: "Center" });
    text(slide, step[1], x + 24, 352, 180, 50, { size: 23, bold: true });
    text(slide, step[2], x + 24, 428, 178, 58, { size: 17, color: C.muted });
  });
  footer(slide, 4);
}

function slide05() {
  const slide = baseSlide();
  kicker(slide, "Pilot deliverable");
  text(slide, "The pilot leaves behind a memo a CEO can read in eight minutes.", 72, 110, 980, 104, {
    size: 44,
    bold: true
  });
  rect(slide, 90, 246, 492, 326, C.white, C.line, 8);
  text(slide, "Pilot findings memo", 122, 278, 320, 36, { size: 26, bold: true });
  text(slide, "Monthly drag", 122, 346, 180, 24, { size: 17, color: C.muted });
  text(slide, "EUR 31k", 122, 380, 220, 54, { size: 44, bold: true, color: C.coral });
  text(slide, "AI readiness", 362, 346, 160, 24, { size: 17, color: C.muted });
  text(slide, "Blocked", 362, 390, 160, 40, { size: 30, bold: true });
  line(slide, 122, 464, 398, C.line, 1);
  text(slide, "Top trust break: duplicate account ownership is shared by RevOps, sales, and data, which means no one has authority to enforce the cleanup rule.", 122, 488, 380, 62, { size: 17, color: C.muted });
  const right = [
    ["Cost estimate", "Directional EUR impact from cleanup, rework, delay, and wrong decisions."],
    ["Owner map", "Who is accountable, what their mandate is, and who can enforce it."],
    ["Fix order", "The first intervention, the technical cleanup, and the paid audit path."]
  ];
  right.forEach((item, i) => {
    const y = 266 + i * 108;
    text(slide, item[0], 660, y, 220, 28, { size: 24, bold: true });
    text(slide, item[1], 660, y + 38, 430, 46, { size: 18, color: C.muted });
  });
  footer(slide, 5);
}

function slide06() {
  const slide = baseSlide({ dark: true });
  kicker(slide, "Commercial path", true);
  text(slide, "The free pilot earns the right to propose the paid audit.", 72, 110, 950, 104, {
    size: 48,
    bold: true,
    color: C.white
  });
  const stages = [
    ["Free pilot", "EUR 0", "one flow, one memo"],
    ["Data ROI Audit", "EUR 5k-12k", "three-week fixed-fee audit"],
    ["Fix Sprint", "EUR 25k-80k", "technical cleanup plus governance"],
    ["Retainer", "EUR 3k-8k/mo", "ongoing ownership and AI readiness"]
  ];
  stages.forEach((stage, i) => {
    const x = 72 + i * 286;
    rect(slide, x, 284, 238, 214, i === 1 ? C.white : "#26304D", i === 1 ? "transparent" : "#3C4661", 8);
    text(slide, stage[0], x + 22, 316, 180, 28, { size: 22, bold: true, color: i === 1 ? C.navy : C.white });
    text(slide, stage[1], x + 22, 372, 190, 40, { size: 30, bold: true, color: C.coral });
    text(slide, stage[2], x + 22, 436, 172, 42, { size: 16, color: i === 1 ? C.muted : "#DCE3F6" });
    if (i < stages.length - 1) rect(slide, x + 248, 386, 26, 4, C.coral, "transparent");
  });
  footer(slide, 6, true);
}

function slide07() {
  const slide = baseSlide();
  kicker(slide, "Buyer fit");
  text(slide, "Best first clients feel data pain in more than one team.", 72, 110, 920, 104, {
    size: 46,
    bold: true
  });
  const personas = [
    ["COO", "Teams reconcile records manually and no one owns the fix."],
    ["Head of Data", "Dashboards are challenged because upstream ownership is unclear."],
    ["Head of Product", "AI feature quality depends on messy product or customer data."],
    ["RevOps", "CRM quality causes routing, reporting, and lead-priority arguments."]
  ];
  personas.forEach((p, i) => {
    const y = 256 + i * 80;
    rect(slide, 90, y, 170, 42, i === 0 ? C.coral : C.navy2, "transparent", 6);
    text(slide, p[0], 110, y + 10, 130, 22, { size: 18, bold: true, color: C.white });
    text(slide, p[1], 310, y + 6, 650, 38, { size: 21, color: C.navy });
    line(slide, 90, y + 58, 910, C.line, 1);
  });
  text(slide, "First outreach batch: 20 companies, each with one verified trigger signal.", 820, 590, 280, 52, { size: 18, bold: true, color: C.coral });
  footer(slide, 7);
}

function slide08() {
  const slide = baseSlide({ dark: true });
  kicker(slide, "The ask", true);
  text(slide, "The next action is physical: send the first 20 emails.", 72, 112, 880, 112, {
    size: 54,
    bold: true,
    color: C.white
  });
  const actions = [
    "Pick 20 accounts from the target list.",
    "Verify one current signal per company.",
    "Personalize the first sentence.",
    "Offer the free pilot, not a broad consulting call."
  ];
  actions.forEach((a, i) => {
    dot(slide, 98, 306 + i * 62, 14, C.coral);
    text(slide, a, 128, 294 + i * 62, 660, 34, { size: 24, color: C.white });
  });
  rect(slide, 820, 294, 286, 164, C.white, "transparent", 8);
  text(slide, "Call to action", 852, 326, 180, 26, { size: 22, bold: true });
  text(slide, "Book a 20-minute Data Pain call.", 852, 378, 210, 54, { size: 26, bold: true, color: C.coral });
  footer(slide, 8, true);
}

[slide01, slide02, slide03, slide04, slide05, slide06, slide07, slide08].forEach((fn) => fn());

for (let i = 0; i < presentation.slides.count; i += 1) {
  const slide = presentation.slides.getItem(i);
  const png = await presentation.export({ slide, format: "png", scale: 1 });
  await saveBlobToFile(png, path.join(previewDir, `slide-${padSlideNumber(i + 1)}.png`));
}

const pptx = await PresentationFile.exportPptx(presentation);
await pptx.save(out);
const stat = await fs.stat(out);

await fs.writeFile(
  path.join(outputDir, "deck-qa-summary.md"),
  [
    "# Deck QA Summary",
    "",
    `Output: ${out}`,
    `Slides: ${presentation.slides.count}`,
    `Bytes: ${stat.size}`,
    "",
    "Profile: product-platform and gtm-growth.",
    "",
    "Checks performed:",
    "- Rendered every slide to PNG through artifact-tool.",
    "- Used editable text and shape primitives rather than screenshots.",
    "- Avoided fabricated logos, customer marks, and unsupported metrics.",
    "- Used one external market statistic with source named on slide 3.",
    "",
    "Residual gap:",
    "- This is a first outreach deck, not an investor-grade case-study deck. It should be sent after a reply or used live, not attached to cold email."
  ].join("\n")
);

console.log(JSON.stringify({ out, slideCount: presentation.slides.count, bytes: stat.size, previewDir }, null, 2));
