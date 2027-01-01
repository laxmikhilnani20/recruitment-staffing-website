import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const SRC = join(ROOT, 'src');
const BASE = '/recruitment-staffing-website/';
const SITE = 'https://laxmikhilnani20.github.io';

// Every page gets an entry here as it is built. Titles are the raw HTML text
// inside <title>, so & is written as &amp;.
const EXPECTED_PAGES = [
  { path: '/', file: 'index.html', title: 'OneHRDesk | Recruitment &amp; Staffing Platform' },
  { path: '/about/', file: 'about/index.html', title: 'About Us | OneHRDesk' },
  { path: '/contact/', file: 'contact/index.html', title: 'Contact | OneHRDesk' },
  { path: '/platform/', file: 'platform/index.html', title: 'Platform | OneHRDesk' },
  { path: '/platform/recruit/', file: 'platform/recruit/index.html', title: 'Recruit | OneHRDesk' },
  { path: '/platform/deploy/', file: 'platform/deploy/index.html', title: 'Deploy | OneHRDesk' },
  { path: '/platform/pay-and-comply/', file: 'platform/pay-and-comply/index.html', title: 'Pay &amp; comply | OneHRDesk' },
  { path: '/platform/run-and-grow/', file: 'platform/run-and-grow/index.html', title: 'Run &amp; grow | OneHRDesk' },
  { path: '/how-it-works/', file: 'how-it-works/index.html', title: 'How it works | OneHRDesk' },
  { path: '/solutions/staffing-agencies/', file: 'solutions/staffing-agencies/index.html', title: 'For staffing agencies | OneHRDesk' },
  { path: '/solutions/companies/', file: 'solutions/companies/index.html', title: 'For companies | OneHRDesk' },
  { path: '/pricing/', file: 'pricing/index.html', title: 'Pricing | OneHRDesk' },
  { path: '/updates/', file: 'updates/index.html', title: 'Updates | OneHRDesk' },
];

const failures = [];

function check(name, fn) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const readDist = (file) => readFileSync(join(DIST, file), 'utf8');

const listFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name)) : [join(dir, entry.name)],
  );

for (const page of EXPECTED_PAGES) {
  check(`page ${page.path} exists with its title`, () => {
    assert(existsSync(join(DIST, page.file)), `missing dist/${page.file}`);
    assert(readDist(page.file).includes(`<title>${page.title}</title>`), `title mismatch in dist/${page.file}`);
  });

  check(`page ${page.path} has Open Graph tags`, () => {
    const html = readDist(page.file);
    assert(html.includes('property="og:title"'), 'og:title missing');
    assert(html.includes('property="og:description"'), 'og:description missing');
    assert(html.includes('name="twitter:card"'), 'twitter:card missing');
  });
}

check('sitemap.xml lists every expected page under the base path', () => {
  const sitemap = readDist('sitemap.xml');
  for (const page of EXPECTED_PAGES) {
    const loc = `<loc>${SITE}${BASE}${page.path.replace(/^\//, '')}</loc>`;
    assert(sitemap.includes(loc), `missing ${loc}`);
  }
});

const KNOWN_ROUTES = new Set([
  '/',
  '/platform/',
  '/platform/recruit/',
  '/platform/deploy/',
  '/platform/pay-and-comply/',
  '/platform/run-and-grow/',
  '/how-it-works/',
  '/solutions/staffing-agencies/',
  '/solutions/companies/',
  '/pricing/',
  '/about/',
  '/contact/',
  '/updates/',
]);

check('404 page exists, has its title and links to the home page', () => {
  assert(existsSync(join(DIST, '404.html')), 'missing dist/404.html');
  const html = readDist('404.html');
  assert(html.includes('<title>Page not found | OneHRDesk</title>'), '404 title missing');
  assert(html.includes(`href="${BASE}"`), '404 page has no link to the base root');
});

check('404 page uses the page hero and thread rule', () => {
  const html = readDist('404.html');
  assert(html.includes('page-hero'), '404 does not use PageHero');
  assert(html.includes('thread-rule'), '404 has no thread rule');
});

check('CTA band uses the two-audience heading', () => {
  const html = readDist('index.html');
  assert(html.includes('See what it would do for your business.'), 'new CTA heading missing');
  assert(!html.includes('See what it would do for your agency.'), 'old CTA heading still present');
});

check('every internal href and src points at a known route or an existing file under the base path', () => {
  for (const file of listFiles(DIST).filter((file) => file.endsWith('.html'))) {
    const html = readFileSync(file, 'utf8');
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = match[1];
      if (/^(https?:|mailto:|tel:|#)/.test(url)) continue;
      assert(url.startsWith(BASE), `${file}: ${url} is outside ${BASE}`);
      const rest = url.slice(BASE.length).split(/[?#]/)[0];
      if (rest === '' || rest.endsWith('/')) {
        const route = `/${rest}`;
        assert(KNOWN_ROUTES.has(route), `${file}: ${url} is not a known route`);
        const page = EXPECTED_PAGES.find((item) => item.path === route);
        if (page) assert(existsSync(join(DIST, page.file)), `${file}: ${url} points to missing dist/${page.file}`);
      } else {
        assert(existsSync(join(DIST, rest)), `${file}: ${url} points to missing dist/${rest}`);
      }
    }
  }
});

check('header has the full navigation, dropdowns, mobile sheet and CTA', () => {
  const html = readDist('index.html');
  assert(html.includes('aria-label="Main"'), 'main nav label missing');
  const hrefs = [
    '',
    'platform/',
    'platform/recruit/',
    'platform/deploy/',
    'platform/pay-and-comply/',
    'platform/run-and-grow/',
    'solutions/staffing-agencies/',
    'solutions/companies/',
    'how-it-works/',
    'pricing/',
    'about/',
    'contact/',
  ];
  for (const href of hrefs) {
    assert(html.includes(`href="${BASE}${href}"`), `missing header link ${BASE}${href}`);
  }
  assert(html.includes('class="nav-dropdown"'), 'no nav dropdown');
  assert(html.includes('class="mobile-nav"'), 'no mobile nav');
  assert(html.includes('>Get in touch<'), 'header CTA label missing');
});

check('footer has the three link groups and contact details', () => {
  const html = readDist('index.html');
  for (const label of ['Platform', 'Solutions', 'Company']) {
    assert(html.includes(`>${label}<`), `footer group ${label} missing`);
  }
  assert(html.includes('hello@onehrdesk.com'), 'footer email missing');
  assert(html.includes(`href="${BASE}updates/"`), 'footer Updates link missing');
});

check('source guards: motion tokens, no literal colours, no gradients', () => {
  for (const file of listFiles(SRC)) {
    const text = readFileSync(file, 'utf8');
    assert(!text.includes('transition: all'), `transition: all in ${file}`);
    assert(!text.includes('var(--dur)'), `var(--dur) in ${file}`);
    assert(!/animation:\s*rise\s+\d/.test(text), `hardcoded rise duration in ${file}`);
    assert(!text.includes('gradient('), `gradient in ${file}`);
    if (file.endsWith('.css') || file.endsWith('.astro')) {
      if (file.endsWith('/global.css')) continue;
      const withoutThemeColor = text.replace(/<meta name="theme-color" content="#F7F4EC"\s*\/?>/, '');
      assert(!/#[0-9a-fA-F]{3,8}\b/.test(withoutThemeColor), `literal hex colour in ${file}`);
    }
  }
});

check('home page has the pitch content', () => {
  const html = readDist('index.html');
  assert(html.includes('Run your whole workforce from one login.'), 'home headline missing');
  assert(!html.includes('Run your whole staffing business from one login.'), 'old home headline still on home');
  for (const stage of ['Requirement', 'Candidate', 'Employee', 'Deployed', 'Attendance', 'Payslip', 'Invoice', 'Margin']) {
    assert(html.includes(stage), `home missing stage ${stage}`);
  }
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `home missing family ${family}`);
  }
  assert((html.match(/data-thread-node=/g) ?? []).length === 8, 'home should have 8 thread nodes');
  assert(html.includes('data-thread-story'), 'thread story missing');
  assert(html.includes('Twelve modules, one login.'), 'twelve modules heading missing');
  assert(html.includes('₹10,000') && html.includes('₹850'), 'pricing preview missing');
  assert(html.includes('No submission without the checklist'), 'gate missing');
  assert(
    html.includes('See the whole journey') && html.includes(`href="${BASE}how-it-works/"`),
    'see the whole journey link missing',
  );
});

check('journey is compact and shows progress without scroll triggers', () => {
  const html = readDist('index.html');
  assert(!html.includes('data-thread-trigger='), 'empty scroll triggers still present');
  assert(html.includes('01 / 08'), 'initial progress missing');
  assert(html.includes('thread-notes'), 'script-free journey missing');
});

check('illustrated landing and interior pages', () => {
  for (const {file} of EXPECTED_PAGES) {
    assert(readDist(file).includes('data-artwork'), `missing artwork on ${file}`);
  }
});

check('navigation shows active parent sections', () => {
  for (const {file} of EXPECTED_PAGES.filter(p => /^\/(platform|solutions)\//.test(p.path))) {
    assert(readDist(file).includes('data-current-section'), `missing section state on ${file}`);
  }
});

check('payroll cycle has six selectable checkpoints and visible dates', () => {
  const html = readDist('platform/pay-and-comply/index.html');
  assert((html.match(/data-checkpoint=/g) ?? []).length === 6, 'missing cycle controls');
  assert(html.includes('22→21'), 'cycle dates missing');
});

check('thread story has no hover selection', () => {
  const source = readFileSync(join(SRC, 'components/ThreadStory.astro'), 'utf8');
  assert(!source.includes('mouseenter'), 'thread story selects on mouseenter');
});

check('continuous story keeps eight readable entries and a persistent identity', () => {
  const html = readDist('index.html');
  assert(html.includes('data-storyline') && html.includes('data-identity'), 'no continuous story');
  assert(readDist('how-it-works/index.html').includes('data-storyline'), 'walkthrough still paginated');
  assert(!readDist('how-it-works/index.html').includes('data-walk-next'), 'next required');
  assert(html.includes('data-gaze'), 'hero missing gaze');
});

check('monthly comparison covers one through fifty employees', () => {
  for(const file of ['index.html','pricing/index.html']){
    const html=readDist(file);
    assert(/type="range"[^>]*min="1"[^>]*max="50"/.test(html), `calculator missing on ${file}`);
    assert(html.includes('₹7,000') && html.includes('₹17,000'), '20 employee example missing');
  }
});

check('interactive product examples retain alternatives to gestures', () => {
  for (const [slug,control] of [['recruit','data-placement'],['deploy','data-site-pin'],['pay-and-comply','data-cycle-summary'],['run-and-grow','data-month']]) {
    assert(readDist(`platform/${slug}/index.html`).includes(control), `${slug} controls missing`);
  }
});

check('all updates readable on arrival', () => {
  assert(!readDist('updates/index.html').includes('<details class="whats-new-item"'), 'updates still collapsed');
});

check('platform hub lists the thread map, four families and differentiators', () => {
  const html = readDist('platform/index.html');
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `platform hub missing family ${family}`);
  }
  assert(html.includes('Why one login is enough.'), 'differentiators heading missing');
  assert(html.includes('One database, not five tools.'), 'differentiator copy missing');
  assert(html.includes('class="thread-map"'), 'thread map missing');
  assert((html.match(/data-thread-map-stage=/g) ?? []).length === 8, 'thread map should have 8 stages');
});

check('recruit page has 3 module blocks and its anchors', () => {
  const html = readDist('platform/recruit/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 3, 'recruit should have 3 modules');
  for (const anchor of ['clients-requirements', 'recruitment-ats', 'placements-fees']) {
    assert(html.includes(`id="${anchor}"`), `missing module anchor ${anchor}`);
  }
  for (const name of ['Clients &amp; requirements', 'Recruitment (ATS)', 'Placements &amp; fees']) {
    assert(html.includes(name), `missing module name ${name}`);
  }
  assert(html.includes('Illustrative interface'), 'mockup caption missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 3, 'every recruit mockup needs the caption');
});

check('deploy page has 2 module blocks, the 22 → 21 cycle and exit/F&F', () => {
  const html = readDist('platform/deploy/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'deploy should have 2 modules');
  assert(html.includes('id="contract-staffing"'), 'missing contract-staffing anchor');
  assert(html.includes('id="workforce-hrms"'), 'missing workforce-hrms anchor');
  assert(html.includes('22 → 21'), '22 → 21 cycle missing');
  assert(html.includes('Exit record') && html.includes('Escalation'), 'exit and F&F flow missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 2, 'deploy mockups need the caption');
});

check('pay and comply page has 2 module blocks, statutory items and both gates', () => {
  const html = readDist('platform/pay-and-comply/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'pay-and-comply should have 2 modules');
  assert(html.includes('id="payroll-compliance"'), 'missing payroll-compliance anchor');
  assert(html.includes('id="billing-receivables"'), 'missing billing-receivables anchor');
  for (const label of ['PF', 'ESIC', 'Professional tax', 'TDS', 'Gratuity', 'Insurance', 'Minimum wages', '18% GST']) {
    assert(html.includes(label), `missing statutory item ${label}`);
  }
  assert(html.includes('No payroll without HQ-approved attendance'), 'payroll gate missing');
  assert(html.includes('No salary before the client pays'), 'disbursement gate missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 2, 'pay and comply mockups need the caption');
});

check('run and grow page has 5 module blocks and the command view', () => {
  const html = readDist('platform/run-and-grow/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 5, 'run-and-grow should have 5 modules');
  for (const anchor of ['portals', 'analytics-mis', 'attrition-data', 'manpower-budget', 'white-label-admin']) {
    assert(html.includes(`id="${anchor}"`), `missing module anchor ${anchor}`);
  }
  for (const name of ['Portals', 'Analytics &amp; MIS', 'Attrition data', 'Manpower budget', 'White-label &amp; admin']) {
    assert(html.includes(name), `missing module name ${name}`);
  }
  assert(html.includes('command-view'), 'command view missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 5, 'run and grow mockups need the caption');
});

check('how it works page has the 8 steps, gates, easy points and 8 roles', () => {
  const html = readDist('how-it-works/index.html');
  assert(html.includes('Follow one candidate.'), 'how it works headline missing');
  assert((html.match(/data-walk-step=/g) ?? []).length === 8, 'expected 8 walkthrough steps');
  assert(html.includes('id="gates"'), 'gates anchor missing');
  assert(html.includes('No payroll without HQ-approved attendance'), 'gates missing');
  assert((html.match(/data-role-description/g) ?? []).length === 8, 'expected 8 readable role descriptions');
  for (const point of [
    'One login for every role.',
    'Duplicate-proof: one candidate, one employee record.',
    'Every change is logged: who, when, what changed.',
  ]) {
    assert(html.includes(point), `easy point missing: ${point}`);
  }
});

check('staffing agencies page has the agency pitch at full depth', () => {
  const html = readDist('solutions/staffing-agencies/index.html');
  assert(html.includes('For staffing agencies.'), 'agencies headline missing');
  assert(html.includes('Run your whole staffing business from one login.'), 'original agency line missing');
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `agencies page missing family ${family}`);
  }
  assert(html.includes('22 → 21'), 'monthly cycle missing');
  for (const role of ['Recruitment Team', 'Agency HR', 'HR – Head Office', 'Operations Team', 'Finance Team', 'Management / CHRO']) {
    assert(html.includes(role), `agencies page missing role ${role}`);
  }
  assert(html.includes('Why it is different and what you control.'), 'controls heading missing');
  assert(html.includes(`${BASE}solutions/companies/`), 'cross-link to companies missing');
});

check('companies page has the company pitch at equal depth', () => {
  const html = readDist('solutions/companies/index.html');
  assert(html.includes('For companies.'), 'companies headline missing');
  for (const step of ['Hire', 'Offer', 'Onboard and verify', 'Deploy:', 'Attendance:', 'Payroll and payslip', 'Reports', 'Exit and F&amp;F']) {
    assert(html.includes(step), `companies lifecycle missing ${step}`);
  }
  for (const role of ['HR – Head Office', 'Recruitment Team', 'Operations Team', 'Finance Team', 'Management / CHRO', 'Deployed Employee']) {
    assert(html.includes(role), `companies page missing role ${role}`);
  }
  assert(html.includes('What your employees see.'), 'employee portal section missing');
  assert(html.includes('no app download'), 'employee portal note missing');
  assert(html.includes('Why it is different and what you control.'), 'controls heading missing');
  assert(html.includes(`${BASE}solutions/staffing-agencies/`), 'cross-link to agencies missing');
});

check('pricing page has both plans, the notes and the pricing FAQ', () => {
  const html = readDist('pricing/index.html');
  for (const text of [
    '₹10,000',
    '₹850',
    'Up to 50 employees on payroll',
    'Prices exclude 18% GST.',
    'Start with a 14-day free trial.',
    'Annual billing comes at a discount.',
    'How is OneHRDesk priced?',
  ]) {
    assert(html.includes(text), `pricing page missing: ${text}`);
  }
  assert(html.includes(`${BASE}contact/#faq`), 'link to the contact FAQ missing');
});

check('about page keeps its content and uses the page chrome', () => {
  const html = readDist('about/index.html');
  assert(html.includes('class="breadcrumbs"'), 'about breadcrumbs missing');
  assert(html.includes('The operating system for recruitment &amp; staffing agencies.'), 'about headline missing');
  for (const text of [
    'One thread, no re-entry.',
    'White-label: your logo, your colours, your domain.',
    'Audit everything that moves money or attendance.',
    'Prototype',
    'Scale',
    'Not a job board.',
    'Not biometric hardware.',
  ]) {
    assert(html.includes(text), `about page missing: ${text}`);
  }
});

check('contact page keeps the demo form and the organisation wording', () => {
  const html = readDist('contact/index.html');
  for (const id of ['contact-form', 'name', 'email', 'company', 'phone', 'topic', 'message', 'name-error', 'email-error', 'message-error', 'form-success']) {
    assert(html.includes(`id="${id}"`), `contact form missing id ${id}`);
  }
  assert(html.includes('id="faq"'), 'contact FAQ anchor missing');
  assert(html.includes('Every record is scoped to your organisation, with role-based access and an immutable audit log.'), 'organisation wording missing');
  assert(!html.includes('scoped to your agency'), 'old agency wording still on contact');
});

check('contact form strings are still in the built site', () => {
  const all = listFiles(DIST)
    .filter((file) => file.endsWith('.html') || file.endsWith('.js'))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');
  for (const text of [
    'Please tell us your name.',
    'Please enter your email address.',
    'Please enter a valid email address.',
    'Please write a short message.',
    'This is a demo website, so your message was not sent.',
  ]) {
    assert(all.includes(text), `contact form string missing: ${text}`);
  }
});

check('updates page lists all 8 notes under the new lede', () => {
  const html = readDist('updates/index.html');
  assert(html.includes('New in OneHRDesk: eight additions to the platform.'), 'updates lede missing');
  assert((html.match(/class="whats-new-item"/g) ?? []).length === 8, 'expected 8 update notes');
  assert(html.includes('Attendance &amp; leave, consolidated'), 'first update note missing');
  assert(html.includes('POP reminder → F&amp;F on resignation'), 'last update note missing');
});

if (failures.length) {
  console.error(`\nverify: ${failures.length} check(s) failed`);
  process.exit(1);
}

console.log('\nverify: all checks passed');
