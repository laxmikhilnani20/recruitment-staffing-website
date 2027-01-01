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
const main = file => readDist(file).match(/<main\b[^>]*>(.*?)<\/main>/s)[1];
check('buyers can move from an audience question to an estimate or an email', () => {
  for (const [file, path] of [
    ['solutions/companies', 'pricing/'],
    ['solutions/staffing-agencies', 'mailto:hello@onehrdesk.com?subject='],
    ['platform/recruit', 'platform/deploy/'],
    ['platform/deploy', 'platform/pay-and-comply/'],
    ['platform/pay-and-comply', 'platform/run-and-grow/'],
    ['platform/run-and-grow', 'pricing/'],
    ['how-it-works', 'pricing/'],
    ['about', 'updates/'],
    ['updates', 'platform/pay-and-comply/'],
  ]) {
    const href = path.startsWith('mailto:') ? path : BASE + path;
    assert(main(`${file}/index.html`).includes(`href="${href}`), `${file} missing ${path}`);
  }
  const directory = main('platform/index.html');
  const modules = [...directory.matchAll(/href="[^"]*\/platform\/[^"#]+\/#([^"]+)"/g)];
  assert(new Set(modules.map(match => match[1])).size === 12, 'expected twelve distinct module destinations');
  assert(!readDist('contact/index.html').includes('+91 00000 00000'), 'placeholder contact number is visible');
});
for (const {file} of EXPECTED_PAGES) {
  check(`content ownership: ${file}`, () => {
    const body = main(file);
    const title = body.match(/<h1[^>]*>([^<]*)<\/h1>/)?.[1].replace(/\.$/, '');
    const trail = body.match(/<nav class="breadcrumbs".*?<\/nav>/s)?.[0];
    if (trail) assert(!trail.includes(`>${title}<`), `breadcrumb repeats ${title}`);
    assert(!body.includes('Next up'), 'generic next section');
    for (const [marker, owner] of [
      ['data-storyline','how-it-works/index.html'],
      ['data-comparison','pricing/index.html'],
      ['14-day free trial','pricing/index.html'],
      ['₹10,000','pricing/index.html'],
      ['data-cycle-summary','platform/pay-and-comply/index.html'],
      ['one login','index.html'],
      ['See what it would do for your business.', 'index.html'],
    ]) {
      assert(body.includes(marker) === (file === owner), `${marker} belongs on ${owner}`);
    }
    assert(!/id="faq"|class="thread-segment|class="module-mockup/.test(body), 'duplicate detail');
  });
}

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
        const fragment = url.split('#')[1];
        if (page && fragment) assert(readDist(page.file).includes(`id="${fragment}"`), `missing target ${url}`);
        if (page) assert(existsSync(join(DIST, page.file)), `${file}: ${url} points to missing dist/${page.file}`);
      } else {
        assert(existsSync(join(DIST, rest)), `${file}: ${url} points to missing dist/${rest}`);
      }
    }
  }
});

check('cross-page links open at the top; only the module directory and same-page controls use fragments', () => {
  for (const { file } of EXPECTED_PAGES) {
    const body = main(file);
    for (const match of body.matchAll(/<a\b[^>]*\bhref="([^"]*#[^"]*)"/g)) {
      const href = match[1];
      const samePage = href.startsWith('#');
      const directoryLink = file === 'platform/index.html' && /\/platform\/[^"#]+\/#/.test(href);
      assert(samePage || directoryLink, `${file}: cross-page link uses a fragment: ${href}`);
    }
  }
});

check('primary calls to action use the marigold button style', () => {
  for (const file of [
    'platform/recruit/index.html',
    'platform/deploy/index.html',
    'platform/pay-and-comply/index.html',
    'platform/run-and-grow/index.html',
    'how-it-works/index.html',
    'solutions/companies/index.html',
    'solutions/staffing-agencies/index.html',
    'about/index.html',
  ]) {
    assert(/<nav class="container journey-end"[\s\S]*?<a class="btn btn-primary primary"/.test(main(file)), `${file} continuation is not a primary button`);
  }
  assert(main('pricing/index.html').includes('class="btn btn-primary estimate-email"'), 'pricing estimate is not a primary button');
  assert(main('contact/index.html').includes('class="btn btn-primary contact-email"'), 'contact email is not a primary button');
  assert(main('index.html').includes('class="btn btn-primary cta-action"'), 'home CTA is not a primary button');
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

check('original logo geometry is intact and its palette is used across the site', () => {
  const logo = readFileSync(join(SRC, 'components/LogoMark.astro'), 'utf8');
  for (const part of [
    'd="M16 8.5 7.5 24h17z"',
    'cx="16" cy="8.5" r="4" fill="var(--logo-purple)"',
    'cx="7.5" cy="24" r="4" fill="var(--logo-purple)"',
    'cx="24.5" cy="24" r="4" fill="var(--logo-orange)"',
    'stroke="var(--logo-line)"',
  ]) {
    assert(logo.includes(part), `logo original missing: ${part}`);
  }

  const home = main('index.html');
  assert((home.match(/data-route-tone="purple"/g) ?? []).length === 2, 'expected two purple route points');
  assert((home.match(/data-route-tone="orange"/g) ?? []).length === 1, 'expected one orange route point');

  for (const name of [
    'Footer',
    'WorkforceArt',
    'RecordPreview',
    'ThreadStory',
    'PlacementBoard',
    'SiteMap',
    'FamilyRows',
    'JourneyEnd',
    'ThreadRule',
    'RunGrowVisual',
  ]) {
    const source = readFileSync(join(SRC, `components/${name}.astro`), 'utf8');
    assert(/var\(--logo-(purple|purple-light|line|orange)\)/.test(source), `${name} has no logo palette accent`);
  }

  const header = readDist('index.html');
  assert(header.includes('class="header-brand"') && header.includes(`href="${BASE}"`), 'home links missing');
});

check('logo motion is deliberate and can be reduced', () => {
  const header = readFileSync(join(SRC, 'components/Header.astro'), 'utf8');
  for (const token of [
    'LOGO_ORBIT_DELAY = 700',
    'LOGO_EGG_DELAY = 2800',
    'onehrdesk:thread-ping',
    'data-logo-state="idle"',
    'prefers-reduced-motion: reduce',
  ]) {
    assert(header.includes(token), `logo motion missing ${token}`);
  }
  const css = readFileSync(join(SRC, 'styles/global.css'), 'utf8');
  for (const token of ['logo-orbit', 'logo-node-escape', 'logo-ripple', 'logo-footer-unfold', 'prefers-reduced-motion: no-preference']) {
    assert(css.includes(token), `logo motion style missing ${token}`);
  }
});

check('home has two audience paths and a short preview', () => {
  const html = main('index.html');
  for (const label of ['Run your whole workforce from one login.', 'data-gaze', 'First payslip', '/how-it-works/', '/solutions/companies/', '/solutions/staffing-agencies/']) {
    assert(html.includes(label), `home missing ${label}`);
  }
  assert(!html.includes('class="family-modules"'), 'directory repeated on home');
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

check('walkthrough has eight continuous steps with one identity', () => {
  const html = main('how-it-works/index.html');
  assert(html.includes('data-identity') && html.includes('Asha Rao'), 'no employee identity');
  assert((html.match(/data-walk-step=/g) ?? []).length === 8, 'expected eight steps');
  assert(!/Java developer|data-walk-next|id="gates"/.test(html), 'duplicate or conflicting journey');
});

check('pricing shows both rates, savings and commercial conditions', () => {
  const html = main('pricing/index.html').replace(/<script\b.*?<\/script>/gs, '');
  assert(/type="range"[^>]*min="1"[^>]*max="50"/.test(html), 'calculator range');
  for (const label of ['₹10,000','₹850 per employee','up to 50 employees','₹7,000','₹17,000','18% GST','14-day free trial','Annual billing','every module and every role']) {
    assert(html.split(label).length === 2, `expected one ${label}`);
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

check('directory lists all twelve modules by family', () => {
  const html = main('platform/index.html');
  assert((html.match(/class="family-modules"/g) ?? []).length === 4, 'missing family');
  let count = 0;
  for (const slug of ['recruit','deploy','pay-and-comply','run-and-grow']) {
    const product = main(`platform/${slug}/index.html`);
    assert(product.split('Illustrative interface').length === 2, `expected one disclosure on ${slug}`);
    for (const [,name] of product.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)) {
      assert(html.includes(name), `directory missing ${name}`);
      count++;
    }
  }
  assert(count === 12, `expected 12 modules, got ${count}`);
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

});

check('deploy page has 2 module blocks, onboarding and exit/F&F', () => {
  const html = readDist('platform/deploy/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'deploy should have 2 modules');
  assert(html.includes('id="contract-staffing"'), 'missing contract-staffing anchor');
  assert(html.includes('id="workforce-hrms"'), 'missing workforce-hrms anchor');
  assert(html.includes('Aadhaar') && html.includes('within 2 days'), 'documents or settlement deadline missing');
  assert(html.includes('Exit record') && html.includes('Escalation'), 'exit and F&F flow missing');

});

check('pay and comply page has 2 module blocks, statutory items and both gates', () => {
  const html = readDist('platform/pay-and-comply/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'pay-and-comply should have 2 modules');
  assert(html.includes('id="payroll-compliance"'), 'missing payroll-compliance anchor');
  assert(html.includes('id="billing-receivables"'), 'missing billing-receivables anchor');
  for (const label of ['PF', 'ESIC', 'professional tax', 'TDS', 'gratuity', 'insurance', 'minimum wages', '18% GST']) {
    assert(html.includes(label), `missing statutory item ${label}`);
  }
  assert(html.includes('Payroll stays blocked until HQ HR approves attendance'), 'payroll gate missing');
  assert(html.includes('Client pays, then salary is released'), 'disbursement gate missing');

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

});

check('solutions address different decisions', () => {
  const agency = main('solutions/staffing-agencies/index.html');
  const company = main('solutions/companies/index.html');
  assert(agency.includes('guarantee') && agency.includes(`${BASE}platform/pay-and-comply/`), 'agency terms missing');
  assert(company.includes('shift') && company.includes(`${BASE}platform/run-and-grow/`), 'company planning missing');
  assert(!company.includes('placement fee') && !agency.includes('manpower-budget'), 'audiences overlap');
});

check('about covers purpose, roadmap and scope', () => {
  const html = main('about/index.html');
  for (const label of ['Why we built', 'Design principles', 'Prototype', 'Scale', 'Biometric hardware']) {
    assert(html.includes(label), `missing ${label}`);
  }
});

check('contact leads with the email address and administration covers data separation', () => {
  const html = main('contact/index.html');
  assert(html.includes('href="mailto:hello@onehrdesk.com"'), 'contact email link missing');
  assert(html.includes('>hello@onehrdesk.com<'), 'contact email address not visible');
  assert(!html.includes('<form'), 'contact form still present');
  const admin = main('platform/run-and-grow/index.html');
  for (const role of ['Recruitment', 'Agency HR', 'Head Office HR', 'Operations', 'Finance', 'Management', 'Employees', 'Clients']) {
    assert(admin.includes(role), `missing role ${role}`);
  }
  for (const label of ['records stay separate', 'immutable audit log', 'No app download', 'access by role']) {
    assert(admin.includes(label), `missing ${label}`);
  }
});

check('unverified contact and social placeholders are not published', () => {
  for (const { file } of EXPECTED_PAGES) {
    const html = readDist(file);
    assert(!html.includes('+91 00000 00000'), `placeholder phone still in ${file}`);
    assert(!html.includes('facebook.com/onehrdesk'), `placeholder social link still in ${file}`);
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
