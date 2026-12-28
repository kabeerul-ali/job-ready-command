/* Reading Library — works with SpeakUp's existing navigation, progress, and browser TTS. */
let activeReader=null;
const chapterKey=(b,c)=>b+':'+c;
const chapterTotal=()=>readingBooks.reduce((n,b)=>n+b.chapters.length,0);
const completedChapters=b=>b.chapters.filter(ch=>state.bookDone.includes(chapterKey(b.id,ch.id))).length;
const continueChapter=b=>b.chapters.find(ch=>!state.bookDone.includes(chapterKey(b.id,ch.id)))?.id||state.bookLast[b.id]||1;
function bookWordCount(b){return b.chapters.reduce((n,ch)=>n+ch.passages.reduce((s,p)=>s+p.en.trim().split(/\s+/).length,0),0)}
function bookCover(b,small=false){
 return '<div class="book-cover '+(small?'small-cover':'')+'" style="--book-color:'+b.color+'"><div class="book-spine"></div><div class="book-orbit"></div><div class="book-cover-content"><small>'+esc(b.level)+' · '+esc(b.genre)+'</small><span class="book-icon" aria-hidden="true">'+b.icon+'</span><strong>'+esc(b.title)+'</strong><span>'+esc(b.hiTitle)+'</span></div></div>';
}
function bookCard(b){
 const done=completedChapters(b), total=b.chapters.length, resume=state.bookLast[b.id]&&!state.bookDone.includes(chapterKey(b.id,state.bookLast[b.id]))?state.bookLast[b.id]:continueChapter(b), status=done===total?'✓ Complete':done?done+' / '+total+' chapters read':total+' chapters';
 return '<article class="card book-card">'+bookCover(b)+'<div class="book-card-details"><div class="row-wrap"><span class="badge">'+esc(b.level)+'</span><span class="badge">'+esc(b.genre)+'</span></div><h3>'+esc(b.title)+'</h3><p>'+esc(b.hiDescription)+'</p><div class="flex-between"><small>'+status+'</small><small>~'+bookWordCount(b)+' words</small></div>'+track(done,total)+'<div class="row-wrap">'+btn(done===total?'Read again →':state.bookLast[b.id]?'Continue reading →':'Start reading →','book/'+b.id+'/'+(done===total?1:resume),'small')+(resume!==continueChapter(b)&&done!==total?btn('Next unread','book/'+b.id+'/'+continueChapter(b),'small outline'):'')+'</div></div></article>';
}
function renderBooks(){
 const booksRead=readingBooks.filter(b=>completedChapters(b)===b.chapters.length).length;
 view.innerHTML=pageIntro('Reading library','सरल English की छोटी किताबें · रोज़ एक chapter पढ़ो, सुनो और अपने शब्दों में कहानी बताओ।')+
 '<section class="reading-hero"><div><span class="reading-kicker">READ • LISTEN • UNDERSTAND</span><h2>One chapter.<br>Every day.</h2><p>Hindi translation, useful vocabulary और छोटे quizzes के साथ beginner से confident reader बनो।</p><div class="row-wrap">'+btn('Start a book →','book/'+(readingBooks.find(b=>completedChapters(b)<b.chapters.length)?.id||1)+'/'+(continueChapter(readingBooks.find(b=>completedChapters(b)<b.chapters.length)||readingBooks[0])),'')+'</div></div><div class="reading-hero-decor" aria-hidden="true"><span>📚</span><div class="reading-bubble">Read.<br>Grow.</div></div></section>'+
 '<div class="grid grid-3 reading-stats">'+stat('📚',readingBooks.length,'Original mini-books')+stat('📄',state.bookDone.length+'/'+chapterTotal(),'Chapters completed')+stat('🏆',booksRead+'/'+readingBooks.length,'Books completed')+'</div>'+
 '<div class="section-head"><h2>Choose your next book</h2></div><div class="filter-bar"><input id="book-search" class="search" placeholder="Search books, genres or Hindi titles..." aria-label="Search books"><select id="book-level" class="inline-select" aria-label="Filter reading level"><option value="all">All levels</option><option value="A1">Beginner A1</option><option value="A2">Elementary A2</option><option value="B1">Intermediate B1</option></select><select id="book-genre" class="inline-select" aria-label="Filter genre"><option value="all">All genres</option>'+[...new Set(readingBooks.map(b=>b.genre))].map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join('')+'</select></div>'+
 '<p class="small-text muted" id="book-count" style="margin-bottom:12px"></p><div class="grid grid-3 books-grid" id="books-list"></div>';
 const filter=()=>{
  const q=$('#book-search').value.trim().toLowerCase(),level=$('#book-level').value,genre=$('#book-genre').value;
  const list=readingBooks.filter(b=>(level==='all'||b.level.includes(level))&&(genre==='all'||b.genre===genre)&&(b.title+' '+b.hiTitle+' '+b.genre+' '+b.description+' '+b.hiDescription).toLowerCase().includes(q));
  $('#book-count').textContent=list.length+' books';
  $('#books-list').innerHTML=list.map(bookCard).join('')||'<div class="empty wide">No matching books. Try another search.</div>';
 };
 $('#book-search').oninput=filter;$('#book-level').onchange=filter;$('#book-genre').onchange=filter;filter();
}
function renderBook(bookId,chapterId){
 const b=readingBooks.find(b=>b.id===bookId);if(!b){go('books');return}
 const c=b.chapters.find(ch=>ch.id===chapterId)||(!chapterId?b.chapters.find(ch=>ch.id===(state.bookLast[b.id]||continueChapter(b))):null);
 if(!c){go('book/'+b.id+'/1');return}
 const id=chapterKey(bookId,c.id);state.bookLast[b.id]=c.id;persist();
 if(!activeReader||activeReader.id!==id){activeReader={id,index:0,selected:null,score:0,done:false,options:c.questions.map(q=>mix(q.options))}}
 const seen=state.bookDone.includes(id);
 view.innerHTML='<div class="page-toolbar">'+btn('← Reading library','books','outline small')+'<span class="badge">'+esc(b.level)+'</span><span class="badge">'+esc(b.genre)+'</span></div>'+
 '<div class="course-layout reading-layout"><article class="card reading-page"><div class="lesson-heading"><div class="row-wrap"><small>'+esc(b.title)+' · Chapter '+c.id+' of '+b.chapters.length+'</small><span class="badge green" id="reader-complete" '+(seen?'':'hidden')+'>✓ Chapter complete</span></div><h1>'+esc(c.title)+'</h1><p>'+esc(b.hiTitle)+'</p></div>'+
 '<div class="reading-tools"><button class="btn secondary small" data-speak="'+enc(c.passages.map(p=>p.en).join(' '))+'">🔊 Listen to chapter</button><button class="btn outline small" id="reader-stop">■ Stop audio</button><button class="btn outline small" id="reader-hindi" aria-pressed="'+state.readingHindi+'">'+(state.readingHindi?'Hide Hindi':'Show Hindi')+'</button><label class="reader-size-label" for="reader-size">Text size</label><select class="inline-select" id="reader-size"><option value="normal">Normal</option><option value="large">Large</option><option value="extra">Extra large</option></select></div>'+
 '<div class="reading-text" id="reading-text"></div><div class="divider"></div>'+
 '<div><h2>Useful words</h2><p class="small-text" style="margin:5px 0 12px">अर्थ याद करो और आवाज़ सुनकर उच्चारण दोहराओ।</p><div class="reading-glossary">'+c.glossary.map(w=>'<div class="reading-word"><div class="grow"><h3>'+esc(w.word)+'</h3><p class="highlight">'+esc(w.pron)+'</p><p>'+esc(w.meaning)+'</p></div>'+speakButton(w.word)+'</div>').join('')+'</div></div>'+
 '<div class="spacer"></div><div class="notice"><b>Speaking practice:</b> Chapter बंद करके 2–3 English sentences में बताओ कि क्या हुआ। फिर पूरा chapter एक बार ज़ोर से पढ़ो।</div><div class="spacer"></div><div id="reader-quiz"></div><div class="spacer"></div><div class="flex-between">'+(c.id>1?btn('← Previous chapter','book/'+b.id+'/'+(c.id-1),'outline small'):btn('← All books','books','outline small'))+(c.id<b.chapters.length?btn('Next chapter →','book/'+b.id+'/'+(c.id+1),'small'):btn('Back to library →','books','small'))+'</div></article>'+
 '<aside class="right-sticky"><div class="card reading-sidebar">'+bookCover(b,true)+'<div class="spacer"></div><h3>Chapters</h3><div class="flex-between"><small id="reader-progress-label">'+completedChapters(b)+' / '+b.chapters.length+' completed</small><small>'+esc(b.level)+'</small></div><div id="reader-progress">'+track(completedChapters(b),b.chapters.length)+'</div><div class="unit-list" id="reader-chapters"></div></div></aside></div>';
 $('#reader-stop').onclick=()=>{if('speechSynthesis'in window)window.speechSynthesis.cancel()};
 $('#reader-hindi').onclick=()=>{state.readingHindi=!state.readingHindi;persist();$('#reader-hindi').textContent=state.readingHindi?'Hide Hindi':'Show Hindi';$('#reader-hindi').setAttribute('aria-pressed',String(state.readingHindi));renderPassages(c)};
 $('#reader-size').value=state.readingSize;$('#reader-size').onchange=e=>{state.readingSize=e.target.value;persist();renderPassages(c)};
 renderPassages(c);renderReaderSidebar(b,c);renderReaderQuiz(b,c);
}
function renderPassages(c){
 const el=$('#reading-text');el.dataset.size=state.readingSize;el.innerHTML=c.passages.map((p,i)=>'<div class="reader-paragraph"><div class="item-row"><div class="grow"><small>Paragraph '+(i+1)+'</small><p class="reading-en" lang="en">'+esc(p.en)+'</p></div>'+speakButton(p.en)+'</div>'+(state.readingHindi?'<div class="reading-hi" lang="hi">'+esc(p.hi)+'</div>':'')+'</div>').join('');
}
function renderReaderSidebar(b,c){
 $('#reader-chapters').innerHTML=b.chapters.map(ch=>'<a class="lesson-row reader-chapter '+(ch.id===c.id?'current':'')+'" href="#book/'+b.id+'/'+ch.id+'" '+(ch.id===c.id?'aria-current="page"':'')+'><span class="lesson-num '+(state.bookDone.includes(chapterKey(b.id,ch.id))?'done':'')+'">'+(state.bookDone.includes(chapterKey(b.id,ch.id))?'✓':ch.id)+'</span><span class="grow small-text">'+esc(ch.title)+'</span></a>').join('');
 $('#reader-progress').innerHTML=track(completedChapters(b),b.chapters.length);$('#reader-progress-label').textContent=completedChapters(b)+' / '+b.chapters.length+' completed';$('#reader-complete').hidden=!state.bookDone.includes(chapterKey(b.id,c.id));
}
function renderReaderQuiz(b,c){
 const s=activeReader,box=$('#reader-quiz');
 if(s.done){const passed=s.score===c.questions.length;box.innerHTML='<div class="feedback '+(passed?'good':'bad')+'"><h3>'+(passed?'🎉 Chapter completed!':'Read once more and retry.')+'</h3><p style="color:inherit">'+s.score+' / '+c.questions.length+' correct · '+(passed?(completedChapters(b)===b.chapters.length?'You have completed this book!':'बहुत बढ़िया! अगले chapter के लिए तैयार हो।'):'जवाबों को समझकर दोबारा कोशिश करो।')+'</p></div><div class="spacer"></div><button class="btn secondary small" id="reader-retry">Retry questions</button>';$('#reader-retry').onclick=()=>{activeReader={id:s.id,index:0,selected:null,score:0,done:false,options:c.questions.map(q=>mix(q.options))};renderReaderQuiz(b,c)};return}
 const q=c.questions[s.index],opts=s.options[s.index];box.innerHTML='<div class="flex-between"><h2>Reading quiz</h2><span class="badge">Question '+(s.index+1)+' / '+c.questions.length+'</span></div>'+track(s.index,c.questions.length)+'<div class="question">'+esc(q.question)+'</div><div class="choices">'+opts.map((o,i)=>'<button class="choice '+(s.selected!==null?(o===q.answer?'correct':i===s.selected?'incorrect':''):'')+'" data-reader-answer="'+i+'" '+(s.selected!==null?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+(s.selected!==null?'<div class="feedback '+(opts[s.selected]===q.answer?'good':'bad')+'">'+(opts[s.selected]===q.answer?'✅ Correct! ':'सही उत्तर: '+esc(q.answer)+' · ')+esc(q.explanation)+'</div><div class="quiz-footer"><small>'+s.score+' correct</small><button id="reader-next" class="btn small">'+(s.index===c.questions.length-1?'Finish chapter':'Next question →')+'</button></div>':'');
 box.querySelectorAll('[data-reader-answer]').forEach(button=>button.onclick=()=>{s.selected=+button.dataset.readerAnswer;if(opts[s.selected]===q.answer)s.score++;renderReaderQuiz(b,c)});
 if($('#reader-next'))$('#reader-next').onclick=()=>{if(s.index===c.questions.length-1){s.done=true;state.quizCount++;if(s.score===c.questions.length)award('bookDone',s.id,10);persist();renderReaderSidebar(b,c)}else{s.index++;s.selected=null}renderReaderQuiz(b,c)};
}
