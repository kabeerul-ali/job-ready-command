const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const test=require('node:test');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','books-data.js'),'utf8')+'\nthis.books=readingBooks;',ctx);
const books=ctx.books;
test('six graded books include 24 sequential chapters',()=>{
 assert.equal(books.length,6);
 const ids=new Set();
 for(const [i,b] of books.entries()){
  assert.equal(b.id,i+1);assert.ok(b.title&&b.hiTitle&&b.genre&&b.level&&b.description&&b.hiDescription);
  assert.equal(b.chapters.length,4);
  for(const [j,c] of b.chapters.entries()){
   assert.equal(c.id,j+1);const id=b.id+':'+c.id;assert.ok(!ids.has(id));ids.add(id);
   assert.ok(c.title);assert.equal(c.passages.length,3);
   for(const p of c.passages){assert.ok(p.en.trim().split(/\s+/).length>=20);assert.ok(/[\u0900-\u097f]/.test(p.hi))}
  }
 }
 assert.equal(ids.size,24);
});
test('chapter glossary and quiz data are valid',()=>{
 let questions=0,words=0;
 for(const b of books)for(const c of b.chapters){
  assert.equal(c.glossary.length,3);
  for(const w of c.glossary){assert.ok(w.word&&w.pron&&w.meaning);words++}
  assert.equal(c.questions.length,2);
  for(const q of c.questions){assert.ok(q.question&&q.explanation);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options.includes(q.answer));questions++}
 }
 assert.equal(questions,48);assert.equal(words,72);
});
