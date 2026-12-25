// Run from repository root: node scripts/test-tool-safety.cjs
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),ts=require('typescript');
const word=fs.readFileSync('public/js/tools/word-counter.js','utf8');
const ctx={document:{readyState:'loading',addEventListener(){}}};vm.createContext(ctx);
vm.runInContext(word.replace('  if (document.readyState','  globalThis.analyze=analyze;\n  if (document.readyState'),ctx);
assert.equal(ctx.analyze("state-of-the-art It's 3.14").words,3);
assert.equal(ctx.analyze('\u0928\u092e\u0938\u094d\u0924\u0947 \u0926\u0941\u0928\u093f\u092f\u093e').words,2);
assert(ctx.analyze('\u4eca\u5929\u5929\u6c14\u5f88\u597d\u3002').words>1);
assert.equal(ctx.analyze('\u4eca\u5929\u5929\u6c14\u5f88\u597d\u3002').sentences,1);
assert(ctx.analyze('\u79c1\u306f\u65e5\u672c\u8a9e\u3092\u52c9\u5f37\u3057\u307e\u3059\u3002').words>1);
console.log('word count tests: English, Hindi, Chinese, Japanese PASS');
const sql=fs.readFileSync('public/js/tools/sql-editor.js','utf8');
const csv=vm.runInNewContext('('+sql.match(/function csvCell\(val\) \{[\s\S]*?\n  \}/)[0]+')');
for(const v of ['=1+1','+3','-2','@a','  =1','\tHello','\rHello','\nHello','\uFF1D1']) assert(csv(v).startsWith('"\''));
assert.equal(csv(-3),'\"-3\"');assert.equal(csv('a"b,c'),'\"a\"\"b,c\"');assert.equal(csv(null),'\"\"');
console.log('CSV formula protection 12 cases PASS');
const crop=fs.readFileSync('src/pages/image-tools/crop-image.astro','utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const out=ts.transpileModule(crop,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});
assert.equal(out.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
const dimfn=vm.runInNewContext('('+out.outputText.match(/function validDimensions\(w, h\) \{[\s\S]*?\n    \}/)[0]+')',{maxSide:8192,maxPixels:16_000_000});
assert(dimfn(4000,4000));assert(!dimfn(4001,4000));assert(!dimfn(9000,1));assert(!dimfn(0,1));
console.log('crop TypeScript parse and 4 dimensions boundary tests PASS');
const PDFLib=require('pdf-lib');
(async()=>{
const plain=await PDFLib.PDFDocument.create();plain.addPage();const bytes=await plain.save();assert.equal((await PDFLib.PDFDocument.load(bytes,{ignoreEncryption:false})).getPageCount(),1);
const enc=await PDFLib.PDFDocument.create();enc.addPage();enc.context.trailerInfo.Encrypt=enc.context.register(enc.context.obj({Filter:'Standard'}));const marked=await enc.save();
await assert.rejects(PDFLib.PDFDocument.load(marked,{ignoreEncryption:false}),/encrypted/i);
for(const name of ['delete-pages-from-pdf','reorder-pdf-pages','rotate-pdf','add-page-numbers-to-pdf','pdf-compress']){
 const s=fs.readFileSync('public/js/tools/'+name+'.js','utf8');
 assert(!s.includes('ignoreEncryption: true'));assert(s.includes('ignoreEncryption: false'));
}
console.log('PDF-Lib unencrypted page accepted and synthetic /Encrypt trailer rejected; 5 controllers opt out of bypass PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
