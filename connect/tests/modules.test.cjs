const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('./helpers/model.cjs');

test('actual script order initializes v2 records and preserves a persisted conversation', () => {
  const first = model();
  first.run(
    "state.messages.push({id:'retained',channel:'general',author:'me',text:'Test only',at:new Date().toISOString()});persist();",
  );
  const second = model(first.store.get('kel-connect-public-demo-v2'));
  assert.equal(second.run("state.messages.filter(m=>m.id==='retained').length"), 1);
  assert.equal(second.run('state.version'), 2);
});

test('private conversation visibility follows demo membership, not an authentication claim', () => {
  const { run } = model();
  run(
    "state.channels.push({id:'restricted',kind:'group',private:true,members:['me']});state.demoActor='me';",
  );
  assert.equal(run("visibleChannels().some(c=>c.id==='restricted')"), true);
  run("state.demoActor='darren'");
  assert.equal(run("visibleChannels().some(c=>c.id==='restricted')"), false);
});

test('attachment queue rejects unsupported types, individual oversize and the sixth file', () => {
  const { run } = model();
  run(
    "addSelectedAttachments([{name:'page.html',size:10},{name:'large.pdf',size:ATTACHMENT_MAX_BYTES+1}]);",
  );
  assert.equal(run('attachmentQueue.length'), 0);
  run("addSelectedAttachments(Array.from({length:6},(_,i)=>({name:i+'.txt',size:10})))");
  assert.equal(run('attachmentQueue.length'), 5);
});

test('attachment queue enforces combined bytes and safely escapes filenames', () => {
  const { run } = model();
  run(
    "addSelectedAttachments([{name:'a.pdf',size:10*1024*1024},{name:'b.pdf',size:10*1024*1024},{name:'c.pdf',size:6*1024*1024}]);",
  );
  assert.equal(run('attachmentQueue.length'), 2);
  const markup = run(
    'renderAttachmentCards([{id:"sample",name:"<script>alert(1)</script>.txt",size:1,kind:"document"}])',
  );
  assert.ok(!markup.includes('<script>'));
  assert.ok(markup.includes('&lt;script&gt;'));
});

test('hourly Outlook conversion follows Edmonton winter and summer offsets', () => {
  const { run } = model();
  assert.equal(run("utcForWorkTime('2025-01-08','09:00')"), '20250108T160000Z');
  assert.equal(run("utcForWorkTime('2025-07-08','09:00')"), '20250708T150000Z');
});

test('service anniversary handles leap-day hires and inactive employees without leave grants', () => {
  const { run } = model();
  const before = run('state.bonuses.length');
  assert.equal(run("workAnniversaryYears({active:true,hireDate:'2024-02-29'},'2027-02-28')"), 3);
  assert.equal(run("workAnniversaryYears({active:false,hireDate:'2024-02-29'},'2027-02-28')"), 0);
  assert.equal(run('state.bonuses.length'), before);
});

test('informational holiday markers do not silently configure company closures', () => {
  const { run } = model();
  run('state.holidays=[]');
  assert.ok(run("albertaGeneralHoliday('2030-01-01')"));
  assert.equal(run("companyClosure('2030-01-01')"), undefined);
  assert.equal(run("workDays('2030-01-01','2030-01-01')"), 1);
});
