
const fs=require('fs'), vm=require('vm'), ts=require('typescript'), assert=require('assert/strict');
const root='src/pages/health/';
function engine(name) {
 const file='src/lib/calculators/'+name+'.ts', src=fs.readFileSync(file,'utf8');
 const exports={};vm.runInNewContext(ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports,console});return exports;
}
function load(name){
 const html=fs.readFileSync(root+name+'-calculator.astro','utf8');
 const script=html.match(/<script(?: is:inline)?>([\s\S]*?)<\/script>/)[1];
 const elements={};
 class Element {
  constructor(id){this.id=id;this.value='';this.textContent='';this.className='';this.style={};this.handlers={};this.children=[];this.dataset={};this.classes=new Set(['hidden']);this.classList={add:(...args)=>args.forEach(a=>this.classes.add(a)),remove:(...args)=>args.forEach(a=>this.classes.delete(a)),contains:a=>this.classes.has(a),toggle:(a,b)=>{if(b??!this.classes.has(a))this.classes.add(a);else this.classes.delete(a);}};}
  setAttribute(k,v){this[k]=v;} addEventListener(k,v){(this.handlers[k]??=[]).push(v);} fire(k){for(const fn of this.handlers[k]||[])fn({preventDefault(){}});}
  append(...e){this.children.push(...e);} appendChild(e){this.append(e);} replaceChildren(...e){this.children=e;} scrollIntoView(){}
 }
 for(const id of html.matchAll(/\bid="([^"]+)"/g))elements[id[1]]=new Element(id[1]);
 for(const m of script.matchAll(/(?:document\.getElementById|el|set|on|submit|num|clear)\(['"]([^'"]+)['"]/g)){
   if(!['t','calc-action-bar-container'].includes(m[1])&&!elements[m[1]])throw Error(name+' missing ID '+m[1]);
 }
 const doc={getElementById:id=>elements[id]||null,querySelectorAll:()=>[],createElement:()=>new Element('created'),documentElement:{lang:'en'}};
 const transpile=html.includes('<script>')?ts.transpileModule(script,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true}):null;
 if(transpile)assert.equal(transpile.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0,name+' syntax');
 vm.runInNewContext(transpile?.outputText||script,{document:doc,exports:{},require:p=>engine(p.split('/').pop()),console,Intl,window:{},setTimeout:()=>{}});
 return {elements,set(vals){for(const [id,value] of Object.entries(vals)){assert(elements[id],id);elements[id].value=String(value)}},fire:(id,k='click')=>elements[id].fire(k),shown:id=>!elements[id].classes.has('hidden'),text:id=>elements[id].textContent};
}
let x=load('a1c');x.set({'a1c-value':'6.5'});x.fire('form-a1c-to-eag','submit');assert.equal(x.text('a1c-res-eag-mgdl'),'140 mg/dL');assert(x.shown('a1c-results'));x.set({'eag-value':'154','eag-unit':'mgdl'});x.fire('form-eag-to-a1c','submit');assert.equal(x.text('a1c-res-pct'),'6.99%');x.set({'a1c-value':''});x.fire('form-a1c-to-eag','submit');assert(!x.shown('a1c-results'));assert(x.shown('health-calculation-error'));
x=load('map');x.set({'input-sbp':120,'input-dbp':80});x.fire('form-standard-map','submit');assert.equal(x.text('res-map-val'),'93.3');assert(x.shown('map-results'));x.set({'nursing-sbp':88,'nursing-dbp':52,'nursing-target-map':65});x.fire('form-nursing-map','submit');assert.equal(x.text('res-map-val'),'64.0');assert.equal(x.text('res-sepsis-target'),'-1.0 mmHg vs 65');x.set({'input-sbp':80,'input-dbp':110});x.fire('form-standard-map','submit');assert(!x.shown('map-results'));
x=load('pregnancy');const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const day=864e5,iso=d=>new Date(d).toISOString().slice(0,10),fmt=d=>new Intl.DateTimeFormat('en',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d));x.set({'lmp-date':iso(today-28*day),'cycle-length':28});x.fire('form-preg-lmp','submit');assert.equal(x.text('preg-res-duedate'),fmt(today+252*day));assert.equal(x.text('preg-res-weeks'),'4 weeks 0 days');x.set({'cycle-length':30});x.fire('form-preg-lmp','submit');assert.equal(x.text('preg-res-duedate'),fmt(today+254*day));x.set({'ivf-date':iso(today-20*day),'ivf-day':5});x.fire('form-preg-ivf','submit');assert.equal(x.text('preg-res-duedate'),fmt(today+241*day));x.set({'due-date':iso(today+210*day)});x.fire('form-preg-dd','submit');assert.equal(x.text('preg-res-weeks'),'10 weeks 0 days');x.set({'conception-date':iso(today-28*day)});x.fire('form-preg-conception','submit');assert.equal(x.text('preg-res-duedate'),fmt(today+238*day));x.set({'lmp-date':'2026-02-31'});x.fire('form-preg-lmp','submit');assert(!x.shown('preg-results'));
x=load('sleep');x.set({'wake-time':'07:00','fall-asleep':14});x.fire('form-sleep-wakeup','submit');assert(x.shown('sleep-results'));assert.equal(x.elements['sleep-times-grid'].children[0].children[0].textContent,'02:16');x.set({'hm-bed':'23:00','hm-wake':'07:00','hm-age':'18-25'});x.fire('form-sleep-howmany','submit');assert.equal(x.text('sleep-res-duration'),'8.00 hrs');assert.equal(x.elements['sleep-times-grid'].children.length,2);x.set({'hm-bed':'07:00'});x.fire('form-sleep-howmany','submit');assert(!x.shown('sleep-results'));
const profile={'inp-gender':'male','inp-age':30,'inp-height-unit':'cm','inp-weight-unit':'kg','inp-height-cm':175,'inp-weight':70,'inp-formula':'mifflin','inp-activity':'none','inp-goal':'maintain'};
x=load('bmr');x.set(profile);x.fire('btn-calculate-bmr');assert.equal(x.text('res-hero-bmr'),'1,649');assert(x.shown('results-section'));x.set({'inp-age':17});x.fire('btn-calculate-bmr');assert(!x.shown('results-section'));
x=load('calorie');x.set({...profile,'inp-activity':'moderate','sel-macro-split':'balanced'});x.fire('btn-calculate-calories');assert.equal(x.text('res-hero-target-cal'),'2,556');assert(x.shown('results-section'));x.set({'sel-macro-split':'custom','inp-custom-p':30,'inp-custom-c':40,'inp-custom-f':40});x.fire('sel-macro-split','change');assert.equal(x.elements['btn-download-pdf'].disabled,true);assert(x.shown('error-box'));
x=load('body-fat');x.set({'inp-gender':'male','inp-height-unit':'cm','inp-weight-unit':'kg','inp-height-cm':178,'inp-weight':76,'inp-age':30,'inp-circ-unit':'cm','inp-neck':38,'inp-waist':84,'inp-hip':96});x.fire('btn-calculate-bf');assert(x.shown('results-section'),x.text('error-box'));assert.match(x.text('res-hero-bf'),/^\d+(\.\d+)?%$/);x.set({'inp-waist':38});x.fire('btn-calculate-bf');assert(!x.shown('results-section'));
assert.throws(()=>engine('body-fat').calculateBmiBodyFat({gender:'male',age:18,heightCm:260,weightKg:20}),/outside/);
console.log('PASS seven calculator handler VM fixtures, 21+ assertions (valid/invalid/formulas), markup id coverage, TS script syntax, body fat extrapolation rejection.');

x=load("macro");x.set({"macro-age":28,"macro-weight":75,"macro-height":175,"macro-activity":1.55,"macro-goal":"maintain","macro-diet":"balanced","select-meals-per-day":4});x.fire("btn-calc-macro");assert.equal(x.text("res-target-calories"),"2,649 kcal");x.fire("gender-female");x.set({"macro-age":95,"macro-weight":30,"macro-height":100,"macro-activity":1.2,"macro-goal":"aggressive_loss"});x.fire("btn-calc-macro");assert.equal(x.text("res-target-calories"),"-");assert.match(x.text("res-tdee-summary"),/display limit/);assert.throws(()=>engine("macro").calculateMacros({age:95,gender:"female",heightCm:100,weightKg:30,activityLevel:1.2,goal:"aggressive_loss",dietType:"balanced",mealsPerDay:4}),/display limit/);console.log("PASS macro arithmetic without artificial clipping");
