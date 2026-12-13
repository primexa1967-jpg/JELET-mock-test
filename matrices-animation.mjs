// PRIMEXA original animated demonstrations for Matrices up to Order 3.
// Independent of MCQ scoring and of historical exam provenance.
const matrix=(title,values,focus=[],tone='blue')=>({title,values,focus,tone});
const guide=[
{title:'Rows, columns & order',slides:[
 {lead:'Read rows from top to bottom.',matrices:[matrix('A · 2 rows × 3 columns',[[2,0,1],[-1,3,4]],[[0,0],[0,1],[0,2]])],detail:'Blue highlights row 1. The matrix has 2 horizontal rows.'},
 {lead:'Read columns from left to right.',matrices:[matrix('A · 3 columns',[[2,0,1],[-1,3,4]],[[0,2],[1,2]],'amber')],detail:'Amber highlights column 3. Its entries are 1 and 4.'},
 {lead:'Find a₂₃.',matrices:[matrix('A · a₂₃ = 4',[[2,0,1],[-1,3,4]],[[1,2]],'green')],detail:'Go to row 2 and column 3. The answer is 4.'}]},
{title:'Recognise matrix types',slides:[
 {lead:'Diagonal matrix',matrices:[matrix('Off-diagonal entries = 0',[[5,0],[0,5]],[[0,0],[1,1]])],detail:'Only diagonal positions may be nonzero.'},
 {lead:'Scalar matrix',matrices:[matrix('Equal diagonal values',[[5,0],[0,5]],[[0,0],[1,1]],'green')],detail:'Both diagonal entries equal 5.'},
 {lead:'Identity matrix',matrices:[matrix('I₂',[[1,0],[0,1]],[[0,0],[1,1]],'amber')],detail:'Identity matrices have 1 on the diagonal and 0 elsewhere.'}]},
{title:'Add corresponding entries',slides:[
 {lead:'Find the entry in row 1, column 1.',matrices:[matrix('A',[[1,2],[3,4]],[[0,0]]),matrix('B',[[2,-1],[0,5]],[[0,0]],'amber')],detail:'1 + 2 = 3. Matrices must have the same order to add.'},
 {lead:'Calculate all four positions.',matrices:[matrix('A',[[1,2],[3,4]]),matrix('B',[[2,-1],[0,5]])],detail:'Top row: 1+2=3, 2+(−1)=1. Bottom row: 3+0=3, 4+5=9.'},
 {lead:'Read the result.',matrices:[matrix('A + B',[[3,1],[3,9]],[[0,0],[0,1],[1,0],[1,1]],'green')],detail:'Each result stays in the same row and column position.'}]},
{title:'Multiply row by column',slides:[
 {lead:'First row of A meets first column of B.',matrices:[matrix('A',[[1,2],[0,1]],[[0,0],[0,1]]),matrix('B',[[3,1],[2,4]],[[0,0],[1,0]],'amber')],detail:'(1 × 3) + (2 × 2) = 7.'},
 {lead:'First row meets second column.',matrices:[matrix('A',[[1,2],[0,1]],[[0,0],[0,1]]),matrix('B',[[3,1],[2,4]],[[0,1],[1,1]],'amber')],detail:'(1 × 1) + (2 × 4) = 9.'},
 {lead:'Complete both output rows.',matrices:[matrix('AB',[[7,9],[2,4]],[[0,0],[0,1],[1,0],[1,1]],'green')],detail:'The multiplication result is a 2 × 2 matrix.'}]},
{title:'Transpose and symmetry',slides:[
 {lead:'Start with a skew-symmetric matrix.',matrices:[matrix('A',[[0,3],[-3,0]])],detail:'For skew-symmetry, Aᵀ must equal −A.'},
 {lead:'Exchange row and column positions.',matrices:[matrix('Aᵀ',[[0,-3],[3,0]],[[0,1],[1,0]],'amber')],detail:'The off-diagonal 3 and −3 exchange places.'},
 {lead:'Compare the negative.',matrices:[matrix('−A',[[0,-3],[3,0]],[[0,1],[1,0]],'green')],detail:'Aᵀ = −A, so A is skew-symmetric; diagonal entries are zero.'}]},
{title:'Determinant and inverse',slides:[
 {lead:'Inspect matrix A.',matrices:[matrix('A',[[2,1],[1,1]])],detail:'For a 2 × 2 matrix, det(A) = ad − bc.'},
 {lead:'Calculate its determinant.',matrices:[matrix('Diagonal products',[[2,1],[1,1]],[[0,0],[1,1]])],detail:'det(A) = (2 × 1) − (1 × 1) = 1. Since 1 ≠ 0, inverse exists.'},
 {lead:'Check the inverse.',matrices:[matrix('A⁻¹',[[1,-1],[-1,2]],[[0,0],[0,1],[1,0],[1,1]],'green')],detail:'A × A⁻¹ = I. A singular matrix (det = 0) has no inverse.'}]},
{title:'3 × 3 adjugate and inverse',slides:[
 {lead:'Take a diagonal 3 × 3 matrix.',matrices:[matrix('A',[[2,0,0],[0,3,0],[0,0,4]])],detail:'For a diagonal matrix, determinant is the product of diagonal entries: 24.'},
 {lead:'Calculate the adjugate.',matrices:[matrix('adj(A)',[[12,0,0],[0,8,0],[0,0,6]],[[0,0],[1,1],[2,2]],'amber')],detail:'Each highlighted entry is the product of the other two diagonal values.'},
 {lead:'Divide by the determinant.',matrices:[matrix('A⁻¹',[[0.5,0,0],[0,0.333333,0],[0,0,0.25]],[[0,0],[1,1],[2,2]],'green')],detail:'A⁻¹ = adj(A) / 24 = diag(1/2, 1/3, 1/4).'}]},
{title:'Eigenvalues',slides:[
 {lead:'Consider diagonal matrix A.',matrices:[matrix('A',[[2,0,0],[0,3,0],[0,0,4]])],detail:'Eigenvalues of a diagonal matrix are its diagonal entries.'},
 {lead:'Form A − λI.',matrices:[matrix('A − λI (symbolic)',[['2−λ','0','0'],['0','3−λ','0'],['0','0','4−λ']],[[0,0],[1,1],[2,2]],'amber')],detail:'Set det(A − λI) = (2−λ)(3−λ)(4−λ) = 0.'},
 {lead:'Read the roots.',matrices:[matrix('Eigenvalues',[[2,3,4]],[[0,0],[0,1],[0,2]],'green')],detail:'λ = 2, 3, 4.'}]},
{title:'Cayley–Hamilton',slides:[
 {lead:'Choose a diagonal matrix.',matrices:[matrix('A',[[2,0],[0,3]])],detail:'Trace(A) = 5 and det(A) = 6.'},
 {lead:'Write the characteristic identity.',matrices:[matrix('A²',[[4,0],[0,9]],[[0,0],[1,1]],'amber')],detail:'p(λ)=λ²−5λ+6. Cayley–Hamilton states A²−5A+6I=0.'},
 {lead:'Apply the matrix polynomial.',matrices:[matrix('A² − 5A + 6I',[[0,0],[0,0]],[[0,0],[0,1],[1,0],[1,1]],'green')],detail:'Each entry is zero, confirming the theorem for this example.'}]},
{title:'Diagonalisation',slides:[
 {lead:'Begin with an already diagonal matrix.',matrices:[matrix('A',[[2,0],[0,3]])],detail:'A diagonal matrix already has the required form.'},
 {lead:'Use P = I.',matrices:[matrix('P = I',[[1,0],[0,1]],[[0,0],[1,1]],'amber')],detail:'P and P⁻¹ are both the identity in this example.'},
 {lead:'Calculate P⁻¹AP.',matrices:[matrix('D',[[2,0],[0,3]],[[0,0],[1,1]],'green')],detail:'The result is diagonal: D=A.'}]},
{title:'Dimension and answer checks',slides:[
 {lead:'Check the dimensions first.',matrices:[matrix('A · 2 × 3',[[1,2,3],[4,5,6]])],detail:'A has 2 rows and 3 columns.'},
 {lead:'Check the partner matrix.',matrices:[matrix('B · 3 × 4',[[1,0,0,2],[0,1,0,1],[0,0,1,3]],[[0,0],[1,1],[2,2]],'amber')],detail:'B has 3 rows and 4 columns. Inner dimensions both equal 3.'},
 {lead:'Conclude AB shape.',matrices:[matrix('AB · 2 × 4 (shape)',[['•','•','•','•'],['•','•','•','•']],[], 'green')],detail:'AB exists with size 2 × 4. BA is not defined because 4 ≠ 2.'},
 {lead:'Exam-method example · Test a symmetric matrix.',matrices:[matrix('A = Aᵀ',[[2,5],[5,7]],[[0,1],[1,0]],'amber')],detail:'This original example is symmetric because its two off-diagonal entries are equal. Symmetry and transpose are part of the Matrices chapter.'},
 {lead:'Exam-method example · Identify a nilpotent part.',matrices:[matrix('N = A − I',[[0,2],[0,0]],[[0,1]],'amber')],detail:'For the original example A=[[1,2],[0,1]], N²=0. Use the binomial expansion for (I+N)ᵏ.'},
 {lead:'Exam-method example · General matrix power.',matrices:[matrix('Aᵏ', [['1','2k'],['0','1']],[[0,0],[0,1],[1,1]],'green')],detail:'With N²=0, (I+N)ᵏ=I+kN, giving the displayed original example.'},
 {lead:'Exam-method example · Orthogonal matrices.',matrices:[matrix('AᵀA = I', [['1','0'],['0','1']],[[0,0],[1,1]],'green')],detail:'A real orthogonal matrix has determinant +1 or −1. Test the determinant and invertibility conditions in a separate MCQ.'}]}
];
const el=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=String(text);return node};
export function mountMatricesAnimation({container,topicIndex=0,onFrameChange}={}){
 if(!container)throw Error('Animation target missing');
 let current=Math.min(Math.max(Number(topicIndex)||0,0),guide.length-1),frame=0,playing=false,timer=null;
 const clear=()=>{if(timer!==null){window.clearInterval(timer);timer=null;}playing=false};
 const respectsReducedMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const control=el('div','matrix-controls');
 const card=el('div','matrix-visual');
 const title=el('h4','matrix-frame-heading');
 const lane=el('div','matrix-lane');
 const detail=el('p','matrix-description');
 const indicator=el('p','matrix-frame-counter');
 const previous=el('button','matrix-control-button','← Previous animation');
 const next=el('button','matrix-control-button','Next animation →');
 const play=el('button','matrix-control-button','Play animation');
 const reset=el('button','matrix-control-button','Restart');
 for(const b of [previous,next,play,reset])b.type='button';
 control.append(previous,next,play,reset);
 card.append(title,lane,detail,indicator);
 container.replaceChildren(card,control);
 function draw(){
  const data=guide[current],slide=data.slides[frame];
  title.textContent=data.title+' — '+slide.lead;
  lane.replaceChildren();
  slide.matrices.forEach(m=>{
   const item=el('figure','matrix-item');
   item.append(el('figcaption','matrix-caption',m.title));
   const grid=el('div','matrix-grid');
   grid.style.setProperty('--cols',String(m.values[0].length));
   m.values.forEach((row,i)=>row.forEach((value,j)=>{
    const focus=m.focus.some(([r,c])=>r===i&&c===j);
    const cell=el('div','matrix-cell'+(focus?' is-focus tone-'+m.tone:''),Number.isFinite(value)&&value===0.333333?'1/3':value);
    grid.append(cell);
   }));
   item.append(grid);lane.append(item);
  });
  detail.textContent=slide.detail;
  indicator.textContent='Animation '+(frame+1)+' of '+data.slides.length+(playing?' · Auto-play':' · Manual');
  previous.disabled=frame===0;next.disabled=frame===data.slides.length-1;
  play.textContent=playing?'Pause animation':'Play animation';
  if(typeof onFrameChange==='function')onFrameChange({topic:current,frame,frames:data.slides.length});
 }
 function step(offset){
  const nextFrame=frame+offset;
  if(nextFrame<0||nextFrame>=guide[current].slides.length){clear();draw();return}
  frame=nextFrame;draw();
 }
 function stop(){clear();draw()}
 function start(){if(respectsReducedMotion()){stop();return}clear();playing=true;draw();timer=window.setInterval(()=>{
  if(document.hidden){stop();return}
  if(frame>=guide[current].slides.length-1){stop();return}
  step(1);
 },1800)}
 previous.onclick=()=>{clear();step(-1)};
 next.onclick=()=>{clear();step(1)};
 reset.onclick=()=>{clear();frame=0;draw()};
 play.onclick=()=>{if(playing)stop();else {if(frame===guide[current].slides.length-1)frame=0;start()}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},{signal:(()=>{const c=new AbortController();container.__matrixAbort=c;return c.signal})()});
 draw();
 return {
  setTopic(i){if(!Number.isInteger(i)||i<0||i>=guide.length)throw Error('Invalid chapter topic');clear();current=i;frame=0;draw()},
  stop,
  destroy(){clear();container.__matrixAbort?.abort();container.replaceChildren()}
 };
}
