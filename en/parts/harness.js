/* Minimal DOM stub to run app.js under Node and exercise every screen. */
const fs = require('fs');
const path = require('path');

const ROOT = '/workspace/releases/skin-guide-en-web';
const sandbox = {};

function makeEl(id) {
  return {
    id: id,
    _html: '',
    className: '',
    textContent: '',
    value: '',
    set innerHTML(v) { this._html = v; },
    get innerHTML() { return this._html; },
    addEventListener() {},
    getAttribute() { return null; },
    setAttribute() {},
    removeAttribute() {},
    focus() {}
  };
}

const app = makeEl('app');
const toast = makeEl('toast');
const tabs = ['pick', 'table', 'kit', 'log'].map(t => {
  const el = makeEl('tab-' + t);
  let attrs = { 'data-tab': t };
  el.getAttribute = k => attrs[k] || null;
  el.setAttribute = (k, v) => { attrs[k] = v; };
  el.removeAttribute = k => { delete attrs[k]; };
  el.addEventListener = () => {};
  return el;
});

const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; },
  key: i => Object.keys(store)[i],
  get length() { return Object.keys(store).length; }
};
const session = {};
global.sessionStorage = {
  getItem: k => (k in session ? session[k] : null),
  setItem: (k, v) => { session[k] = String(v); },
  removeItem: k => { delete session[k]; }
};

global.document = {
  body: { classList: { add() {}, remove() {} } },
  getElementById: id => (id === 'app' ? app : id === 'toast' ? toast : null),
  querySelectorAll: sel => (sel === '.tab' ? tabs : []),
  addEventListener() {},
  readyState: 'complete',
  hidden: false
};
global.window = {
  scrollTo() {},
  addEventListener() {},
  setInterval() {},
  get scrollY() { return 0; }
};
global.location = { hash: '', pathname: '/', search: '' };
global.history = { replaceState() {} };
global.navigator = { userAgent: 'node' };
global.crypto = {};

const dataSrc = fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8');
const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const vm = require('vm');
const ctx = vm.createContext(global);
vm.runInContext(dataSrc, ctx, { filename: 'data.js' });
vm.runInContext(appSrc, ctx, { filename: 'app.js' });

const SG = global.window.SG;
if (!SG) { console.error('SG missing'); process.exit(1); }

const results = [];
function check(name, cond, extra) {
  results.push({ name, ok: !!cond, extra: extra || '' });
}

SG.goTab('pick');
let html = app.innerHTML;
check('home renders Q1 question', html.includes('How is your skin right now?'));
check('home has 26 concern rows', (html.match(/class="opt pick-row/g) || []).length === 26,
  String((html.match(/class="opt pick-row/g) || []).length));
check('home has no PRO lock text', !/PRO/.test(html));
check('home shows red flags', html.includes('RED FLAG'));
check('home has affiliate-free footer links', html.includes('>Terms<'));

/* walk every concern: pick it, answer the first option chain, render the result */
const FLOW = global.FLOW;
const concerns = FLOW.steps.q1.options.map(o => o.id);
let rendered = 0;
const missing = [];
for (const cid of concerns) {
  SG.state.picked = [cid];
  SG.state.answers = {};
  SG.state.stage = 'q1';
  SG.state.idx = 0;
  SG.next();
  let guard = 0;
  while (SG.state.stage === 'ask' && guard++ < 10) {
    const q = SG.queue();
    const step = q[SG.state.idx];
    if (!step) break;
    const opt = FLOW.steps[step.step].options[0];
    SG.choose(step.step, opt.id);
  }
  if (SG.state.stage !== 'result') { missing.push(cid + ':no-result'); continue; }
  try {
    SG.render();
    rendered++;
    const h = app.innerHTML;
    if (!/section class="rx/.test(h)) missing.push(cid + ':no-rx');
    if (!h.includes('Home Care') && !h.includes('HOME CARE')) missing.push(cid + ':no-homecare');
    if (!h.includes('EVERY DAY')) missing.push(cid + ':no-everyday');
  } catch (e) {
    missing.push(cid + ':error ' + e.message);
  }
}
check('all 26 concerns reach a result card', rendered === 26, rendered + ' rendered; ' + missing.slice(0, 6).join(', '));

/* conflict warning screen: acne + retinol */
SG.state.picked = ['up', 'wrinkle'];
SG.state.answers = {};
SG.state.stage = 'q1';
SG.state.idx = 0;
SG.next();
let g = 0;
while (SG.state.stage === 'ask' && g++ < 12) {
  const q = SG.queue();
  const step = q[SG.state.idx];
  if (!step) break;
  /* take the second option on the wrinkle step so the result uses a retinoid family */
  const opts = FLOW.steps[step.step].options;
  const pick = (step.item === 'wrinkle' ? opts[opts.length - 1] : opts[0]);
  SG.choose(step.step, pick.id);
}
SG.render();
html = app.innerHTML;
check('combined plan renders', html.includes('Combined plan'));
check('combined plan has conflict block', html.includes('Do not apply together'), (html.match(/warn-tag\">([^<]+)/g) || []).join(' | '));

/* Amazon links everywhere */
const amz = (html.match(/href="https:\/\/www\.amazon\.com\/s\?k=/g) || []).length;
check('result links point to Amazon search', amz > 0, String(amz));
check('result has sponsored rel', html.includes('rel="noopener sponsored"'));
check('amzUrl builds a search url', SG.amzUrl('CeraVe Moisturizing Cream').startsWith('https://www.amazon.com/s?k=CeraVe%20Moisturizing'));

/* Ingredients tab */
SG.goTab('table');
html = app.innerHTML;
check('ingredients tab renders', html.includes('Ingredients') && html.includes('PART 1'));
const parts = ['PART 1','PART 2','PART 3','PART 4','PART 5','PART 6','PART 7'];
check('all seven ingredient parts present', parts.every(p => html.includes(p)));
check('ingredient tab has 54 rows', (html.match(/class="(hyd|bar|bri|ing)-i/g) || []).length === 54,
  String((html.match(/class="(hyd|bar|bri|ing)-i/g) || []).length));
check('ingredient tab lists OTC actives', html.includes('Benzoyl peroxide') && html.includes('Adapalene'));
check('ingredient tab has never-together list', html.includes('Never use together'));
check('ingredient tab has FTC note', html.includes('As an Amazon Associate'));

/* My Shelf */
SG.goTab('kit');
html = app.innerHTML;
check('My Shelf renders without a lock', html.includes('My Shelf') && html.includes('OTC actives'));
SG.kit.toggle('bha-toner');
SG.kit.toggle('retinol');
SG.render();
html = app.innerHTML;
check('My Shelf warns about BHA + retinol', html.includes('Do not apply together') || html.includes('Never use together'));

/* My Log */
SG.goTab('log');
html = app.innerHTML;
check('My Log renders calendar', html.includes('Log calendar') || html.includes('cal-grid'));
check('My Log has routine groups', html.includes('morning routine') && html.includes('Everyday home care'));
SG.saveToday({ states: ['blackhead', 'mark'] });
SG.render();
html = app.innerHTML;
check('saved record appears in My Log', html.includes('Congestion') || html.includes('Brown marks'));
check('no Hangul anywhere in My Log', !/[\uac00-\ud7a3]/.test(html));

/* legal screens */
SG.state.legal = 'terms'; SG.render();
check('Terms renders', app.innerHTML.includes('Terms of Use'));
SG.state.legal = 'privacy'; SG.render();
check('Privacy renders', app.innerHTML.includes('Privacy Policy'));
SG.state.legal = 'disclaimer'; SG.render();
check('Disclaimer renders', app.innerHTML.includes('As an Amazon Associate'));
SG.state.legal = '';

let fails = results.filter(r => !r.ok);
results.forEach(r => console.log((r.ok ? 'PASS' : 'FAIL') + '  ' + r.name + (r.extra ? '  [' + r.extra + ']' : '')));
console.log('\n' + (results.length - fails.length) + '/' + results.length + ' passed');
process.exit(fails.length ? 1 : 0);
