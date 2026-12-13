/**
 * PRIMEXA JELET source labels — UI only, not an authorization or answer-validation layer.
 * The server must supply reviewed provenance for historical questions. Never manufacture
 * exam/year or repetition years for original PRIMEXA practice.
 */
const validExams = new Set(['JELET','JEE Main']);
const validRelations = ['exact','equivalent','same_concept'];
const relationLabels = {
  exact:'Exact repetition',
  equivalent:'Equivalent variation',
  same_concept:'Similar concept'
};
const yearList = years => [...new Set((Array.isArray(years)?years:[])
  .filter(x => Number.isInteger(x) && x>=2015 && x<=2025))].sort((a,b)=>a-b);
function span(value, cls='question-source-tag') {
 const node=document.createElement('span');
 node.className=cls;node.textContent=value;return node;
}
/**
 * Metadata shape (supplied only after authoritative source review):
 * q.provenance = {
 *   verified: true, exam: 'JELET'|'JEE Main', year: 2023,
 *   paper: 'Paper I', question: 'Q.4', sourceUrl: 'https://...',
 *   relationships: [{kind:'exact'|'equivalent'|'same_concept',
 *      status:'confirmed', years:[2020,2023], exams:['JELET','JEE Main']}]
 * }
 */
export function questionProvenance(q) {
 const wrap=document.createElement('div');
 wrap.className='question-provenance';
 wrap.setAttribute('aria-label','Question source and repetition years');
 const p=q&&typeof q==='object'?q.provenance:null;
 if(!p || p.verified!==true || !validExams.has(p.exam) ||
    !Number.isInteger(p.year) || p.year<2015 || p.year>2025) {
   wrap.append(span('PRIMEXA original practice · No verified exam/year'));
   wrap.append(span('Repetition: not evaluated','question-source-tag muted'));
   return wrap;
 }
 const ref=[p.exam,p.year,typeof p.paper==='string'?p.paper.trim():'',
   typeof p.question==='string'?p.question.trim():''].filter(Boolean).join(' · ');
 wrap.append(span(ref));
 const confirmed=Array.isArray(p.relationships)?
   p.relationships.filter(r=>r && r.status==='confirmed' && validRelations.includes(r.kind)):[];
 for (const kind of validRelations){
   const matching=confirmed.filter(r=>r.kind===kind);
   if(!matching.length)continue;
   const years=yearList(matching.flatMap(r=>r.years));
   if(!years.length)continue;
   const exams=[...new Set(matching.flatMap(r=>Array.isArray(r.exams)?r.exams:[]).filter(x=>validExams.has(x)))];
   wrap.append(span(relationLabels[kind]+': '+years.join(', ')+(exams.length?' · '+exams.join(' / '):''),'question-source-tag repeat'));
 }
 if(!confirmed.some(r=>yearList(r.years).length)){
   wrap.append(span('Repetition: not yet verified','question-source-tag muted'));
 }
 if(typeof p.sourceUrl==='string'&&/^https:\/\//i.test(p.sourceUrl)){
  const a=document.createElement('a');a.className='question-source-link';
  a.href=p.sourceUrl;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Source paper';
  wrap.append(a);
 }
 return wrap;
}
