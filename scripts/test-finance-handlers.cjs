
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),ts=require('typescript');
function setup(f){
const s=fs.readFileSync('src/pages/'+f+'.astro','utf8'),raw=s.match(/<script(?: is:inline)?>\s*([\s\S]*?)<\/script>/)[1];
let map={},arr=[];
class El{
constructor(tag,attrs){this.tag=tag;this.attrs=attrs;this.value=attrs.value||'';this.checked=false;this.textContent='';this._class=new Set((attrs.class||'').split(/\s+/));this.classList={add:(...a)=>a.forEach(x=>this._class.add(x)),remove:(...a)=>a.forEach(x=>this._class.delete(x)),contains:x=>this._class.has(x),toggle:(x,b)=>b?this._class.add(x):this._class.delete(x)};this.events={};this.parentElement={parentElement:{parentElement:{classList:this.classList},classList:this.classList},classList:this.classList};this.previousElementSibling={textContent:''};this.dataset={};for(let k in attrs)if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=attrs[k];}
addEventListener(k,fn){(this.events[k]??=[]).push(fn)} fire(k){for(let fn of this.events[k]||[])fn({preventDefault(){},target:this})} setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]} closest(){return this} scrollIntoView(){} reset(){} 
}
const markup=s.split('<script')[0];
for (const m of markup.matchAll(/<([a-zA-Z][\w-]*)(\s[^<>]*?)?>/g)){
let a={};for(const x of (m[2]||'').matchAll(/([\w:-]+)="([^"]*)"/g))a[x[1]]=x[2];let e=new El(m[1],a);arr.push(e);if(a.id)map[a.id]=e;
}
for(const m of markup.matchAll(/<select\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)){let opt=[...m[2].matchAll(/<option\s+value="([^"]+)"([^>]*)>/g)];map[m[1]].value=opt.find(x=>x[2].includes('selected'))?.[1]||opt[0]?.[1]||''}
let doc={getElementById:id=>map[id]||null,querySelectorAll:q=>q.startsWith('.')?arr.filter(e=>e._class.has(q.slice(1))):[],readyState:'complete',dispatchEvent(){},addEventListener(){},};
let ctx={document:doc,CustomEvent:class{},window:{print(){}},console};
let code=raw;
if(f.includes('ppf-calculator')){
let e=ts.transpileModule(fs.readFileSync('src/lib/calculators/ppf.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;let c={exports:{}};vm.runInNewContext(e,c);Object.assign(ctx,c.exports);code=raw.replace(/^\s*import[^\n]+\n/,'');code=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2020}}).outputText;
}
vm.runInNewContext(code,ctx,{filename:f});
return {m:map,set:(id,v)=>{map[id].value=String(v)},fire:(id,e='submit')=>map[id].fire(e),num:id=>Number(map[id].textContent.replace(/[^\d.-]/g,'')),visible:id=>!map[id]._class.has('hidden')};
}
let t=setup('general/tip-calculator'); t.fire('form-tip'); assert.equal(t.num('tip-res-total'),88.5); t.set('tip-pct',0); t.fire('form-tip'); assert.equal(t.num('tip-res-total'),75);t.set('tip-people',0);t.fire('form-tip');assert(!t.visible('tip-results'));t.set('tip-people',2);t.set('tip-pct',18);t.m['tip-round'].checked=true;t.fire('form-tip');assert.equal(t.num('tip-res-total'),89);assert.equal(t.num('tip-res-tip'),14);
let f=setup('finance/fd-calculator');f.set('fd-principal',10000);f.set('fd-rate',5);f.set('fd-tenure',1);f.set('fd-compound','annually');f.fire('form-fd-simple');assert.equal(f.num('res-fd-maturity'),10500);f.set('fd-rate',0);f.fire('form-fd-simple');assert.equal(f.num('res-fd-maturity'),10000);f.set('fd-rate',5);f.set('fd-tenure',2);f.set('fd-compound','simple');f.fire('form-fd-simple');assert.equal(f.num('res-fd-maturity'),11000);assert(f.m['fd-schedule-tbody'].innerHTML.includes('11,000'));f.set('fd-tenure',1000);f.fire('form-fd-simple');assert(!f.visible('fd-results'));
let n=setup('finance/nps-calculator');n.set('nps-age',59);n.set('nps-ret-age',60);n.set('nps-contrib',1000);n.set('nps-return',0);n.fire('form-nps-corpus');assert.equal(n.num('res-future-val'),12000);n.set('nps-ret-age',29);n.fire('form-nps-corpus');assert(!n.visible('nps-results'));n.set('pen-corpus',500000);n.set('pen-annuity-pct',40);n.set('pen-annuity-rate',6);n.fire('form-nps-pension');assert.equal(n.num('res-monthly-pension'),1000);
let r=setup('finance/roth-ira-calculator');r.set('roth-age',30);r.set('roth-ret-age',40);r.set('roth-contrib',1000);r.set('roth-existing',500);r.set('roth-rate',0);r.fire('form-roth-growth');assert.equal(r.num('roth-res-balance'),10500);r.set('roth-ret-age',29);r.fire('form-roth-growth');assert(!r.visible('roth-results'));r.set('vs-current-tax',100);r.fire('form-vs');assert(!r.visible('roth-results'));
let p=setup('finance/ppf-calculator');p.set('inp-investment-amt',1000);p.set('inp-interest-rate',0);p.fire('form-ppf');assert.equal(p.num('res-maturity-amt'),15000);p.set('inp-investment-amt',-5);p.fire('form-ppf');assert(!p.visible('ppf-results-section'));
console.log('PASS: 5 restored actual script VM DOM fixtures; zero, invalid, rounding, simple interest and pension cases.');

