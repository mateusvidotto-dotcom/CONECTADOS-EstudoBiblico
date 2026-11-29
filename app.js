import { books, sampleChapter, characters, timeline, places, dictionary, theology, courses, readingPlan, quiz } from './data.js';

const STORAGE_KEY = 'bsmo:v1';
const emptyState = { notes: [], favorites: [], highlights: [], completedDays: [], completedLessons: [], readingHistory: [], searchHistory: [], selectedTranslation: '', compareTranslation: '', theme: 'light', largeText: false };
let state = loadState();
let currentVerse = null;
let savedTab = 'favorites';
let quizIndex = 0;
let quizAnswers = [];
let quizLocked = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return saved && typeof saved === 'object' ? { ...emptyState, ...saved } : { ...emptyState };
  } catch { return { ...emptyState }; }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast('Não foi possível salvar. Verifique o espaço disponível no navegador.', 'error'); }
  updateGlobalCounters();
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function toast(message, type = 'success') {
  const region = document.getElementById('toastRegion');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  region.append(el);
  window.setTimeout(() => el.remove(), 3200);
}
function formatCount(n, one, many) { return `${n} ${n === 1 ? one : many}`; }

const viewTitles = {
  home: 'Início', journey: 'Conhecer Jesus', prayer: 'Momento de oração', about: 'Nossa identidade', reader: 'Leitor bíblico', study: 'Estudar passagem', search: 'Pesquisa bíblica',
  characters: 'Personagens', timeline: 'Cronologia', places: 'Lugares bíblicos', dictionary: 'Dicionário',
  theology: 'Teologia', courses: 'Cursos', plan: 'Plano de leitura', quiz: 'Questionários',
  notes: 'Caderno de estudo', saved: 'Favoritos e marcações', settings: 'Configurações'
};
function navigate(view) {
  if (!viewTitles[view]) return;
  document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === `view-${view}`));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.view === view));
  document.getElementById('currentSection').textContent = viewTitles[view];
  document.getElementById('content').scrollTop = 0;
  window.scrollTo(0, 0);
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobileScrim').classList.remove('visible');
  if (view === 'notes') renderNotes();
  if (view === 'saved') renderSaved();
  if (view === 'plan') renderPlan();
  if (view === 'home') renderHomeProgress();
  if (view === 'settings') syncSettings();
}
document.addEventListener('click', event => {
  const target = event.target.closest('[data-view]');
  if (target) { event.preventDefault(); navigate(target.dataset.view); }
});

// Navegação móvel
const sidebar = document.getElementById('sidebar');
const scrim = document.getElementById('mobileScrim');
function toggleMenu(open) {
  sidebar.classList.toggle('open', open);
  scrim.classList.toggle('visible', open);
}
document.getElementById('menuToggle').addEventListener('click', () => toggleMenu(!sidebar.classList.contains('open')));
scrim.addEventListener('click', () => toggleMenu(false));

// Aparência
function applyAppearance() {
  document.body.classList.toggle('dark-theme', state.theme === 'dark');
  document.body.classList.toggle('large-reader-text', !!state.largeText);
  document.getElementById('darkModeSetting').checked = state.theme === 'dark';
  document.getElementById('largeTextSetting').checked = !!state.largeText;
}
function syncSettings() {
  document.getElementById('darkModeSetting').checked = state.theme === 'dark';
  document.getElementById('largeTextSetting').checked = !!state.largeText;
}
document.getElementById('themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyAppearance(); persist();
});
document.getElementById('darkModeSetting').addEventListener('change', e => { state.theme = e.target.checked ? 'dark' : 'light'; applyAppearance(); persist(); });
document.getElementById('largeTextSetting').addEventListener('change', e => { state.largeText = e.target.checked; applyAppearance(); persist(); });
applyAppearance();

// Leitor bíblico: catálogo e traduções dinâmicos, sem inventar metadados ausentes.
const BIBLE_API = 'https://api.midvash.com/v1';
const bookSelect = document.getElementById('bookSelect');
const chapterSelect = document.getElementById('chapterSelect');
const translationSelect = document.getElementById('translationSelect');
const compareTranslationSelect = document.getElementById('compareTranslation');
let bibleBooks = [], bibleVersions = [];
let bibleVersion = state.selectedTranslation || '';
let compareVersion = state.compareTranslation || '';
let currentChapterData = null, currentChapterNumber = 1, readerRequest = 0, readerFont = 20;
const chapterCache = new Map();
const slugAliases = {
 'Gênesis':'genesis','Êxodo':'exodus','Levítico':'leviticus','Números':'numbers','Deuteronômio':'deuteronomy','Josué':'joshua','Juízes':'judges','Rute':'ruth','1 Samuel':'1-samuel','2 Samuel':'2-samuel','1 Reis':'1-kings','2 Reis':'2-kings','1 Crônicas':'1-chronicles','2 Crônicas':'2-chronicles','Esdras':'ezra','Neemias':'nehemiah','Ester':'esther','Jó':'job','Salmos':'psalms','Provérbios':'proverbs','Eclesiastes':'ecclesiastes','Cânticos':'song-of-solomon','Isaías':'isaiah','Jeremias':'jeremiah','Lamentações':'lamentations','Ezequiel':'ezekiel','Daniel':'daniel','Oseias':'hosea','Joel':'joel','Amós':'amos','Obadias':'obadiah','Jonas':'jonah','Miqueias':'micah','Naum':'nahum','Habacuque':'habakkuk','Sofonias':'zephaniah','Ageu':'haggai','Zacarias':'zechariah','Malaquias':'malachi',
 'Mateus':'matthew','Marcos':'mark','Lucas':'luke','João':'john','Atos':'acts','Romanos':'romans','1 Coríntios':'1-corinthians','2 Coríntios':'2-corinthians','Gálatas':'galatians','Efésios':'ephesians','Filipenses':'philippians','Colossenses':'colossians','1 Tessalonicenses':'1-thessalonians','2 Tessalonicenses':'2-thessalonians','1 Timóteo':'1-timothy','2 Timóteo':'2-timothy','Tito':'titus','Filemom':'philemon','Hebreus':'hebrews','Tiago':'james','1 Pedro':'1-peter','2 Pedro':'2-peter','1 João':'1-john','2 João':'2-john','3 João':'3-john','Judas':'jude','Apocalipse':'revelation'
};
async function apiJson(url){
 const response=await fetch(url,{headers:{Accept:'application/json'}});
 if(!response.ok)throw new Error('A fonte bíblica respondeu com status '+response.status);
 return response.json();
}
function normalizeApiBook(item,index){
 const localized=typeof item.name==='object'?(item.name['pt-br']||item.name.pt||Object.values(item.name)[0]):(item.name||item.bookName||books[index]?.name);
 const name=books.find(b=>b.name.toLocaleLowerCase('pt-BR')===String(localized).toLocaleLowerCase('pt-BR'))?.name||localized||books[index]?.name;
 const slug=typeof item.slug==='object'?(item.slug['pt-br']||item.slug.pt||Object.values(item.slug)[0]):item.slug;
 const testament=item.testament==='new'||item.testament==='NT'?'NT':item.testament==='old'||item.testament==='AT'?'AT':index<39?'AT':'NT';
 return {name,slug:slug||slugAliases[name],testament,chapters:Number(item.chapters||0),id:item.id};
}
function versionLabel(v){return (v.shortName?v.shortName+' · ':'')+v.name;}
async function loadBibleVersions(){
 translationSelect.innerHTML='<option value="">Carregando traduções…</option>';
 compareTranslationSelect.innerHTML='<option value="">Não comparar</option>';
 const payload=await apiJson(BIBLE_API+'/versions?language=pt-br');
 const items=payload.data||[];
 if(!Array.isArray(items)||!items.length)throw new Error('A API não retornou traduções em português.');
 bibleVersions=items.filter(v=>v.language==='pt-br'||v.language==='pt');
 if(!bibleVersions.length)throw new Error('A API não disponibilizou traduções em português nesta consulta.');
 const preferred=['alm1911','almeida-livre'];
 const chosen=bibleVersions.find(v=>v.slug===state.selectedTranslation)||bibleVersions.find(v=>preferred.includes(v.slug))||bibleVersions[0];
 bibleVersion=chosen.slug;state.selectedTranslation=bibleVersion;
 const optionHtml=bibleVersions.map(v=>'<option value="'+esc(v.slug)+'">'+esc(versionLabel(v))+'</option>').join('');
 translationSelect.innerHTML=optionHtml;translationSelect.value=bibleVersion;
 compareTranslationSelect.innerHTML='<option value="">Não comparar</option>'+optionHtml;
 compareVersion=bibleVersions.some(v=>v.slug===state.compareTranslation)&&state.compareTranslation!==bibleVersion?state.compareTranslation:'';
 compareTranslationSelect.value=compareVersion;state.compareTranslation=compareVersion;persist();
}
async function loadBookCatalog(){
 bookSelect.innerHTML='<option value="">Carregando livros…</option>';
 const payload=await apiJson(BIBLE_API+'/books'),items=payload.data||[];
 if(!Array.isArray(items)||items.length!==66)throw new Error('O catálogo bíblico não retornou os 66 livros esperados.');
 bibleBooks=items.map(normalizeApiBook).filter(b=>b.name&&b.slug&&Number.isInteger(b.chapters)&&b.chapters>0);
 if(bibleBooks.length!==66)throw new Error('O catálogo de livros veio incompleto ou sem metadados confiáveis de capítulos.');
 bookSelect.innerHTML='<optgroup label="Antigo Testamento">'+bibleBooks.filter(b=>b.testament==='AT').map(b=>'<option value="'+esc(b.name)+'">'+esc(b.name)+'</option>').join('')+'</optgroup><optgroup label="Novo Testamento">'+bibleBooks.filter(b=>b.testament==='NT').map(b=>'<option value="'+esc(b.name)+'">'+esc(b.name)+'</option>').join('')+'</optgroup>';
 bookSelect.value='Salmos';await loadBookChapters('Salmos',23);
}
async function loadBookChapters(bookName,preferred=1){
 const book=bibleBooks.find(b=>b.name===bookName);
 if(!book||!book.chapters||book.chapters<1){
  chapterSelect.innerHTML='<option value="">Capítulos indisponíveis</option>';chapterSelect.disabled=true;
  document.getElementById('scriptureText').innerHTML='<div class="reader-unavailable"><h3>Metadados do livro indisponíveis</h3><p>Não mostraremos números estimados de capítulos. Atualize o catálogo ou tente mais tarde.</p></div>';
  document.getElementById('chapterSubtitle').textContent='Estrutura do livro não confirmada';return;
 }
 chapterSelect.disabled=false;
 chapterSelect.innerHTML=Array.from({length:book.chapters},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join('');
 currentChapterNumber=Math.min(Math.max(1,preferred),book.chapters);chapterSelect.value=String(currentChapterNumber);
 await renderReader();
}
function currentBook(){return bibleBooks.find(b=>b.name===bookSelect.value)||null;}
async function fetchChapter(version,book,chapter){
 const key=version+':'+book.slug+':'+chapter;
 if(chapterCache.has(key))return chapterCache.get(key);
 const payload=await apiJson(BIBLE_API+'/'+encodeURIComponent(version)+'/'+encodeURIComponent(book.slug)+'/'+chapter);
 chapterCache.set(key,payload);return payload;
}
function verseTextAndNumber(verse,index){
 return typeof verse==='string'?{number:index+1,text:verse}:{number:Number(verse.verse||verse.number||index+1),text:verse.text||''};
}
function renderChapterVerses(data,book,chapter){
 const container=document.getElementById('scriptureText'),verses=data.verses||[];
 if(!verses.length){container.innerHTML='<div class="reader-unavailable"><h3>Capítulo não disponível</h3><p>A fonte não retornou versículos para esta referência.</p></div>';return;}
 container.innerHTML=verses.map((verse,i)=>{
  const item=verseTextAndNumber(verse,i),ref=book.name+' '+chapter+':'+item.number;
  const favorite=state.favorites.some(x=>x.ref===ref),highlight=state.highlights.some(x=>x.ref===ref);
  return '<button class="verse-line '+(currentVerse?.ref===ref?'selected ':'')+(highlight?'has-highlight':'')+'" data-verse="'+item.number+'" aria-label="Selecionar '+esc(ref)+'"><span class="verse-number">'+item.number+'</span><span class="verse-content">'+esc(item.text)+'</span><span class="verse-markers">'+(favorite?'★':'')+(highlight?'✦':'')+'</span></button>';
 }).join('');
 container.querySelectorAll('.verse-line').forEach(button=>button.addEventListener('click',()=>selectVerse(Number(button.dataset.verse))));
}
function renderComparison(primary,secondary,book,chapter){
 const panel=document.getElementById('translationComparison');
 if(!compareVersion||!secondary){panel.hidden=true;panel.innerHTML='';return;}
 const pVerses=primary.data?.verses||[],sVerses=secondary.data?.verses||[];
 const rows=Array.from({length:Math.max(pVerses.length,sVerses.length)},(_,i)=>{
  const a=verseTextAndNumber(pVerses[i]??'',i),b=verseTextAndNumber(sVerses[i]??'',i);
  return '<article class="compare-row"><div class="compare-verse-number">'+(a.number||b.number)+'</div><div class="compare-text"><span>'+esc(primary.data?.version||bibleVersion)+'</span><p>'+esc(a.text||'Versículo indisponível nesta versão.')+'</p></div><div class="compare-text"><span>'+esc(secondary.data?.version||compareVersion)+'</span><p>'+esc(b.text||'Versículo indisponível nesta versão.')+'</p></div></article>';
 }).join('');
 panel.hidden=false;
 panel.innerHTML='<div class="compare-heading"><div><span class="eyebrow">COMPARAÇÃO DE TRADUÇÕES</span><h3>'+esc(book.name)+' '+chapter+'</h3></div><button class="text-button" id="closeComparison">Fechar comparação ×</button></div>'+rows+'<p class="compare-credit">'+esc(primary.meta?.copyright||'')+' '+esc(secondary.meta?.copyright||'')+'</p>';
 document.getElementById('closeComparison').addEventListener('click',()=>{compareTranslationSelect.value='';compareVersion='';state.compareTranslation='';persist();panel.hidden=true;});
}
async function renderReader(){
 const request=++readerRequest,book=currentBook(),chapter=Number(chapterSelect.value||1);
 if(!book||!bibleVersion)return;
 currentChapterNumber=chapter;currentVerse=null;updateVerseTools();
 document.getElementById('chapterHeading').textContent=book.name+' '+chapter;
 document.getElementById('chapterSubtitle').textContent='Carregando texto bíblico…';
 document.getElementById('scriptureText').innerHTML='<div class="reader-loading" role="status">Carregando capítulo completo…</div>';
 document.getElementById('translationCredit').textContent='Consultando versão e licença…';
 document.getElementById('previousChapter').disabled=chapter<=1;document.getElementById('nextChapter').disabled=chapter>=book.chapters;
 try{
  const [primary,secondary]=await Promise.all([fetchChapter(bibleVersion,book,chapter),compareVersion&&compareVersion!==bibleVersion?fetchChapter(compareVersion,book,chapter).catch(error=>({error})):Promise.resolve(null)]);
  if(request!==readerRequest)return;
  const data=primary.data||{},meta=primary.meta||{};
  if(!Array.isArray(data.verses)||!data.verses.length)throw new Error('A resposta não contém a lista de versículos.');
  currentChapterData=data;
  document.getElementById('chapterHeading').textContent=(data.bookName||book.name)+' '+chapter;
  document.getElementById('chapterSubtitle').textContent=meta.reference||'Leitura bíblica';
  renderChapterVerses(data,book,chapter);
  const versionMeta=bibleVersions.find(v=>v.slug===(data.version||bibleVersion));
  document.getElementById('translationCredit').textContent=(meta.copyright||versionMeta?.copyright||'Crédito da tradução não informado pela API.')+' · Versão: '+(data.version||bibleVersion);
  if(secondary&&!secondary.error)renderComparison(primary,secondary,book,chapter);
  else if(compareVersion){const panel=document.getElementById('translationComparison');panel.hidden=false;panel.innerHTML='<p class="compare-unavailable">A segunda tradução não está disponível para este capítulo. A leitura principal continua normal.</p>';}
  else{document.getElementById('translationComparison').hidden=true;document.getElementById('translationComparison').innerHTML='';}
  state.readingHistory=state.readingHistory||[];
  const ref=book.name+' '+chapter;
  state.readingHistory=[{ref,openedAt:new Date().toISOString(),version:data.version||bibleVersion},...state.readingHistory.filter(x=>x.ref!==ref)].slice(0,100);
  state.lastRead=ref;persist();
 }catch(error){
  if(request!==readerRequest)return;currentChapterData=null;
  document.getElementById('chapterSubtitle').textContent='Não foi possível carregar este capítulo';
  document.getElementById('scriptureText').innerHTML='<div class="reader-unavailable"><h3>Não conseguimos acessar o texto agora.</h3><p>'+esc(error.message||'Verifique sua conexão e tente novamente.')+' Nenhum texto foi inventado ou substituído por uma amostra.</p><button class="button button-primary" id="retryChapter">Tentar novamente</button></div>';
  document.getElementById('retryChapter').addEventListener('click',renderReader);
  document.getElementById('translationCredit').textContent='Fonte: API Midvash · texto não carregado.';
 }
 updateVerseTools();
}
function selectVerse(number){
 const book=currentBook(),verses=currentChapterData?.verses||[];
 const item=verses.map(verseTextAndNumber).find(v=>v.number===number);
 if(!item)return;
 currentVerse={ref:book.name+' '+currentChapterNumber+':'+number,text:item.text};
 document.querySelectorAll('.verse-line').forEach(el=>el.classList.toggle('selected',Number(el.dataset.verse)===number));updateVerseTools();
}
function updateVerseTools(){
 const enabled=!!currentVerse;
 document.getElementById('selectedVerseTitle').textContent=enabled?currentVerse.ref:'Selecione um versículo';
 document.getElementById('selectedVerseText').textContent=enabled?'“'+currentVerse.text+'”':'Toque em um número de versículo para ver as ações e registrar uma nota.';
 ['saveVerse','highlightVerse','noteVerse','studyVerse'].forEach(id=>document.getElementById(id).disabled=!enabled);
 const saved=enabled&&state.favorites.some(x=>x.ref===currentVerse.ref),highlight=enabled&&state.highlights.some(x=>x.ref===currentVerse.ref);
 document.getElementById('saveVerse').innerHTML='<span>'+(saved?'★':'☆')+'</span> '+(saved?'Remover dos favoritos':'Salvar nos favoritos');
 document.getElementById('highlightVerse').innerHTML='<span>✦</span> '+(highlight?'Remover destaque':'Destacar passagem');
}
bookSelect.addEventListener('change',()=>loadBookChapters(bookSelect.value,1));
chapterSelect.addEventListener('change',renderReader);
translationSelect.addEventListener('change',()=>{bibleVersion=translationSelect.value;state.selectedTranslation=bibleVersion;if(compareVersion===bibleVersion){compareVersion='';compareTranslationSelect.value='';state.compareTranslation='';}chapterCache.clear();persist();renderReader();});
compareTranslationSelect.addEventListener('change',()=>{compareVersion=compareTranslationSelect.value;if(compareVersion===bibleVersion){compareVersion='';compareTranslationSelect.value='';toast('Escolha uma tradução diferente para comparar.','info');}state.compareTranslation=compareVersion;persist();renderReader();});
document.getElementById('saveVerse').addEventListener('click',()=>{if(!currentVerse)return;const exists=state.favorites.some(x=>x.ref===currentVerse.ref);state.favorites=exists?state.favorites.filter(x=>x.ref!==currentVerse.ref):[...state.favorites,{...currentVerse,savedAt:new Date().toISOString()}];persist();renderReader();toast(exists?'Favorito removido.':'Passagem salva nos favoritos.');});
document.getElementById('highlightVerse').addEventListener('click',()=>{if(!currentVerse)return;const exists=state.highlights.some(x=>x.ref===currentVerse.ref);state.highlights=exists?state.highlights.filter(x=>x.ref!==currentVerse.ref):[...state.highlights,{...currentVerse,color:'gold',savedAt:new Date().toISOString()}];persist();renderReader();toast(exists?'Destaque removido.':'Passagem destacada.');});
document.getElementById('noteVerse').addEventListener('click',()=>{if(!currentVerse)return;document.getElementById('noteReference').value=currentVerse.ref;document.getElementById('noteTitle').value='Anotação sobre '+currentVerse.ref;navigate('notes');document.getElementById('noteBody').focus();});
document.getElementById('studyVerse').addEventListener('click',()=>{if(!currentVerse)return;document.getElementById('studyReference').value=currentVerse.ref;navigate('study');});
document.getElementById('fontDown').addEventListener('click',()=>adjustReaderFont(-1));
document.getElementById('fontUp').addEventListener('click',()=>adjustReaderFont(1));
function adjustReaderFont(amount){readerFont=Math.max(16,Math.min(32,readerFont+amount));document.getElementById('scriptureText').style.setProperty('--reader-font',readerFont+'px');}
document.getElementById('readerFocus').addEventListener('click',()=>document.querySelector('.scripture-panel').classList.toggle('focus-mode'));
document.getElementById('copyReference').addEventListener('click',async()=>{const ref=currentVerse?.ref||bookSelect.value+' '+chapterSelect.value;try{await navigator.clipboard.writeText(ref);toast('Referência copiada.');}catch{toast('Não foi possível copiar automaticamente.','error');}});
document.getElementById('previousChapter').addEventListener('click',()=>{if(Number(chapterSelect.value)>1){chapterSelect.value=String(Number(chapterSelect.value)-1);renderReader();}});
document.getElementById('nextChapter').addEventListener('click',()=>{const max=Number(chapterSelect.options.length);if(Number(chapterSelect.value)<max){chapterSelect.value=String(Number(chapterSelect.value)+1);renderReader();}else toast('Este é o último capítulo do livro.','info');});
async function initializeBibleReader(){
 try{await Promise.all([loadBibleVersions(),loadBookCatalog()]);await renderReader();}
 catch(error){bookSelect.innerHTML='<option value="">Catálogo indisponível</option>';chapterSelect.innerHTML='<option value="">Indisponível</option>';chapterSelect.disabled=true;document.getElementById('scriptureText').innerHTML='<div class="reader-unavailable"><h3>Leitor temporariamente indisponível</h3><p>'+esc(error.message)+' Tente atualizar a página ou retornar mais tarde.</p><button class="button button-primary" id="retryCatalog">Tentar novamente</button></div>';document.getElementById('retryCatalog').addEventListener('click',initializeBibleReader);}
}
initializeBibleReader();

// Estudo por referência: texto recuperado da API, interpretação apenas quando houver material editorial.
async function resolveReference(reference,version=bibleVersion){
 const parsedResponse=await apiJson(BIBLE_API+'/parse?q='+encodeURIComponent(reference)+'&version='+encodeURIComponent(version));
 const parsed=parsedResponse.data;
 if(!parsed?.book_slug||!parsed?.chapter)throw new Error('A API não reconheceu esta referência.');
 const passageResponse=await apiJson(BIBLE_API+'/passages?refs='+encodeURIComponent(reference)+'&version='+encodeURIComponent(version));
 const passage=(passageResponse.data||[])[0];
 if(!passage||passage.error)throw new Error('A referência foi reconhecida, mas o texto não está disponível nesta versão.');
 return {parsed,passage,meta:passageResponse.meta||{}};
}
async function openBibleReference(reference){
 try{
  const resolved=await resolveReference(reference);
  const book=bibleBooks.find(b=>b.slug===resolved.parsed.book_slug)||bibleBooks.find(b=>b.id===resolved.parsed.bookId);
  if(!book)throw new Error('Livro não localizado no catálogo em português.');
  bookSelect.value=book.name;await loadBookChapters(book.name,resolved.parsed.chapter);navigate('reader');
  if(resolved.parsed.verse_start)selectVerse(Number(resolved.parsed.verse_start));
 }catch(error){toast(error.message||'Não foi possível abrir a referência.','error');}
}
document.getElementById('studyForm').addEventListener('submit',async e=>{
 e.preventDefault();const reference=document.getElementById('studyReference').value.trim(),target=document.getElementById('studyReferenceResult');
 if(!reference)return;target.innerHTML='<div class="reader-loading">Localizando a passagem e consultando o texto…</div>';
 try{
  const resolved=await resolveReference(reference),passage=resolved.passage,meta=resolved.meta;
  const lines=(passage.verses||[]).map((v,i)=>'<p><sup>'+(v.verse||i+1)+'</sup> '+esc(v.text||'')+'</p>').join('');
  target.innerHTML='<article class="study-reference-panel panel"><span class="eyebrow">TEXTO BÍBLICO · '+esc(passage.version||bibleVersion)+'</span><h2>'+esc(passage.reference||reference)+'</h2><div class="reference-passage-text">'+(lines||esc(passage.text||''))+'</div><small>'+esc(meta.copyright||'Consulte os créditos da versão no leitor.')+'</small><div class="study-prompts"><b>ROTEIRO DE OBSERVAÇÃO</b><p>1. O que o texto afirma explicitamente?</p><p>2. Quem fala, a quem se dirige e qual é o contexto imediato?</p><p>3. Que palavras, repetições, contrastes ou conectivos estruturam a passagem?</p><p>4. O que o texto não afirma necessariamente?</p></div><button class="button button-primary" id="openResolvedReference">Abrir no leitor bíblico</button></article>';
  document.getElementById('openResolvedReference').addEventListener('click',()=>openBibleReference(reference));
  if(/salmos?\s+23/i.test(reference))toast('O estudo editorial do Salmo 23 continua disponível abaixo.');else toast('Texto localizado. A análise exegética editorial desta referência ainda não foi publicada.','info');
 }catch(error){target.innerHTML='<div class="notice-card"><b>Referência não localizada</b><p>'+esc(error.message)+'</p></div>';toast('Não foi possível localizar a referência.','error');}
});
document.querySelectorAll('[data-reference]').forEach(btn=>btn.addEventListener('click',()=>{const ref=btn.dataset.reference;document.getElementById('studyReference').value=ref;document.getElementById('studyForm').requestSubmit();}));
// Pesquisa: conteúdo editorial local e referências bíblicas resolvidas pela API.
const searchIndex = [
 ...characters.map(c=>({type:'Personagem',title:c.name,desc:c.summary,ref:c.refs.join(' · '),view:'characters',keywords:c.name+' '+c.role+' '+c.tags.join(' ')})),
 ...places.map(p=>({type:'Lugar',title:p.name,desc:p.summary,ref:p.refs,view:'places',keywords:p.name+' '+p.region+' '+p.type})),
 ...dictionary.map(d=>({type:'Dicionário',title:d.term,desc:d.definition,ref:d.refs,view:'dictionary',keywords:d.term+' '+d.category})),
 ...theology.map(t=>({type:'Tema teológico',title:t.name,desc:t.desc,ref:t.refs,view:'theology',keywords:t.name+' '+t.desc})),
 {type:'Passagem',title:'Salmo 23',desc:'Poema de confiança que apresenta o Senhor como pastor e anfitrião.',ref:'Salmo 23:1–6',view:'reader',keywords:'salmo 23 pastor confiança vale mesa cuidado'},
 {type:'Passagem relacionada',title:'João 10',desc:'Discurso de Jesus com a imagem do bom pastor.',ref:'João 10:1–18',view:'study',keywords:'joão 10 pastor jesus bom pastor'}
];
function addSearchHistory(query){
 if(!query.trim())return;state.searchHistory=state.searchHistory||[];
 state.searchHistory=[query,...state.searchHistory.filter(x=>x!==query)].slice(0,8);persist();
 const history=document.getElementById('searchHistory');
 if(history)history.innerHTML='<span>BUSCAS RECENTES</span>'+state.searchHistory.map(x=>'<button type="button" data-search-history="'+esc(x)+'">'+esc(x)+'</button>').join('');
 history?.querySelectorAll('[data-search-history]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('advancedSearchInput').value=btn.dataset.searchHistory;performSearch(btn.dataset.searchHistory);}));
}
async function performSearch(query){
 const q=query.toLocaleLowerCase('pt-BR').trim(),box=document.getElementById('searchResults');
 if(!q){box.innerHTML='<div class="empty-state"><h3>Digite um termo para começar</h3><p>Pesquise temas e registros editoriais; referências exatas são resolvidas pela API bíblica.</p></div>';return;}
 addSearchHistory(query);
 const results=searchIndex.filter(item=>(item.title+' '+item.desc+' '+item.ref+' '+item.keywords).toLocaleLowerCase('pt-BR').includes(q));
 box.innerHTML='<div class="reader-loading">Pesquisando no catálogo local e verificando se a entrada é uma referência bíblica…</div>';
 let referenceResult='';
 try{
  const resolved=await resolveReference(query);
  referenceResult='<article class="result-card reference-result"><div class="result-index">†</div><div class="result-body"><span class="result-type">REFERÊNCIA BÍBLICA</span><h3>'+esc(resolved.passage.reference||query)+'</h3><p>'+esc(resolved.passage.text||'Passagem localizada na API bíblica.')+'</p><small>'+esc(resolved.passage.version||bibleVersion)+' · '+esc(resolved.meta.copyright||'crédito disponível no leitor')+'</small></div><button class="result-open" id="openSearchReference">↗</button></article>';
 }catch{}
 const localHtml=results.length?'<div class="results-summary">Conteúdo editorial: '+formatCount(results.length,'resultado','resultados')+'</div>'+results.map((r,i)=>'<article class="result-card"><div class="result-index">'+String(i+1).padStart(2,'0')+'</div><div class="result-body"><span class="result-type">'+esc(r.type)+'</span><h3>'+esc(r.title)+'</h3><p>'+esc(r.desc)+'</p><small>'+esc(r.ref)+'</small></div><button class="result-open" data-result-view="'+esc(r.view)+'" data-result-ref="'+esc(r.ref)+'" aria-label="Abrir '+esc(r.title)+'">↗</button></article>').join(''):'';
 box.innerHTML=(referenceResult?'<div class="results-summary">Referência bíblica encontrada</div>'+referenceResult:'')+localHtml||'<div class="empty-state"><h3>Nenhum resultado no catálogo editorial</h3><p>Esta versão ainda não possui busca textual de toda a Bíblia. Tente uma referência exata, como “João 3:16”, ou pesquise temas cadastrados.</p></div>';
 document.getElementById('openSearchReference')?.addEventListener('click',()=>openBibleReference(query));
 box.querySelectorAll('[data-result-view]').forEach(btn=>btn.addEventListener('click',()=>{if(btn.dataset.resultView==='reader'&&btn.dataset.resultRef)openBibleReference(btn.dataset.resultRef);else navigate(btn.dataset.resultView);}));
}
document.getElementById('globalSearchForm').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('globalSearchInput').value;document.getElementById('advancedSearchInput').value=q;navigate('search');performSearch(q);});
document.getElementById('advancedSearchForm').addEventListener('submit',e=>{e.preventDefault();performSearch(document.getElementById('advancedSearchInput').value);});
document.querySelectorAll('[data-search]').forEach(btn=>btn.addEventListener('click',()=>{const q=btn.dataset.search;document.getElementById('advancedSearchInput').value=q;performSearch(q);}));
if(state.searchHistory?.length){const history=document.getElementById('searchHistory');history.innerHTML='<span>BUSCAS RECENTES</span>'+state.searchHistory.map(x=>'<button type="button" data-search-history="'+esc(x)+'">'+esc(x)+'</button>').join('');history.querySelectorAll('[data-search-history]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('advancedSearchInput').value=btn.dataset.searchHistory;performSearch(btn.dataset.searchHistory);}));}
// Biblioteca: personagens, cronologia, lugares, dicionário e teologia
function renderCharacters() {
  document.getElementById('characterGrid').innerHTML = characters.map((c,i) => `<article class="character-card panel"><div class="character-avatar avatar-${i}">${c.name.slice(0,1)}</div><div class="character-info"><span class="eyebrow">${esc(c.period)}</span><h3>${esc(c.name)}</h3><p class="character-role">${esc(c.role)}</p><p>${esc(c.summary)}</p><div class="tag-row">${c.tags.map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><div class="character-refs"><b>REFERÊNCIAS</b>${c.refs.map(ref=>`<span>${esc(ref)}</span>`).join('')}</div><button class="text-button character-question" data-question="${esc(c.question)}">Questão para aprofundar <span>→</span></button></div></article>`).join('');
  document.querySelectorAll('.character-question').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('noteTitle').value=`Pesquisa: ${btn.dataset.question}`;document.getElementById('noteReference').value='';navigate('notes');document.getElementById('noteBody').focus();}));
}
function renderTimeline() {
  document.getElementById('timelineList').innerHTML = timeline.map(t=>`<article class="timeline-item"><div class="timeline-marker ${t.certainty}"></div><div class="timeline-content"><div class="timeline-meta"><span>${esc(t.date)}</span><span class="certainty-label ${t.certainty}">${t.certainty==='certain'?'MARCO HISTÓRICO':t.certainty==='debated'?'DATA DEBATIDA':'PERÍODO AMPLO'}</span></div><h3>${esc(t.period)}</h3><p>${esc(t.text)}</p><small>${esc(t.refs)}</small></div></article>`).join('');
}
function renderPlaces() {
  document.getElementById('placesGrid').innerHTML = places.map((p,i)=>`<article class="place-card panel"><div class="place-top"><span class="place-icon">${['⌖','⌂','⌁','◉','≈','⌘'][i]}</span><span class="place-type">${esc(p.type)}</span></div><h3>${esc(p.name)}</h3><div class="place-region">${esc(p.region)}</div><p>${esc(p.summary)}</p><div class="place-refs"><b>REFERÊNCIAS</b><span>${esc(p.refs)}</span></div></article>`).join('');
}
function renderDictionary(filter='') {
  const q=filter.toLocaleLowerCase('pt-BR');
  const data=dictionary.filter(d=>`${d.term} ${d.category} ${d.definition}`.toLocaleLowerCase('pt-BR').includes(q));
  document.getElementById('dictionaryGrid').innerHTML = data.length ? data.map(d=>`<article class="dictionary-card panel"><div class="dict-letter">${esc(d.term.slice(0,1))}</div><div><span class="eyebrow">${esc(d.category)}</span><h3>${esc(d.term)}</h3><p>${esc(d.definition)}</p><small>${esc(d.refs)}</small></div></article>`).join('') : '<div class="empty-state"><h3>Nenhum termo encontrado</h3><p>Experimente outra palavra.</p></div>';
}
document.getElementById('dictionarySearch').addEventListener('input',e=>renderDictionary(e.target.value));
function renderTheology() {
  document.getElementById('theologyGrid').innerHTML = theology.map(t=>`<article class="theology-card panel"><span class="eyebrow">${esc(t.level)}</span><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><div class="theology-refs"><b>FUNDAMENTOS PARA COMEÇAR</b><span>${esc(t.refs)}</span></div><button class="text-button" data-theology-note="${esc(t.name)}">Criar nota de estudo <span>→</span></button></article>`).join('');
  document.querySelectorAll('[data-theology-note]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('noteTitle').value=`Estudo: ${btn.dataset.theologyNote}`;navigate('notes');document.getElementById('noteBody').focus();}));
}
renderCharacters(); renderTimeline(); renderPlaces(); renderDictionary(); renderTheology();

// Cursos e progresso das aulas
function renderCourses() {
  document.getElementById('courseLevels').innerHTML = courses.map((c,i)=>{
    const done=c.lessons.filter((_,j)=>state.completedLessons.includes(`${i}-${j}`)).length;
    return `<article class="course-level panel"><div class="course-level-top"><span class="level-badge ${c.color}">${esc(c.level)}</span><span class="course-duration">${esc(c.duration)}</span></div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><div class="progress-meta"><span>${done} de ${c.lessons.length} aulas concluídas</span><strong>${Math.round(done/c.lessons.length*100)}%</strong></div><div class="progress-track"><span style="width:${done/c.lessons.length*100}%"></span></div><div class="lesson-list">${c.lessons.map((lesson,j)=>{const id=`${i}-${j}`,checked=state.completedLessons.includes(id);return `<label class="lesson-row"><input type="checkbox" data-lesson="${id}" ${checked?'checked':''}><span>${esc(lesson)}</span><small>${checked?'Concluída':'Marcar ao concluir'}</small></label>`;}).join('')}</div></article>`;
  }).join('');
  document.querySelectorAll('[data-lesson]').forEach(input=>input.addEventListener('change',()=>{const id=input.dataset.lesson;state.completedLessons=input.checked?[...new Set([...state.completedLessons,id])]:state.completedLessons.filter(x=>x!==id);persist();renderCourses();}));
}
renderCourses();

// Plano de leitura
function progressPercent() { return Math.round(state.completedDays.length / readingPlan.length * 100); }
function renderPlan() {
  const done = state.completedDays.length;
  document.getElementById('planDays').innerHTML = readingPlan.map(d=>`<div class="plan-day ${state.completedDays.includes(d.day)?'completed':''}"><div class="plan-day-number">${String(d.day).padStart(2,'0')}</div><div class="plan-day-copy"><span>DIA ${d.day} · ${esc(d.ref)}</span><b>${esc(d.title)}</b><small>${esc(d.prompt)}</small></div><label class="plan-check"><input type="checkbox" data-plan-day="${d.day}" ${state.completedDays.includes(d.day)?'checked':''}><span>${state.completedDays.includes(d.day)?'Concluído':'Concluir'}</span></label></div>`).join('');
  document.querySelectorAll('[data-plan-day]').forEach(input=>input.addEventListener('change',()=>{const day=Number(input.dataset.planDay);state.completedDays=input.checked?[...new Set([...state.completedDays,day])]:state.completedDays.filter(x=>x!==day);persist();renderPlan();}));
  const percent=progressPercent();document.getElementById('planRingNumber').textContent=`${percent}%`;document.getElementById('progressRing').style.setProperty('--progress',`${percent*3.6}deg`);document.getElementById('planAsideText').textContent=`${done} de ${readingPlan.length} leituras concluídas. O plano pode ser feito no seu ritmo.`;
}
function renderHomeProgress() {
  const done=state.completedDays.length, percent=progressPercent();
  document.getElementById('planProgressLabel').textContent=`${done} de ${readingPlan.length} leituras concluídas`;
  document.getElementById('planProgressPercent').textContent=`${percent}%`;
  document.getElementById('planProgressBar').style.width=`${percent}%`;
  document.getElementById('homeDayStrip').innerHTML=readingPlan.map(d=>`<div class="day-cell ${state.completedDays.includes(d.day)?'done':''}"><span>${d.day}</span><b>${state.completedDays.includes(d.day)?'✓':'·'}</b></div>`).join('');
}
document.getElementById('resetPlan').addEventListener('click',()=>{if(!confirm('Reiniciar o progresso deste plano?'))return;state.completedDays=[];persist();renderPlan();toast('Progresso do plano reiniciado.');});
renderPlan();renderHomeProgress();
document.getElementById('homeVerseSave').addEventListener('click',()=>{const ref='Salmo 23:1';const exists=state.favorites.some(x=>x.ref===ref);state.favorites=exists?state.favorites.filter(x=>x.ref!==ref):[...state.favorites,{ref,text:sampleChapter.verses[0],savedAt:new Date().toISOString()}];persist();updateHomeVerseButton();toast(exists?'Passagem removida dos favoritos.':'Salmo 23:1 salvo.');});
function updateHomeVerseButton(){const exists=state.favorites.some(x=>x.ref==='Salmo 23:1');document.getElementById('homeVerseSave').textContent=exists?'★':'☆';}

// Questionário
function renderQuiz() {
  const q=quiz[quizIndex], wrap=document.getElementById('quizQuestion');
  document.getElementById('quizCounter').textContent=`QUESTÃO ${quizIndex+1} DE ${quiz.length}`;
  document.getElementById('quizProgress').style.width=`${(quizIndex/quiz.length)*100}%`;
  document.getElementById('quizFeedback').innerHTML='';
  document.getElementById('quizNext').disabled=true;
  document.getElementById('quizNext').textContent='Responder para continuar';
  document.getElementById('quizRestart').hidden=true;
  quizLocked=false;
  wrap.innerHTML=`<h2>${esc(q.q)}</h2><div class="quiz-options">${q.options.map((opt,i)=>`<button class="quiz-option" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${esc(opt)}</button>`).join('')}</div>`;
  wrap.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>chooseAnswer(Number(button.dataset.answer))));
}
function chooseAnswer(answer) {
  if(quizLocked)return;quizLocked=true;
  const q=quiz[quizIndex],correct=answer===q.answer;quizAnswers[quizIndex]=correct;
  document.querySelectorAll('.quiz-option').forEach(button=>{const n=Number(button.dataset.answer);button.disabled=true;if(n===q.answer)button.classList.add('correct');if(n===answer&&!correct)button.classList.add('incorrect');});
  document.getElementById('quizFeedback').innerHTML=`<div class="feedback-inner ${correct?'good':'careful'}"><b>${correct?'Correto!':'Vamos revisar.'}</b><p>${esc(q.explain)}</p></div>`;
  const next=document.getElementById('quizNext');next.disabled=false;next.textContent=quizIndex===quiz.length-1?'Ver resultado':'Próxima questão';
}
document.getElementById('quizNext').addEventListener('click',()=>{
  if(!quizLocked)return;
  if(quizIndex<quiz.length-1){quizIndex++;renderQuiz();}
  else{
    const score=quizAnswers.filter(Boolean).length;
    document.getElementById('quizQuestion').innerHTML=`<div class="quiz-result"><span>✓</span><h2>${score} de ${quiz.length} respostas corretas</h2><p>${score===quiz.length?'Excelente leitura do conteúdo.':score>=2?'Bom trabalho. Revise as explicações para consolidar os conceitos.':'Use as explicações como guia e tente novamente.'}</p></div>`;
    document.getElementById('quizFeedback').innerHTML='';document.getElementById('quizProgress').style.width='100%';document.getElementById('quizCounter').textContent='QUESTIONÁRIO CONCLUÍDO';
    document.getElementById('quizNext').disabled=true;document.getElementById('quizNext').textContent='Concluído';document.getElementById('quizRestart').hidden=false;
  }
});
document.getElementById('quizRestart').addEventListener('click',()=>{quizIndex=0;quizAnswers=[];renderQuiz();});
renderQuiz();

// Caderno de notas: CRUD local
const noteForm=document.getElementById('noteForm');
noteForm.addEventListener('submit',e=>{
  e.preventDefault();
  const note={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title:document.getElementById('noteTitle').value.trim(),reference:document.getElementById('noteReference').value.trim(),category:document.getElementById('noteCategory').value,body:document.getElementById('noteBody').value.trim(),createdAt:new Date().toISOString()};
  if(!note.title||!note.body)return;
  state.notes.unshift(note);persist();noteForm.reset();renderNotes();toast('Anotação salva neste dispositivo.');
});
function renderNotes() {
  const q=document.getElementById('notesFilter').value.toLocaleLowerCase('pt-BR');
  const list=state.notes.filter(n=>`${n.title} ${n.reference} ${n.category} ${n.body}`.toLocaleLowerCase('pt-BR').includes(q));
  document.getElementById('notesCount').textContent=formatCount(state.notes.length,'anotação','anotações');
  const box=document.getElementById('notesList');
  if(!list.length){box.innerHTML='<div class="empty-state compact-empty"><span>✎</span><h3>Nenhuma anotação por aqui</h3><p>Crie sua primeira nota para registrar o que observou no texto.</p></div>';return;}
  box.innerHTML=list.map(n=>`<article class="note-card panel"><div class="note-card-top"><span class="note-category">${esc(n.category)}</span><button class="note-delete" data-delete-note="${esc(n.id)}" aria-label="Excluir anotação">×</button></div><h3>${esc(n.title)}</h3>${n.reference?`<span class="note-reference">${esc(n.reference)}</span>`:''}<p>${esc(n.body).replace(/\n/g,'<br>')}</p><small>${new Date(n.createdAt).toLocaleDateString('pt-BR')}</small></article>`).join('');
  box.querySelectorAll('[data-delete-note]').forEach(btn=>btn.addEventListener('click',()=>{state.notes=state.notes.filter(n=>n.id!==btn.dataset.deleteNote);persist();renderNotes();toast('Anotação excluída.');}));
}
document.getElementById('notesFilter').addEventListener('input',renderNotes);

// Favoritos e destaques
function updateGlobalCounters(){document.getElementById('favoriteCount').textContent=state.favorites.length;document.getElementById('highlightCount').textContent=state.highlights.length;updateHomeVerseButton();}
function renderSaved(){
  document.querySelectorAll('[data-saved-tab]').forEach(b=>b.classList.toggle('active',b.dataset.savedTab===savedTab));
  const data=savedTab==='favorites'?state.favorites:state.highlights;
  const box=document.getElementById('savedList');
  if(!data.length){box.innerHTML=`<div class="empty-state"><span>${savedTab==='favorites'?'☆':'✦'}</span><h3>${savedTab==='favorites'?'Nenhum favorito salvo':'Nenhum destaque criado'}</h3><p>Abra o leitor, selecione um versículo e use as ferramentas de passagem.</p><button class="button button-primary" data-view="reader">Ir para o leitor</button></div>`;return;}
  box.innerHTML=data.map(item=>`<article class="saved-card panel"><div class="saved-symbol">${savedTab==='favorites'?'☆':'✦'}</div><div><span class="eyebrow">${savedTab==='favorites'?'FAVORITO':'DESTAQUE'}</span><h3>${esc(item.ref)}</h3><p>“${esc(item.text)}”</p></div><button class="saved-remove" data-remove-saved="${esc(item.ref)}" aria-label="Remover ${esc(item.ref)}">×</button></article>`).join('');
  box.querySelectorAll('[data-remove-saved]').forEach(btn=>btn.addEventListener('click',()=>{const ref=btn.dataset.removeSaved;if(savedTab==='favorites')state.favorites=state.favorites.filter(x=>x.ref!==ref);else state.highlights=state.highlights.filter(x=>x.ref!==ref);persist();renderSaved();toast('Item removido.');}));
}
document.querySelectorAll('[data-saved-tab]').forEach(btn=>btn.addEventListener('click',()=>{savedTab=btn.dataset.savedTab;renderSaved();}));
updateGlobalCounters();

// Backup e importação
function downloadFile(filename, content, type='application/json') {
  const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}
document.getElementById('exportData').addEventListener('click',()=>{downloadFile('conectados-backup.json',JSON.stringify({app:'CONECTADOS',version:'0.3.0',exportedAt:new Date().toISOString(),data:state},null,2));toast('Backup exportado.');});
document.getElementById('importData').addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{if(file.size>2*1024*1024)throw new Error('Arquivo muito grande');const parsed=JSON.parse(await file.text());const incoming=parsed.data||parsed;const arrays=['notes','favorites','highlights','completedDays','completedLessons','readingHistory','searchHistory'];if(!incoming||typeof incoming!=='object'||arrays.some(key=>incoming[key]!==undefined&&!Array.isArray(incoming[key])))throw new Error('Formato inválido');for(const key of ['notes','favorites','highlights'])if((incoming[key]||[]).length>10000)throw new Error('Limite de registros excedido');if((incoming.notes||[]).some(n=>typeof n!=='object'||typeof n.body!=='string'||n.body.length>20000))throw new Error('Anotação inválida');
    state={...emptyState,...incoming};persist();applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderCourses();renderReader();toast('Backup importado e validado.');
  }catch{toast('Arquivo de backup inválido ou incompatível.','error');}finally{e.target.value='';}
});
document.getElementById('clearData').addEventListener('click',()=>{if(!confirm('Apagar notas, favoritos, destaques e progresso salvos neste navegador? Essa ação não pode ser desfeita.'))return;state={...emptyState};persist();applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderReader();toast('Dados locais apagados.');});


// Diário de oração: o registro é armazenado como anotação local, sem envio a servidores.
const prayerForm = document.getElementById('prayerForm');
if (prayerForm) {
  prayerForm.addEventListener('submit', event => {
    event.preventDefault();
    const body = document.getElementById('prayerText').value.trim();
    if (!body) { toast('Escreva uma reflexão ou oração antes de guardar.', 'info'); return; }
    const id = globalThis.crypto?.randomUUID?.() || String(Date.now());
    state.notes.unshift({ id, title: 'Meu momento de oração', reference: '', category: 'Oração', body, createdAt: new Date().toISOString() });
    persist();
    prayerForm.reset();
    toast('Seu registro foi guardado no caderno deste dispositivo.');
  });
}

// Abertura cinematográfica: exibida na primeira visita e disponível para rever na página de identidade.
const introScreen = document.getElementById('introScreen');
const introEnter = document.getElementById('enterExperience');
const introSkip = document.getElementById('skipIntro');
let introReturnFocus = null;
function showIntro(force = false) {
  if (!introScreen) return;
  if (!force) {
    try { if (localStorage.getItem('conectados:introSeen') === 'true') { introScreen.classList.remove('is-visible'); introScreen.setAttribute('aria-hidden', 'true'); document.body.classList.remove('intro-active'); return; } }
    catch { /* A abertura continua disponível mesmo quando o armazenamento está bloqueado. */ }
  }
  introReturnFocus = document.activeElement;
  introScreen.classList.add('is-visible');
  document.body.classList.add('intro-active');
  introScreen.setAttribute('aria-hidden', 'false');
  introEnter?.focus();
}
function closeIntro() {
  if (!introScreen) return;
  introScreen.classList.remove('is-visible');
  introScreen.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('intro-active');
  try { localStorage.setItem('conectados:introSeen', 'true'); } catch { /* Sem persistência, a pessoa ainda pode entrar normalmente. */ }
  if (introReturnFocus && typeof introReturnFocus.focus === 'function') introReturnFocus.focus();
}
introEnter?.addEventListener('click', () => { closeIntro(); navigate('home'); });
introSkip?.addEventListener('click', closeIntro);
introScreen?.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const controls = [introEnter, introSkip].filter(Boolean);
  const first = controls[0], last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
document.getElementById('replayIntro')?.addEventListener('click', () => showIntro(true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && introScreen?.classList.contains('is-visible')) closeIntro();
});
showIntro();

// Inicialização de elementos que dependem do estado.
function renderAllDynamic(){updateGlobalCounters();updateHomeVerseButton();renderHomeProgress();}
renderAllDynamic();

/* Conta e sincronização opcional — só ativa com Supabase configurado e RLS instalado. */
let cloudClient=null,cloudUser=null,cloudReady=false,cloudSyncTimer=null;
async function configureCloud(){
 try{
  const cfg=await import('./supabase-config.js');
  if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||cfg.SUPABASE_URL.includes('SEU-PROJETO'))return false;
  const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');
  cloudClient=createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const {data:{session}}=await cloudClient.auth.getSession();
  if(session?.user){cloudUser=session.user;await pullCloudData();}
  cloudClient.auth.onAuthStateChange(async(_event,session)=>{cloudUser=session?.user||null;if(cloudUser)await pullCloudData();updateAccountUI();});
  cloudReady=true;updateAccountUI();return true;
 }catch(error){console.info('Sincronização ainda não configurada.',error);return false;}
}
async function pullCloudData(){
 if(!cloudClient||!cloudUser)return;
 const {data,error}=await cloudClient.from('user_study_data').select('data').eq('user_id',cloudUser.id).maybeSingle();
 if(error){toast('Não foi possível carregar seus dados na nuvem.','error');return;}
 if(data?.data&&typeof data.data==='object'){
  state={...emptyState,...data.data};try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{}
  applyAppearance();renderNotes();renderSaved();renderPlan();renderHomeProgress();renderReader();updateGlobalCounters();
 }
 updateAccountUI();
}
async function pushCloudData(){
 if(!cloudClient||!cloudUser)return;
 const {error}=await cloudClient.from('user_study_data').upsert({user_id:cloudUser.id,data:state,updated_at:new Date().toISOString()},{onConflict:'user_id'});
 if(error)toast('Os dados continuam salvos neste dispositivo, mas a sincronização falhou.','error');
}
function updateAccountUI(){
 const status=document.getElementById('privacyStatus'),userBox=document.getElementById('accountUser'),form=document.getElementById('accountForm'),signOut=document.getElementById('signOutButton');
 if(cloudUser){status.innerHTML='<span class="privacy-dot"></span><span>Sincronizado com '+esc(cloudUser.email||'sua conta')+'</span>';userBox.hidden=false;userBox.textContent='Conta conectada: '+(cloudUser.email||'');form.hidden=true;signOut.hidden=false;document.getElementById('accountFeedback').textContent='Seus dados estão vinculados à sua conta.';}
 else{status.innerHTML='<span class="privacy-dot"></span><span>Dados salvos neste dispositivo</span>';userBox.hidden=true;form.hidden=false;signOut.hidden=true;}
}
function openAccount(){const modal=document.getElementById('accountModal');modal.classList.add('visible');modal.setAttribute('aria-hidden','false');document.getElementById('accountEmail').focus();}
function closeAccount(){const modal=document.getElementById('accountModal');modal.classList.remove('visible');modal.setAttribute('aria-hidden','true');}
document.getElementById('accountButton')?.addEventListener('click',openAccount);
document.getElementById('sidebarAccountButton')?.addEventListener('click',openAccount);
document.getElementById('closeAccount')?.addEventListener('click',closeAccount);
document.querySelectorAll('[data-close-account]').forEach(el=>el.addEventListener('click',closeAccount));
document.getElementById('accountForm')?.addEventListener('submit',async event=>{
 event.preventDefault();
 const feedback=document.getElementById('accountFeedback'),email=document.getElementById('accountEmail').value.trim();
 if(!cloudReady||!cloudClient){feedback.textContent='O login ainda não está ativado. O administrador precisa configurar Supabase e aplicar o arquivo supabase-schema.sql. Seus dados locais continuam disponíveis.';toast('Login não configurado no projeto.','info');return;}
 const {error}=await cloudClient.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
 feedback.textContent=error?'Não foi possível enviar o link: '+error.message:'Enviamos um link de acesso para '+email+'. Abra seu e-mail para confirmar.';
});
document.getElementById('signOutButton')?.addEventListener('click',async()=>{if(cloudClient)await cloudClient.auth.signOut();cloudUser=null;updateAccountUI();closeAccount();toast('Você saiu da sua conta.');});
const originalPersist=persist;
persist=function(){
 originalPersist();
 if(cloudClient&&cloudUser){clearTimeout(cloudSyncTimer);cloudSyncTimer=setTimeout(pushCloudData,900);}
};
configureCloud();
