'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const data = JSON.parse($('#portfolio-data').textContent);
const root = document.documentElement;
const themeBtn = $('#theme-toggle');
function setTheme(theme, persist = false) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeBtn.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  themeBtn.innerHTML = dark ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.6 15A8.8 8.8 0 0 1 9 3.4 9 9 0 1 0 20.6 15Z"/></svg>';
  $('meta[name="theme-color"]').content = dark ? '#1a201b' : '#f5f3ea';
  if (persist) { try { localStorage.setItem('sc-theme', theme); } catch {} }
}
let savedTheme; try { savedTheme = localStorage.getItem('sc-theme'); } catch {}
setTheme(savedTheme === 'dark' ? 'dark' : 'light');
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
const nav = $('#site-nav'), menu = $('#menu-toggle');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label','Open navigation'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); });
$$('nav a').forEach(a => a.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (innerWidth > 760) closeMenu(); });
let scrollPending = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#reading-progress').style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
  const links = $$('nav a'); let active = null;
  for (const link of links) { const section = $(link.hash); if (section && section.getBoundingClientRect().top <= 135) active = link; }
  links.forEach(link => { link.classList.toggle('active', link === active); if (link === active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  scrollPending = false;
}
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateScroll); } }, {passive:true}); updateScroll();
let category = 'All';
const cards = $$('.project-card'), projectInput = $('#project-search');
function filterProjects() {
  const q = projectInput.value.trim().toLowerCase(); let count = 0;
  cards.forEach(card => { const match = (category === 'All' || card.dataset.category === category) && card.dataset.search.toLowerCase().includes(q); card.hidden = !match; if (match) count++; });
  $('#project-count').textContent = `${count} project${count === 1 ? '' : 's'}`;
  $('#no-projects').hidden = count !== 0; $('.project-grid').hidden = count === 0;
  $$('.filter').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
  updateScroll();
}
$$('.filter').forEach(b => b.addEventListener('click', () => { category = b.dataset.filter; filterProjects(); }));
projectInput.addEventListener('input', filterProjects);
$('#reset-projects').addEventListener('click', () => { category = 'All'; projectInput.value = ''; filterProjects(); projectInput.focus(); });
const certs = $$('.certificate'), certToggle = $('#toggle-certs');
let expanded = false;
function updateCerts() { certs.forEach((c,i) => c.hidden = !expanded && i >= 4); certToggle.textContent = expanded ? 'Show fewer certificates −' : `Show all ${certs.length} certificates +`; certToggle.setAttribute('aria-expanded', String(expanded)); updateScroll(); }
if (certs.length > 4) { certToggle.hidden = false; updateCerts(); certToggle.addEventListener('click', () => { expanded = !expanded; updateCerts(); }); }
const detail = $('#detail-dialog'), imageDialog = $('#image-dialog'), search = $('#search-dialog');
let trigger = null;
function openDialog(dialog) { if (dialog.open) { dialog.scrollTop = 0; $('[data-close]', dialog)?.focus({preventScroll:true}); return; } const current = $('dialog[open]'); if (current) current.close(); trigger = document.activeElement; dialog.showModal(); document.body.style.overflow = 'hidden'; }
$$('dialog').forEach(d => { $('[data-close]',d).addEventListener('click', () => d.close()); d.addEventListener('click', ev => { if (ev.target === d) d.close(); }); d.addEventListener('close', () => { if (!$('dialog[open]')) { document.body.style.overflow = ''; if (trigger instanceof HTMLElement && document.contains(trigger)) trigger.focus({preventScroll:true}); } }); });
function node(tag,text,cls) { const el = document.createElement(tag); if (text) el.textContent = text; if(cls) el.className = cls; return el; }
function showProject(id) {
  const p = data.projects.find(x => x.id === id); if (!p) return;
  const content = $('#detail-content'); content.replaceChildren();
  content.append(node('div',`${p.category} / ${p.status}`,'mono'));
  const title = node('h2',p.name); title.id = 'detail-title'; content.append(title,node('p',p.description),node('h3','Project overview'),node('p',p.detail),node('h3','Technology'));
  const tech = node('div','','tags'); p.tech.forEach(t => tech.append(node('span',t))); content.append(tech);
  function section(label, items, cls) {
    if (!items?.length) return;
    content.append(node('h3', `${label} (${items.length})`));
    const list = node('ol', '', `case-list ${cls}`);
    items.forEach(([heading, description]) => { const li = node('li'); const body = node('div'); body.append(node('strong', heading), node('p', description)); li.append(body); list.append(li); });
    content.append(list);
  }
  section('Implementation & project highlights', p.highlights, 'implemented');
  if (p.engineeringFocus?.length) {
    content.append(node('p', 'The following topics explain the technical reasoning and evaluation considerations relevant to this project. They are not additional completed-feature claims.', 'case-note'));
    section('Engineering concepts & trade-offs', p.engineeringFocus, 'concepts');
  }
  if (p.url) { const a = node('a','View repository ↗','primary dialog-cta'); a.href=p.url; a.target='_blank'; a.rel='noopener noreferrer'; content.append(a); }
  if (p.id === 'voice') {
    content.append(node('h3','Industry recognition'),node('p','AMD Developer featured this modular voice AI pipeline in a LinkedIn post.'));
    const feature=node('a','Read the AMD Developer feature ↗','text-link');feature.href='#amd-developer-spotlight';feature.addEventListener('click',()=>detail.close());content.append(feature);
  }
  openDialog(detail); detail.scrollTop = 0;
}
function showNote(id) {
  const n = data.notes.find(x => x.id === id); if(!n) return;
  const content = $('#detail-content'); content.replaceChildren(node('div',`${n.category} / ${n.duration}`,'mono'));
  const title = node('h2',n.title); title.id='detail-title'; content.append(title,node('p',n.description));
  n.body.forEach(([h,p]) => content.append(node('h3',h),node('p',p))); openDialog(detail);
}
$$('[data-project]').forEach(b => b.addEventListener('click',()=>showProject(b.dataset.project)));
$$('[data-note]').forEach(b => b.addEventListener('click',()=>showNote(b.dataset.note)));
$$('[data-certificate]').forEach(b => b.addEventListener('click',()=>{ $('#image-title').textContent = b.dataset.title; $('#preview-image').src=b.dataset.certificate; $('#preview-image').alt=b.dataset.title; $('#open-image').href=b.dataset.certificate; openDialog(imageDialog); }));
const entries = [ ['Work','Projects','#work'],['Recognition','Achievements','#recognition'],['Credentials','Badges, certifications','#credentials'],['About','Education, skills','#about'],['Technical notes','Writing','#notes'],['Contact','Email, GitHub, LinkedIn','#contact'] ].map(([title,kind,hash])=>({title,kind,action:()=>{search.close(); location.hash=hash;}}));
entries.unshift({title:'Featured by AMD Developer — Building a Voice AI Agent',kind:'Industry feature',keywords:'AMD LinkedIn spotlight recognition MI300X ROCm Whisper Qdrant vLLM Kokoro press media voice assistant',action:()=>{search.close();location.hash='#amd-developer-spotlight';document.getElementById('amd-developer-spotlight').scrollIntoView();}});
data.projects.forEach(p=>entries.push({title:p.name,kind:p.category,keywords:`${p.description} ${p.tech.join(' ')} ${[...(p.highlights||[]), ...(p.engineeringFocus||[])].flat().join(' ')}`,action:()=>showProject(p.id)}));
data.notes.forEach(n=>entries.push({title:n.title,kind:'Note',keywords:n.description,action:()=>showNote(n.id)}));

// V4: credential directory, project associations and global search.
const credentialCards = $$('[data-cred-card]');
const credSearch = $('#credential-search'), credIssuer = $('#credential-issuer'), credDomain = $('#credential-domain'), credTier = $('#credential-tier');
function filterCredentials() {
  const q = credSearch.value.trim().toLowerCase(); let count = 0;
  credentialCards.forEach(card => {
    const c = data.credentials.find(x => x.id === card.dataset.credCard);
    const text = [c.title,c.issuer,c.domain,c.tier,c.description].join(' ').toLowerCase();
    const match = text.includes(q) && (credIssuer.value === 'All' || c.issuer === credIssuer.value) && (credDomain.value === 'All' || c.domain === credDomain.value) && (credTier.value === 'All' || c.tier === credTier.value);
    card.hidden = !match; if(match) count++;
  });
  $('#credential-count').textContent = `${count} of ${credentialCards.length} credentials`;
  $('#credential-empty').hidden = count !== 0; $('.cred-library').hidden = count === 0; updateScroll();
}
credSearch.addEventListener('input',filterCredentials);
[credIssuer,credDomain,credTier].forEach(el => el.addEventListener('change',filterCredentials));
$('#credential-reset').addEventListener('click',()=>{credSearch.value='';credIssuer.value=credDomain.value=credTier.value='All';filterCredentials();credSearch.focus();});
function displayDate(value){return value ? new Date(value+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}) : 'Not listed';}
function showCredential(id){
  const c=data.credentials.find(x=>x.id===id); if(!c)return;
  const content=$('#detail-content'); content.replaceChildren();
  const head=node('div','','credential-detail-header'), thumb=node('div','','cred-thumb'), img=node('img'); img.src=c.image;img.alt=c.title+' badge';thumb.append(img);
  const text=node('div');const heading=node('h2',c.title);heading.id='detail-title';text.append(node('div',c.issuer+' / '+c.tier,'mono'),heading);head.append(thumb,text);content.append(head,node('p',c.description));
  const meta=node('dl','','credential-meta');
  [['Issuer',c.issuer],['Skill domain',c.domain],['Issue date',displayDate(c.issued)],['Expiration',displayDate(c.expires)]].forEach(([k,v])=>{const div=node('div');div.append(node('dt',k),node('dd',v));meta.append(div);});content.append(meta);
  if(c.url){const a=node('a','View public credential ↗','primary');a.href=c.url;a.target='_blank';a.rel='noopener noreferrer';content.append(a);}else{content.append(node('p','No individual public verification link has been supplied for this badge.','case-note'));}
  const related=c.related.map(id=>data.projects.find(p=>p.id===id)).filter(Boolean);
  if(related.length){content.append(node('h3','Related project work'),node('p','These projects share relevant skills or concepts; they are not claimed as assessment work for this credential.'));const list=node('div','','related-credentials');related.forEach(p=>{const b=node('button');b.type='button';b.append(node('span',p.name),node('span','↗'));b.addEventListener('click',()=>showProject(p.id));list.append(b);});content.append(list);}
  content.append(node('p',c.imageSource+'.','cred-source-note'));openDialog(detail);detail.scrollTop=0;
}
$$('[data-credential]').forEach(b=>b.addEventListener('click',()=>showCredential(b.dataset.credential)));
data.credentials.forEach(c=>entries.push({title:c.title,kind:'Credential',keywords:`${c.issuer} ${c.domain} ${c.tier} ${c.description}`,action:()=>showCredential(c.id)}));

const siteInput=$('#site-search'), results=$('#search-results');
function searchSite() { const q=siteInput.value.trim().toLowerCase(); const matches=entries.filter(item=>`${item.title} ${item.kind} ${item.keywords||''}`.toLowerCase().includes(q)).slice(0,10); results.replaceChildren(); matches.forEach(item=>{const b=node('button','','search-result'); b.type='button'; b.append(node('span',item.title),node('small',item.kind)); b.addEventListener('click',item.action); results.append(b);}); if(!matches.length) results.append(node('p','No matching results. Try another keyword.')); }
function openSearch(){ if(search.open) return; siteInput.value=''; searchSite(); openDialog(search); siteInput.focus(); }
$('#open-search').addEventListener('click',openSearch); siteInput.addEventListener('input',searchSite); siteInput.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'){ev.preventDefault(); $('.search-result',results)?.focus();} if(ev.key==='Enter'){ev.preventDefault(); $('.search-result',results)?.click();}});
document.addEventListener('keydown',ev=>{ if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault(); openSearch();} if(ev.key==='Escape')closeMenu(); });
$('#copy-email').addEventListener('click',async()=>{ const email=$('#email-display').textContent; try { if(!navigator.clipboard) throw Error('Unavailable'); await navigator.clipboard.writeText(email); $('#copy-email').textContent='Copied!'; $('#copy-status').textContent='Email copied to clipboard.'; setTimeout(()=>$('#copy-email').textContent='Copy email',2000); } catch { const range=document.createRange(); range.selectNodeContents($('#email-display')); const sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(range); $('#copy-status').textContent='Email selected; press Control or Command C to copy.'; $('#copy-email').textContent='Email selected — copy'; } });
$('#year').textContent = new Date().getFullYear();
