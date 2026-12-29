
const fs=require('node:fs'),ts=require('typescript'),vm=require('node:vm'),assert=require('node:assert/strict')
function mod(p,imports={},extra={}){const out=ts.transpileModule(fs.readFileSync(p,'utf8').replace(/import\.meta\.env/g,'({DEV:false})'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});assert.equal(out.diagnostics.length,0);let exports={};vm.runInNewContext(out.outputText,{exports,require:(id)=>{if(id in imports)return imports[id];throw Error('unexpected import '+id)},console:{error(){},warn(){},log(){}},Response,Request,FormData,fetch:()=>{throw Error('NETWORK PROHIBITED')},...extra});return exports}
const db=mod('src/lib/db.ts',{'./cloudflare-env':{getRuntimeEnvSync:()=>({})}});
function fakeDb(primary,backup){return {exec:async()=>{},prepare(q){return {bind(){return this},first:async()=>null,run:async()=>{let success=q.includes('contact_messages (id')?primary:backup;return {success,meta:{changes:success?1:0,duration:0}}}}}}}
const msg={id:'mock',name:'test',email:'test@example.invalid',category:'General',subject:'test',message:'test text',created_at:'2026-01-01'}
async function main(){for(const [p,b,expected] of [[true,false,true],[false,true,true],[false,false,false]]) assert.equal(await db.saveContactMessage(fakeDb(p,b),msg),expected);
for(const [persist,deliver,status] of [[true,true,200],[true,false,202],[false,true,200],[false,false,503]]) {
  let post=mod('src/pages/api/contact.ts',{'../../lib/db':{saveContactMessage:async()=>persist},'../../lib/cloudflare-env':{getRuntimeEnv:async()=>({DB:fakeDb(persist,false),...(deliver?{CONTACT_EMAIL:{send:async()=>{}}}:{})})}}).POST;
  const res=await post({request:new Request('https://example.invalid/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Mock Test',email:'test@example.invalid',subject:'test',message:'test message only'})}),locals:{}});
  assert.equal(res.status,status);const body=await res.json();assert.equal(body.success,status<300);if(status===503)assert.ok(!body.messageId && !body.error.includes('has been safely saved'));
}

let saved=[],sent=[];
const postValidation=mod('src/pages/api/contact.ts',{
  '../../lib/db':{saveContactMessage:async(_,msg)=>{saved.push(msg);return true}},
  '../../lib/cloudflare-env':{getRuntimeEnv:async()=>({DB:fakeDb(true,true),CONTACT_EMAIL:{send:async(msg)=>{sent.push(msg)}}})}
}).POST;
const valid={name:'Mock Test',email:'test@example.invalid',subject:'test subject',message:'first line\nsecond line',category:'General Inquiry'};
async function postJson(body){return postValidation({request:new Request('https://example.invalid/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),locals:{}})}
const invalid=[null,[],{...valid,name:{unexpected:true}},{...valid,website_url_check:4},{...valid,name:'Mock\r\nTest'},{...valid,subject:'Test\nHeader'},{...valid,category:'First\nSecond'},{...valid,calculatorSlug:'a'.repeat(151)},{...valid,calculatorName:'b'.repeat(201)}];
for(const body of invalid){let response=await postJson(body);assert.equal(response.status,400)}
assert.equal(saved.length,0);assert.equal(sent.length,0);
assert.equal((await postJson({website_url_check:'synthetic bot trap'})).status,200);
assert.equal(saved.length,0);assert.equal(sent.length,0);
assert.equal((await postJson({...valid,calculator_slug:'sample-calculator',calculator_name:'Sample Calculator'})).status,200);
assert.equal(saved[0].message,valid.message);assert.equal(saved[0].calculator_slug,'sample-calculator');
const encoded=new URLSearchParams(valid);
assert.equal((await postValidation({request:new Request('https://example.invalid/api/contact',{method:'POST',body:encoded}),locals:{}})).status,200);
const multipart=new FormData();for(const [key,value] of Object.entries(valid))multipart.set(key,value);
assert.equal((await postValidation({request:new Request('https://example.invalid/api/contact',{method:'POST',body:multipart}),locals:{}})).status,200);
assert.equal(saved.length,3);assert.equal(sent.length,3);
console.log('PASS 9 malformed or unsafe contact payloads; bot trap, JSON, URL-encoded and multipart accepted safely; multiline message preserved');

const mimeCaptures=[];
const mimePost=mod('src/pages/api/contact.ts',{
  '../../lib/db':{saveContactMessage:async()=>false},
  '../../lib/cloudflare-env':{getRuntimeEnv:async()=>({CONTACT_EMAIL:{send:async(msg)=>{if(!msg.raw)throw Error('synthetic structured-send fallback');mimeCaptures.push(msg.raw)}}})},
  'cloudflare:email':{EmailMessage:class{constructor(from,to,raw){this.raw=raw}}}
},{TextEncoder,btoa}).POST;
for(const subject of ['हिन्दी café 🙂','Malformed surrogate \ud800']){
  const body={...valid,subject};
  const response=await mimePost({request:new Request('https://example.invalid/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),locals:{}});
  assert.equal(response.status,200);
  const raw=mimeCaptures.at(-1);
  const encoded=raw.match(/Subject: =\?UTF-8\?B\?([^?]+)\?=/)[1];
  const expected=Buffer.from('[Contact Inquiry] '+subject+' - from '+valid.name,'utf8').toString('utf8');
  assert.equal(Buffer.from(encoded,'base64').toString('utf8'),expected);
}
assert.equal(mimeCaptures.length,2);
console.log('PASS MIME fallback: Unicode subject and lone surrogate safely encoded using UTF-8 bytes; synthetic email binding only');
const headerSource=fs.readFileSync('src/components/Header.astro','utf8');
const headerHelpers=headerSource.slice(headerSource.indexOf('  function safeHeaderSearchPath('),headerSource.indexOf('  const STORAGE_KEY'));
const renderStart=headerSource.indexOf('  function renderResults()');
const renderSource=headerSource.slice(renderStart,headerSource.indexOf('  if (searchInput) {',renderStart));
const headerHtml={innerHTML:'',querySelectorAll:()=>[]};
const headerContext={resultsContainer:headerHtml,searchInput:{value:''},countLabel:{},window:{__CALCULATORS_DATA__:[{path:'//example.invalid/unsafe',name:'<name>',desc:'<desc>',icon:'<icon>',category:'<category>'}],__ACTIVE_HEADER_LANG__:'en'},activeCategory:'all',activeIndex:0};
vm.runInNewContext(ts.transpileModule(headerHelpers+'\n'+renderSource,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText+'\nrenderResults();',headerContext);
assert.ok(headerHtml.innerHTML.includes('href="/"'));
for(const field of ['name','desc','icon','category']){
  assert.ok(headerHtml.innerHTML.includes('&lt;'+field+'&gt;'));
  assert.ok(!headerHtml.innerHTML.includes('<'+field+'>'));
}
let checkedPaths=0;
const indexability=mod('src/i18n/indexability.ts');
const rawTools=JSON.parse(fs.readFileSync('src/data/calculators.json','utf8'));
const uniqueTools=[...new Map(rawTools.map(t=>[t.slug,t])).values()];
for(const loc of ['en','hi','es','ja','fr','de','pt','ko','it']){
  const actual=JSON.parse(fs.readFileSync('public/search-data/'+loc+'.json','utf8'));
  const expected=uniqueTools.filter(t=>!indexability.isRouteLocalePruned(t.path,loc)).map(t=>loc==='en'?t.path:'/'+loc+t.path).sort();
  assert.deepEqual(actual.map(t=>t.path).sort(),expected);
  for(const entry of actual){
    assert.equal(headerContext.safeHeaderSearchPath(entry.path),entry.path);
    checkedPaths++;
  }
}
console.log('PASS Header search rendering escapes card fields, rejects unsafe links and matches all '+checkedPaths+' discoverable locale paths');
const schema=mod('src/lib/seo/schema-builder.ts',{'../../data/editorial-team':{getReviewerForCategory:()=>({name:'owner',id:'owner',role:'maintainer',title:'maintainer',verifiedStandards:[]})},'../../i18n/indexability':{isPathTemporarilyPruned:()=>false}});
let graph=schema.buildCalculatorGraphSchema({name:'PDF',description:'Disabled',category:'PDF Tools',url:'https://example.invalid/pdf/',unavailable:true,faqs:[{question:'x',answer:'y'}]})['@graph'];assert.equal(graph.length,1);assert.equal(graph[0]['@type'],'BreadcrumbList');
console.log('PASS 3 mocked durable persistence cases; 4 mocked contact delivery/persistence response cases; unavailable schema breadcrumb-only');
} main().catch(e=>{console.error(e);process.exitCode=1})

{

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const astro=fs.readFileSync('src/components/analytics/GoogleAnalytics.astro','utf8')
const code=astro.match(/<script is:inline[^>]*>([\s\S]*?)<\/script>/)[1]
function setup(stored,host='aifreecalculator.com') {
  const tags=[],storage=new Map(stored?[['afc-analytics-consent-v1',stored]]:[]),listeners={};
  const checkbox={checked:false,addEventListener:(e,f)=>listeners[e]=f};
  const banner={hidden:true},accept={addEventListener:(e,f)=>listeners.accept=f},decline={addEventListener:(e,f)=>listeners.decline=f};
  const elements={'afc-analytics-consent':checkbox,'afc-analytics-banner':banner,'afc-analytics-accept':accept,'afc-analytics-decline':decline};
  const w={addEventListener:(e,f)=>listeners[e]=f};
  const context={window:w,gaId:'G-TESTID',location:{hostname:host},navigator:{webdriver:false},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},document:{readyState:'complete',getElementById:id=>elements[id],querySelector:()=>tags[0],createElement:()=>({}),head:{appendChild:t=>tags.push(t)}}};
  vm.runInNewContext(code,context)
  return {w,tags,checkbox,banner,storage,change(v){checkbox.checked=v;listeners.change()},accept(){listeners.accept()},decline(){listeners.decline()},sync(v){if(v===null)storage.delete('afc-analytics-consent-v1');else storage.set('afc-analytics-consent-v1',v);listeners.storage({key:'afc-analytics-consent-v1'})}}
}

let a=setup();assert.equal(a.tags.length,0);assert.equal(a.checkbox.checked,false);assert.equal(a.w.gtag,undefined);a.w.__afcLoadGA('G-DYNAMIC');assert.equal(a.tags.length,0);a.change(true);assert.equal(a.tags.length,1);assert.equal(a.tags[0].src,'https://www.googletagmanager.com/gtag/js?id=G-DYNAMIC');assert.equal(a.storage.get('afc-analytics-consent-v1'),'yes');assert.equal(a.w.dataLayer[0][0],'consent');assert.equal(a.w.dataLayer[0][2].analytics_storage,'denied');assert.equal(a.w.dataLayer[2][2].analytics_storage,'granted');a.change(false);assert.equal(a.w['ga-disable-G-DYNAMIC'],true);assert.equal(a.w.__afcAnalyticsAllowed(),false);assert.equal(a.storage.get('afc-analytics-consent-v1'),'no');a.w.__afcLoadGA('G-OTHER');assert.equal(a.tags.length,1);assert.equal(setup('no').tags.length,0);assert.equal(setup('yes').tags.length,1);assert.equal(setup('yes','localhost').tags.length,0);let multiple=setup('yes');multiple.w.__afcLoadGA('G-DYNAMIC');assert.equal(multiple.w['ga-disable-G-TESTID'],false);assert.equal(multiple.w['ga-disable-G-DYNAMIC'],false);multiple.change(false);assert.equal(multiple.w['ga-disable-G-TESTID'],true);assert.equal(multiple.w['ga-disable-G-DYNAMIC'],true);console.log('PASS GA consent: default off, no dynamic bypass, opt-in, consent default/update before config, withdrawal including all configured IDs, reload, preview excluded');
let banner=setup();assert.equal(banner.banner.hidden,false);banner.decline();assert.equal(banner.banner.hidden,true);assert.equal(banner.tags.length,0);assert.equal(banner.storage.get('afc-analytics-consent-v1'),'no');assert.equal(setup('no').banner.hidden,true);assert.equal(setup('yes').banner.hidden,true);
let opted=setup();opted.accept();assert.equal(opted.checkbox.checked,true);assert.equal(opted.tags.length,1);assert.equal(opted.banner.hidden,true);opted.sync('no');assert.equal(opted.checkbox.checked,false);assert.equal(opted.w['ga-disable-G-TESTID'],true);opted.sync(null);assert.equal(opted.banner.hidden,false);assert.equal(opted.w.__afcAnalyticsAllowed(),false);
let revoked=setup('yes');revoked.change(false);assert.equal(revoked.banner.hidden,true);assert.equal(revoked.w['ga-disable-G-TESTID'],true);console.log('PASS localized consent choice: prompt only until decision, equal accept/decline handlers, persistent footer and cross-tab withdrawal');


}
