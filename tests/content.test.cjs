const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const test=require('node:test');
const ctx={};vm.createContext(ctx);
const root=path.join(__dirname,'..');
vm.runInContext(['curriculum.js','practice-data.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')+'\nthis.data={units,lessons,vocabulary,stories,conversations,interviewQuestions}',ctx);
const d=ctx.data;
test('12 weeks with 106 ordered lessons and complete bilingual examples',()=>{
 assert.equal(d.units.length,12);assert.equal(d.lessons.length,106);
 assert.equal(d.units.reduce((n,u)=>n+u.lessons.length,0),d.lessons.length);
 d.lessons.forEach((l,i)=>{assert.equal(l.id,i+1);assert.ok(l.unit>=1&&l.unit<=12);assert.ok(l.title&&l.definition&&l.pattern&&l.usage&&l.mistake);assert.equal(l.examples.length,2);for(const e of l.examples)assert.ok(e.en&&e.pron&&e.hi)});
});
test('vocabulary contains complete definitions and examples',()=>{
 assert.equal(d.vocabulary.length,269);
 for(const w of d.vocabulary)assert.ok(w.word&&w.pron&&w.meaning&&w.example&&w.hi&&w.category);
 assert.equal(new Set(d.vocabulary.map(w=>w.word)).size,d.vocabulary.length);
});
test('reading, conversation, and interview content is valid',()=>{
 assert.equal(d.stories.length,12);assert.equal(d.conversations.length,15);assert.equal(d.interviewQuestions.length,20);
 for(const s of d.stories){assert.equal(s.options.length,3);assert.ok(s.options.includes(s.answer));assert.ok(s.lines.every(l=>l.en&&l.hi));assert.ok(s.question&&s.explanation);}
 for(const c of d.conversations)assert.ok(c.turns.every(t=>t.prompt&&t.reply&&t.tip));
 for(const q of d.interviewQuestions)assert.ok(q.question&&q.answer&&q.tip);
});
