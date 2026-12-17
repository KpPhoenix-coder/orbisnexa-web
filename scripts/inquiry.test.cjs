const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

// Single blank page with a real cross-reference table.
function resumePDF(extra = '') {
  let pdf = '%PDF-1.7\n';
  const offsets = [
    '/Type /Catalog /Pages 2 0 R ' + extra,
    '/Type /Pages /Count 1 /Kids [3 0 R]',
    '/Type /Page /Parent 2 0 R /Resources <<>> /MediaBox [0 0 200 200]',
  ].map((obj, index) => {
    const entry = String(pdf.length).padStart(10, '0') + ' 00000 n \n';
    pdf += (index + 1) + ' 0 obj\n<< ' + obj + ' >>\nendobj\n';
    return entry;
  });
  return pdf + 'xref\n0 4\n0000000000 65535 f \n' + offsets.join('') +
    'trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n' + pdf.length + '\n%%EOF';
}

// Use a fresh handler, fake server environment and in-memory mail transport per test.
function fixture(overrides = {}, result = {accepted: ['one@example.test']}, logoResponse = {ok: true, headers: new Headers({'Content-Type': 'image/png'})}) {
  const env = {
    NEXT_PUBLIC_SITE_URL: 'https://site.example.test',
    SMTP_HOST: 'smtp.example.test', SMTP_PORT: '587', SMTP_SECURE: 'false',
    SMTP_USER: 'inquiry', SMTP_PASS: 'test-only', SMTP_FROM: 'sender@example.test',
    INQUIRY_TO: 'one@example.test', ...overrides,
  };
  const messages = [];
  const logoRequests = [];
  const fetch = async (url, options) => {
    logoRequests.push({url, options});
    if (logoResponse instanceof Error) throw logoResponse;
    return logoResponse;
  };
  const mailer = {createTransport: options => ({sendMail: async message => {
    messages.push({options, message});
    if (result instanceof Error) throw result;
    return result;
  }})};
  function load(file) {
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true},
    }).outputText;
    const exports = {};
    const localRequire = name => {
      if (name === 'nodemailer') return mailer;
      if (name === 'libphonenumber-js/max') return require(name);
      if (name === 'node:crypto') return require('node:crypto');
      assert(name.startsWith('.'));
      return load(path.resolve(path.dirname(file), name + '.ts'));
    };
    // Keep the module and phone library in the same JS realm for plain-object checks.
    const execute = vm.compileFunction(code, ['exports', 'require', 'process', 'fetch', 'console'], {filename: file});
    execute(exports, localRequire, {env}, fetch, {error() {}});
    return exports;
  }
  let handler;
  let careers;
  const application = async (fields = {}, pdf = resumePDF(), headers = {}) => {
    careers ||= load(path.resolve(__dirname, '../pages/api/careers.ts')).default;
    const body = new FormData();
    for (const [key, value] of Object.entries({
      job: 'laravel-developer', name: 'QA Person', email: 'user@example.test', phone: '9876543210',
      phoneCountry: 'IN', city: 'Ahmedabad', level: 'Experienced', company: 'Company', designation: 'Developer',
      total: '3', relevant: '2.5', currentCTC: '4', expectedCTC: '5.50', notice: 'Immediate', skills: 'Laravel & PHP',
      linkedin: 'https://www.linkedin.com/in/test', portfolio: 'https://github.com/test', consent: 'yes', ...fields,
    })) body.append(key, value);
    if (pdf !== null) body.append('resume', new Blob([pdf], {type: 'application/pdf'}), 'candidate.pdf');
    const multipart = new Response(body);
    const req = require('node:stream').Readable.from([Buffer.from(await multipart.arrayBuffer())]);
    req.method = 'POST';
    req.headers = {'content-type': multipart.headers.get('content-type'), ...headers};
    const res = {setHeader() {}, status(code) {this.code = code; return this;}, end() {}, json(json) {this.body = json;}};
    await careers(req, res);
    return res;
  };
  const request = async (fields = {}, headers = {}, method = 'POST') => {
    const req = {method, headers: {'content-type': 'application/json', ...headers},
      body: {name: 'QA', email: 'user@example.test', service: 'Website Development', project: 'Review\nmy site', ...fields}};
    const res = {setHeader() {}, status(code) {this.code = code; return this;}, end() {}, json(body) {this.body = body;}};
    handler ||= load(path.resolve(__dirname, '../pages/api/inquiry.ts')).default;
    await handler(req, res);
    assert.equal(res.body?.ok === true, res.code === 200);
    return res;
  };
  const send = async (...args) => (await request(...args)).code;
  return {request, send, application, messages, logoRequests};
}

test('all invalid fields return specific guidance before any mail or logo request', async () => {
  const {request, messages, logoRequests} = fixture();
  const invalid = await request({name: '  ', email: 'name@', service: '', project: '\t  '});
  assert.equal(invalid.code, 400);
  assert.deepEqual(Object.keys(invalid.body.errors).sort(), ['email', 'name', 'project', 'service']);
  assert.equal(invalid.body.errors.email, 'Enter one valid work email address.');
  assert.match(invalid.body.errors.project, /build or improve/);
  const hiring = await request({service: 'Hire Developers', expertise: 'unknown', project: '...'});
  assert.match(hiring.body.errors.project, /role or skills/);
  assert.match(hiring.body.errors.expertise, /role or skill/);
  for (const [name, value] of [
    ['name', '12345'], ['name', 'A'.repeat(91)], ['email', 'two..dots@example.test'],
    ['email', 'user@-example.test'], ['email', 'x'.repeat(65) + '@example.test'],
    ['project', '   ...  '], ['project', 'Hello\0'], ['project', 'a'.repeat(3001)],
    ['engagement', 'Unknown'], ['service', 'Unknown'],
  ]) {
    const response = await request({[name]: value});
    assert.equal(response.code, 400);
    assert.deepEqual(Object.keys(response.body.errors), [name]);
  }
  assert.equal(messages.length, 0);
  assert.equal(logoRequests.length, 0);
});

test('international names, short requests, optional choices and exact length limits are accepted', async () => {
  const {send, messages} = fixture();
  assert.equal(await send({name: '  અલ્પા પટેલ  ', project: '  વેબસાઇટ બનાવવી છે.  ', service: 'Other'}), 200);
  assert.match(messages[0].message.text, /Name: અલ્પા પટેલ\n/);
  assert.equal(await send({name: '李', project: 'Need CRM', service: 'Hire Developers', expertise: ''}), 200);
  assert.equal(await send({name: 'É'.repeat(90), project: 'a'.repeat(3000), engagement: ''}), 200);
  assert.equal(messages.length, 3);
});

test('project and hiring emails contain the formatted international phone and a dialable link', async () => {
  const {send, messages} = fixture();
  for (const [phoneCountry, phone, formatted, service] of [
    ['IN', '098765 43210', '+91 98765 43210', 'Website Development'],
    ['GB', '+442079460958', '+44 20 7946 0958', 'Hire Developers'],
    ['US', '(202) 555-0123', '+1 202 555 0123', 'Other'],
  ]) {
    assert.equal(await send({phoneCountry, phone, service}), 200);
    const {message} = messages.at(-1);
    assert(message.text.includes('Phone: ' + formatted + '\n'));
    assert(message.html.includes('href="tel:' + formatted.replace(/\s/g, '') + '"'));
    assert(message.html.includes('>' + formatted + '</a>'));
    assert.equal(message.replyTo, 'user@example.test');
  }
});

test('phone validation rejects invalid or mismatched country codes and numbers before delivery', async () => {
  const {request, messages, logoRequests} = fixture();
  for (const [phoneCountry, phone] of [
    ['ZZ', '9876543210'], ['+91', '9876543210'], ['', '9876543210'],
    ['IN', '12345'], ['IN', '0000000000'], ['IN', '+44 20 7946 0958'],
    ['US', '+1 416 555 0123'], ['US', '2025550123456789012345'],
    ['IN', 'Call 9876543210'], ['IN', '9876543210 ext. 123'], ['IN', '9876543210\nCc: x'],
    ['IN', '98765+43210'], ['IN', '1234567890'.repeat(4)], ['GB', '020 7946 0958<script>'],
  ]) {
    const response = await request({phoneCountry, phone});
    assert.equal(response.code, 400, phoneCountry + ' ' + phone);
    assert.deepEqual(Object.keys(response.body.errors), ['phone']);
  }
  assert.equal(messages.length, 0);
  assert.equal(logoRequests.length, 0);
});

test('omitting the optional phone leaves both email versions free of empty phone rows', async () => {
  const {send, messages} = fixture();
  assert.equal(await send({phoneCountry: 'IN', phone: '   '}), 200);
  assert.doesNotMatch(messages[0].message.html, /href="tel:|>Phone</);
  assert.doesNotMatch(messages[0].message.text, /Phone:/);
});

test('only the configured inbox receives the message, with the visitor as Reply-To', async () => {
  const {send, messages} = fixture();
  assert.equal(await send({engagement: 'Dedicated Team'}), 200);
  assert.equal(messages.length, 1);
  const {options, message} = messages[0];
  assert.equal(options.requireTLS, true);
  assert.equal(message.from.address, 'sender@example.test');
  assert.equal(message.to, 'one@example.test');
  assert.deepEqual([...message.envelope.to], ['one@example.test']);
  assert.equal(message.replyTo, 'user@example.test');
  assert.match(message.text, /Dedicated Team/);
  assert.match(message.text, /Review\nmy site/);
  assert.match(message.html, /New project inquiry/);
  assert.match(message.html, /Review<br>my site/);
  assert.match(message.html, /Dedicated Team/);
  assert.match(message.html, /mailto:user@example\.test\?subject=/);
  assert.match(message.text, / IST/);
});

test('both inquiry types use a hosted logo and the same reference in the subject and footer', async () => {
  const {send, messages, logoRequests} = fixture();
  for (const service of ['Website Development', 'Hire Developers']) {
    assert.equal(await send({service}), 200);
    const {message: {html, text, subject, attachments}} = messages.at(-1);
    const id = text.match(/Reference: (ON-[A-F0-9]{8})$/)[1];
    assert.equal(subject, `OrbisNest | ${service} inquiry [${id}]`);
    assert(html.includes('?subject=' + encodeURIComponent('Re: ' + subject) + '"'));
    assert.deepEqual(text.match(/ON-[A-F0-9]{8}/g), [id]);
    assert.equal(html.match(/Reference<br><strong class="reference"[^>]*>(ON-[A-F0-9]{8})<\/strong>/)?.[1], id);
    assert.equal(attachments, undefined);
    assert.match(html, /class="wordmark"[^>]*><img src="https:\/\/site\.example\.test\/email-logo\.png"[^>]*alt="OrbisNest"/);
    assert.doesNotMatch(html, /cid:|data:image/i);
    assert(html.includes(service === 'Hire Developers' ? '>OrbisNest developer hiring form<' : '>OrbisNest website contact form<'));
    assert.doesNotMatch(html, /display:\s*none|mso-hide:|visibility:\s*hidden|max-height:\s*0/i);
    assert.equal(html.match(/<a\s/g)?.length, 1);
    assert.match(html, /href="mailto:user@example\.test\?subject=/);
    assert.doesNotMatch(html, /href="https?:/i);
  }
  assert.equal(logoRequests.length, 1);
  assert.equal(logoRequests[0].url, 'https://site.example.test/email-logo.png');
  assert.equal(logoRequests[0].options.method, 'HEAD');
});

test('an optional public logo URL works independently of the website origin', async () => {
  const {send, messages} = fixture({INQUIRY_LOGO_URL: 'https://cdn.example.test/logo.png?a=1&b=2'});
  assert.equal(await send(), 200);
  assert(messages[0].message.html.includes('src="https://cdn.example.test/logo.png?a=1&amp;b=2"'));
});

test('offline, missing, private or invalid logos fall back to the styled wordmark without blocking mail', async () => {
  for (const [url, response] of [
    ['https://site.example.test/logo.png', new Error('offline')],
    ['https://site.example.test/logo.png', {ok: false}],
    ['https://site.example.test/logo.png', {ok: true, headers: new Headers({'Content-Type': 'text/html'})}],
    ['https://localhost/logo.png'], ['http://site.example.test/logo.png'], ['invalid'],
  ]) {
    const {send, messages, logoRequests} = fixture({INQUIRY_LOGO_URL: url}, undefined, response);
    assert.equal(await send(), 200);
    const {html, attachments} = messages[0].message;
    assert.equal(attachments, undefined);
    assert.match(html, /Orbis<span [^>]*>Nest<\/span>/);
    assert.doesNotMatch(html, /<img|cid:/);
    assert.equal(logoRequests.length, response ? 1 : 0);
  }
});

test('implicit TLS and hiring role selection', async () => {
  const {send, messages} = fixture({SMTP_PORT: '465', SMTP_SECURE: 'true'});
  assert.equal(await send({service: 'Hire Developers', expertise: 'CMS & e-commerce developers'}), 200);
  assert.equal(messages[0].options.secure, true);
  assert.match(messages[0].message.text, /CMS & e-commerce developers/);
  assert.match(messages[0].message.html, /CMS &amp; e-commerce developers/);
  assert.match(messages[0].message.html, /Team requirements/);
  assert.match(messages[0].message.text, /Team size: To discuss\nEngagement model: Help me choose\nPreferred start: Flexible/);
  assert.doesNotMatch(messages[0].message.html, /Project details/);
});

test('hiring requests send all staffing choices and requirements to the configured inbox', async () => {
  const {send, messages} = fixture();
  const details = {
    service: 'Hire Developers', expertise: 'Laravel', teamSize: '2–3 people',
    engagement: 'Time and materials', preferredStart: 'Within 2 weeks',
    project: 'Work on orders & invoices.\n20 hours per week.',
  };
  assert.equal(await send(details), 200);
  assert.equal(messages.length, 1);
  const {subject, to, replyTo, html, text} = messages[0].message;
  assert.equal(to, 'one@example.test');
  assert.equal(replyTo, 'user@example.test');
  assert.match(subject, /^OrbisNest \| Hire Developers inquiry \[ON-[A-F0-9]{8}\]$/);
  for (const value of [details.expertise, details.teamSize, details.engagement, details.preferredStart]) {
    assert(text.includes(value) && html.includes(value));
  }
  assert(text.includes('Team requirements\n' + details.project));
  assert(html.includes('Work on orders &amp; invoices.<br>20 hours per week.'));
  assert.equal(await send(), 200);
  for (const body of [messages[1].message.text, messages[1].message.html]) {
    assert.doesNotMatch(body, /Role or skill|Team size|Preferred start|Team requirements/);
  }
});

test('reject unknown hiring choices and hiring fields on a project before SMTP', async () => {
  const {request, messages} = fixture();
  for (const [service, field, value] of [
    ['Hire Developers', 'preferredStart', 'Tomorrow'],
    ['Hire Developers', 'teamSize', '999'],
    ['Hire Developers', 'engagement', 'Unknown'],
    ['Website Development', 'teamSize', '1 person'],
    ['Website Development', 'preferredStart', 'Within a month'],
    ['Website Development', 'engagement', 'Time and materials'],
  ]) {
    const response = await request({service, [field]: value});
    assert.equal(response.code, 400);
    assert.deepEqual(Object.keys(response.body.errors), [field]);
  }
  assert.equal(messages.length, 0);
});

test('visitor content is escaped and line breaks are preserved in HTML', async () => {
  const {send, messages} = fixture({SMTP_FROM_NAME: 'Test website'});
  assert.equal(await send({
    name: 'A & B <admin>', email: 'lead+new@example.test',
    project: '<img src="https://example.test/tracking">\r\nSecond line', engagement: 'Time & Material',
  }), 200);
  const {html, text, from} = messages[0].message;
  assert.equal(from.name, 'Test website');
  assert.match(html, /A &amp; B &lt;admin&gt;/);
  assert.match(html, /Time &amp; Material/);
  assert.match(html, /&gt;<br>Second line/);
  assert.match(html, /mailto:lead%2Bnew@example.test/);
  assert.equal((html.match(/<img /g) || []).length, 1);
  assert(text.includes('A & B <admin>'));
});

test('MAIL_* settings use the named sender and a single private recipient', async () => {
  const {send, messages} = fixture({
    SMTP_HOST: '', MAIL_MAILER: 'smtp', MAIL_HOST: 'smtp.gmail.com', MAIL_PORT: '465',
    MAIL_USERNAME: 'sender@example.test', MAIL_PASSWORD: 'test only', MAIL_ENCRYPTION: 'ssl',
    MAIL_FROM_ADDRESS: 'sender@example.test', MAIL_FROM_NAME: 'Example team', ERROR_REPORT_EMAIL: 'inbox@example.test',
  });
  assert.equal(await send({}), 200);
  const [{options, message}] = messages;
  assert.equal(options.secure, true);
  assert.equal(options.port, 465);
  assert.equal(options.auth.pass, 'testonly');
  assert.equal(message.from.name, 'Example team');
  assert.equal(message.to, 'inbox@example.test');
  assert.deepEqual([...message.envelope.to], ['inbox@example.test']);
  assert.match(message.html, /Help me choose/);
});

test('reject invalid forms, routing fields, bots and unsupported requests before SMTP', async () => {
  const {send, messages} = fixture();
  for (const fields of [{to: 'other@example.test'}, {bcc: 'other@example.test'}, {website: 'spam'},
    {email: 'a@one.test, b@two.test'}, {email: 'a@one.test\r\nCc: b@two.test'}, {email: 'invalid'},
    {name: ' \n '}, {project: '  '}, {project: 'x'.repeat(3001)}, {service: 'Unknown'}, {project: []},
    {expertise: 'Laravel'}, {service: 'Hire Developers', expertise: 'Unknown'}, {engagement: 'Unknown'}]) {
    assert.equal(await send(fields), 400);
  }
  assert.equal(await send({}, {}, 'GET'), 405);
  assert.equal(await send({}, {'sec-fetch-site': 'cross-site'}), 403);
  assert.equal(await send({}, {'content-type': 'text/plain'}), 415);
  assert.equal(messages.length, 0);
});

test('missing credentials or multiple recipients never fall back to a public address', async () => {
  for (const env of [{INQUIRY_TO: ''}, {INQUIRY_TO: 'a@example.test,b@example.test'}, {SMTP_PASS: ''}, {SMTP_PORT: '70000'}]) {
    const {send, messages} = fixture(env);
    assert.equal(await send(), 503);
    assert.equal(messages.length, 0);
  }
});

test('provider failure or a rejected recipient cannot report success', async () => {
  for (const error of [new Error('test'), {accepted: []}]) assert.equal(await fixture({}, error).send(), 502);
});

test('limits repeated inquiries for the same address', async () => {
  const {send, messages} = fixture();
  for (let n = 0; n < 3; n++) assert.equal(await send(), 200);
  assert.equal(await send({email: 'USER@example.test'}), 429);
  assert.equal(messages.length, 3);
});

test('applications use the recruitment inbox and attach only the PDF with its reference', async () => {
  const {application, messages} = fixture({CAREERS_TO: 'jobs@example.test'});
  const result = await application({notes: 'One <script> & more'});
  assert.equal(result.code, 200);
  const {reference} = result.body;
  assert.match(reference, /^ON-JOB-[A-F0-9]{10}$/);
  const {message} = messages[0];
  assert.equal(message.replyTo, 'user@example.test');
  assert.equal(message.to, 'jobs@example.test');
  assert.deepEqual(message.envelope.to, [message.to]);
  assert(message.subject.includes('Laravel Developer | QA Person [' + reference + ']'));
  assert(message.text.includes('Relevant experience: 2.5 years'));
  assert(message.html.includes('One &lt;script&gt; &amp; more'));
  assert(message.html.includes('tel:+919876543210'));
  assert(message.html.includes('Reply to candidate'));
  assert.equal(message.attachments.length, 1);
  assert.equal(message.attachments[0].filename, reference + '.pdf');
  assert.equal(message.attachments[0].contentType, 'application/pdf');
  assert(message.attachments[0].content.toString().startsWith('%PDF'));
  assert.equal((await application({job: 'flutter-developer', level:'Fresher'})).code, 200);
  assert.match(messages[1].message.subject, /Flutter Developer/);
  assert.doesNotMatch(messages[1].message.text, /Current CTC|Total experience|Company:|Designation:/);
});

test('reject invalid roles, missing consent, experience errors and unsafe application input before delivery', async () => {
  const {application, messages} = fixture({CAREERS_TO: 'jobs@example.test'});
  for (const invalid of [
    {job: 'removed'}, {level: 'Unsure'}, {email:'test'}, {phone:''}, {phoneCountry:'US'}, {consent:''},
    {website:'bot'}, {to:'attacker@example.test'}, {expectedCTC:'0'}, {company:''}, {designation:''},
    {name:'a\r\nBcc: extra@example.test'}, {relevant:'4'}, {linkedin:'https://notlinkedin.com/name'},
    {portfolio:'javascript:alert(1)'}, {notice:''}, {skills:' '}, {city:''},
  ]) assert.equal((await application(invalid)).code, 400);
  assert.equal((await application({}, null)).code, 400);
  for (const pdf of ['not a PDF', resumePDF().replace('xref', 'oops'), resumePDF('/Encrypt 4 0 R'),
    resumePDF('/S /JavaScript'), resumePDF('/Type /EmbeddedFile')]) {
    assert.equal((await application({}, pdf)).code, 400);
  }
  assert.equal((await application({}, Buffer.alloc(3 * 1024 * 1024 + 1))).code, 400);
  assert.equal((await application({}, undefined, {'content-length':'5000000'})).code, 413);
  assert.equal((await application({}, undefined, {'sec-fetch-site':'cross-site'})).code, 403);
  assert.equal((await application({}, undefined, {'content-type':'application/json'})).code, 415);
  assert.equal(messages.length, 0);
});

test('applications fail closed for missing or multiple recipients, SMTP failure and repeated requests', async () => {
  for (const CAREERS_TO of ['', 'a@example.test,b@example.test']) {
    assert.equal((await fixture({CAREERS_TO}).application()).code, 503);
  }
  const config = {CAREERS_TO:'jobs@example.test'};
  assert.equal((await fixture(config, new Error('delivery failed')).application()).code, 502);
  const {application, messages} = fixture(config);
  for (const status of [200,200,200,429]) assert.equal((await application()).code, status);
  assert.equal(messages.length, 3);
});
