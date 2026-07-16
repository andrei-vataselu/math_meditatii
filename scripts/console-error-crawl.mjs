/**
 * Crawl all app routes and collect browser console errors/warnings.
 * Usage: node scripts/console-error-crawl.mjs [baseUrl]
 */
import { chromium } from "playwright";

const BASE = process.argv[2] || "http://localhost:3000";

const ROUTES = [
  "/",
  "/despre-mine",
  "/despre-meditatii",
  "/planuri",
  "/resurse-gratuite",
  "/recenzii",
  "/contact",
  "/subiecte-oficiale-bacalaureat",
  "/subiecte-oficiale-evaluarea-nationala",
  "/simulari-judetene-bacalaureat",
  "/simulari-judetene-evaluarea-nationala",
  "/privacy",
  "/politica-cookies",
  "/termeni-si-conditii",
  "/sitemap",
];

const IGNORE = [
  // Next.js / React DevTools noise in dev
  /Download the React DevTools/i,
  /\[HMR\]/i,
  /\[Fast Refresh\]/i,
  /Fast Refresh/i,
  /hot-reloader/i,
  /webpack/i,
  /Turbopack/i,
  // Common third-party / browser noise
  /Failed to load resource: net::ERR_BLOCKED_BY_CLIENT/i,
];

function shouldIgnore(text) {
  return IGNORE.some((re) => re.test(text));
}

async function checkRoute(browser, path) {
  const page = await browser.newPage();
  const messages = [];
  const pageErrors = [];

  page.on("console", (msg) => {
    const type = msg.type();
    if (type !== "error" && type !== "warning") return;
    const text = msg.text();
    if (shouldIgnore(text)) return;
    messages.push({ type, text });
  });

  page.on("pageerror", (err) => {
    pageErrors.push(String(err?.message || err));
  });

  page.on("requestfailed", (req) => {
    const failure = req.failure()?.errorText || "failed";
    // Ignore aborted navigations / cancelled prefetch
    if (/NS_BINDING_ABORTED|net::ERR_ABORTED/i.test(failure)) return;
    messages.push({
      type: "requestfailed",
      text: `${req.method()} ${req.url()} — ${failure}`,
    });
  });

  let status = null;
  try {
    const res = await page.goto(`${BASE}${path}`, {
      waitUntil: "networkidle",
      timeout: 45000,
    });
    status = res?.status() ?? null;
    // Give client effects a moment
    await page.waitForTimeout(800);
  } catch (err) {
    pageErrors.push(`navigation: ${err.message}`);
  }

  await page.close();

  const errors = [
    ...pageErrors.map((t) => ({ type: "pageerror", text: t })),
    ...messages.filter((m) => m.type === "error" || m.type === "pageerror"),
  ];
  const warnings = messages.filter((m) => m.type === "warning");
  const failedReqs = messages.filter((m) => m.type === "requestfailed");

  return { path, status, errors, warnings, failedReqs };
}

const browser = await chromium.launch({ headless: true });
const results = [];

for (const path of ROUTES) {
  process.stdout.write(`Checking ${path} ... `);
  const result = await checkRoute(browser, path);
  results.push(result);
  const bad =
    result.errors.length +
    result.warnings.length +
    result.failedReqs.length +
    (result.status && result.status >= 400 ? 1 : 0);
  console.log(bad === 0 && (result.status === 200 || result.status === 304) ? "PASS" : "ISSUES");
}

await browser.close();

console.log("\n=== Console error crawl report ===\n");
let failCount = 0;
for (const r of results) {
  const issues = [...r.errors, ...r.warnings, ...r.failedReqs];
  const httpBad = r.status && r.status >= 400;
  if (issues.length === 0 && !httpBad) {
    console.log(`PASS  ${r.path}  (HTTP ${r.status})`);
    continue;
  }
  failCount++;
  console.log(`FAIL  ${r.path}  (HTTP ${r.status})`);
  for (const e of r.errors) console.log(`  [error] ${e.text}`);
  for (const w of r.warnings) console.log(`  [warn]  ${w.text}`);
  for (const f of r.failedReqs) console.log(`  [net]   ${f.text}`);
  if (httpBad) console.log(`  [http]  status ${r.status}`);
}

console.log(
  `\nSummary: ${results.length - failCount}/${results.length} pages clean; ${failCount} with issues.`,
);
process.exit(failCount > 0 ? 1 : 0);
