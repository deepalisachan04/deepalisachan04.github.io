const main=document.querySelector('main'), $=id=>document.getElementById(id)
const projects={
 eduloan:['EduLoan AI','Compare monthly payments and borrowing costs across two loan terms.','EduLoan-AI',loan],
 spendmind:['SpendMind','Log a purchase, track a budget and explore needs versus wants.','spendmind',spend],
 smarthealth:['Smart Health Assistant','Explore how symptom overlap changes the ranking of fictional records.','Smart-Health-Assistant',match],
 conversation:['Mental Health Bot','Test how a chat retains recent context and separates sessions.','mentalhealth_bot',chat]}
const money=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})
function render(){
 const key=location.hash.slice(1),p=Object.hasOwn(projects,key)?projects[key]:null
 document.title=(p?p[0]:'Software & AI')+' · Deepali Sachan'
 if(!p){
 main.innerHTML='<section class="intro"><div><div class="tag">Software & applied AI</div><h1>Deepali Sachan</h1><p>I build Python applications that help people explore everyday decisions, from budgeting to comparing education loans.</p><small>Python · Flask · Next.js · SQLite · LangChain</small></div><svg viewBox="0 0 360 250" aria-hidden="true"><circle cx="245" cy="85" r="63" fill="#e58d59"/>'+Array.from({length:23},(_,i)=>'<ellipse cx="171" cy="135" rx="139" ry="52" fill="none" stroke="#18614b" stroke-width="1.6" transform="rotate('+(i*4-65)+' 171 135)"/>').join('')+'</svg></section><h3>Interactive projects</h3><small>Try selected features in your browser. The full implementations are on GitHub.</small>'+Object.entries(projects).map(([k,v],i)=>'<a class="row" href="#'+k+'"><small>0'+(i+1)+'</small><div><b>'+v[0]+'</b><br>'+v[1]+'</div><span>↗</span></a>').join('')+'<section><h3>Experience</h3><p>At Infosys Springboard, I worked on a call center assistant that used natural language processing to handle customer questions.</p></section>'
 projectDirectory()
 }else{
 main.innerHTML='<section><div class="tag">Interactive browser demo</div><h2>'+p[0]+'</h2><p>'+p[1]+'</p><div class="panel" id="demo"></div><p><small>Runs locally in this tab. No live AI calls or server storage. '+(key==='spendmind'?'Saving on this device is optional.':'Reload to reset.')+'</small></p><nav><a href="https://github.com/deepalisachan04/'+p[2]+'">View project source ↗</a><a href="#home">All projects</a></nav></section>'
 p[3]($('demo'))
 }if(key==='directory') document.getElementById('directory').scrollIntoView();else scrollTo(0,0)
}
function field(id,title,value,min,max,step=1){return '<label>'+title+'<input type=number required id="'+id+'" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>'}
function loan(d){
 d.innerHTML='<form id="calc">'+field('amount','Loan amount (₹)',2000000,1,1e10)+field('rate','Annual rate (%)',10,0,50,.01)+field('term','Years',10,1,30)+field('other','Compare years',15,1,30)+'</form><output id="out"></output><small>Fixed monthly instalments with no grace period or fees. Illustrative calculations only.</small>'
 function draw(){if(!$('calc').checkValidity())return $('out').textContent='Enter amounts and terms within the allowed range.'
 const a=+$('amount').value,r=+$('rate').value/1200
 $('out').innerHTML=['term','other'].map(k=>{let n=12*$(k).value,m=r?a*r/(1-(1+r)**(-n)):a/n;return '<div class="row"><div>'+n/12+' years<br><strong>'+money(m)+'</strong> / month</div><div>Interest '+money(m*n-a)+'<br>Total '+money(m*n)+'</div></div>'}).join('')}
 $('calc').oninput=draw;$('calc').onsubmit=e=>e.preventDefault();draw()
}
function spend(d){
 const sample=[['Groceries',820,'Need'],['Cinema',450,'Want'],['Bus pass',600,'Need']]
 let rows=sample.slice()
 d.innerHTML='<h3>Monthly ledger</h3>'+field('budget','Monthly budget (₹)',2500,1,1e9)+'<output id="sum"></output><form id="add"><label>Item<input id="item" maxlength=38 required value="Book"></label>'+field('price','Amount (₹)',500,.01,1e8,.01)+'<label>Type<select id="kind"><option>Need</option><option>Want</option></select></label><button>Add purchase</button></form><output id="items"></output>'
 d.insertAdjacentHTML('beforeend', '<p><label style="display:block"><input id="persist" type="checkbox" style="width:auto"> Remember this ledger in this browser</label></p><button id="forget">Clear saved ledger and restore sample</button><p id="notice" role="status"></p><hr><h3>Read a receipt</h3><p>English text recognition runs on this device. Check the extracted text before entering a purchase above.</p><article><button id="sample">Scan sample receipt</button><label>Or choose an image<input id="file" type="file" accept="image/jpeg,image/png"></label></article><pre style="white-space:pre-wrap;overflow-wrap:anywhere" id="scan" role="status"></pre>')
 const key='spendmind.ledger.v1'
 try{
   let saved=JSON.parse(localStorage.getItem(key))
   if(saved && Array.isArray(saved.rows) && saved.rows.every(x=>Array.isArray(x)&&typeof x[0]==='string'&&Number.isFinite(x[1])&&['Need','Want'].includes(x[2]))){rows=saved.rows;$('budget').value=saved.budget;$('persist').checked=true}
 }catch{$('notice').textContent='Browser storage unavailable.'}
 function save(){
  try{
   if($('persist').checked)localStorage.setItem(key,JSON.stringify({rows,budget:$('budget').value}))
   else localStorage.removeItem(key)
   $('notice').textContent=$('persist').checked?'Saved on this device.':'No saved ledger on this device.'
  }catch{$('notice').textContent='Storage unavailable. Changes could not be saved or removed.'}
 }
 $('persist').onchange=save
 $('forget').onclick=()=>{$('persist').checked=false;rows=sample.slice();$('budget').value=2500;draw();save()}
 async function scan(file){
  let core,worker,box=$('scan'),controls=[$('file'),$('sample')]
  if(!file)return
  if(file.size>5000000){box.textContent='Choose an image smaller than 5 MB.';return}
  controls.forEach(c=>c.disabled=true)
  box.textContent='Reading receipt…'
  try{
    const root=location.origin+'/ocr/'
    const response=await fetch('https://cdn.jsdelivr.net/npm/tesseract.js-core@6.1.2/tesseract-core-lstm.wasm.js',{integrity:'sha384-lWCMZAMtmOXuoKarpaWpLArXiQPvYZg+0fqxA+vFgnwbHhJaHuJpK/DrhhbEPgVA'})
    if(!response.ok)throw Error('OCR engine unavailable')
    core=URL.createObjectURL(new Blob([await response.arrayBuffer()],{type:'text/javascript'}))
    worker=await Tesseract.createWorker('eng',1,{workerPath:root+'worker.min.js',workerBlobURL:false,corePath:core+'#engine.js',langPath:'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int',gzip:true})
    const result=await worker.recognize(file)
    box.textContent=result.data.text.trim()||'No text detected. Try a clearer photo.'
  }catch{box.textContent='Could not read the image. Try a clear PNG or JPEG.'}
  finally{if(worker)await worker.terminate();if(core)URL.revokeObjectURL(core);controls.forEach(c=>c.disabled=false)}
 }
 $('sample').onclick=()=>{
 const sample=document.createElement('canvas')
 sample.width=800;sample.height=420
 const ctx=sample.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,800,420)
 ctx.fillStyle='black';ctx.font='46px monospace'
 ;['SAMPLE RECEIPT','BOOK       500.00','PEN         25.00','TOTAL      525.00'].forEach((line,i)=>ctx.fillText(line,45,85+i*88))
 scan(sample)
 }
 $('file').onchange=e=>scan(e.target.files[0])
 function draw(){let a=rows.reduce((s,x)=>s+x[1],0),b=+$('budget').value,n=rows.filter(x=>x[2]==='Need').reduce((s,x)=>s+x[1],0)
 $('sum').innerHTML=$('budget').checkValidity()?'<strong>'+money(a)+'</strong> spent · '+money(Math.abs(b-a))+(a>b?' over budget':' left')+'<progress max="'+b+'" value="'+a+'"></progress><p>Needs '+money(n)+' · Wants '+money(a-n)+'</p>':'Enter a positive budget.'
 $('items').replaceChildren();rows.forEach(([name,price,kind],i)=>{let el=document.createElement('div'),btn=document.createElement('button');el.className='row';el.textContent=name+' · '+kind+' · '+money(price);btn.textContent='Remove';btn.onclick=()=>{rows.splice(i,1);draw();save()};el.append(btn);$('items').append(el)})}
 $('add').onsubmit=e=>{e.preventDefault();if(!$('item').value.trim())return;rows.push([$('item').value.trim(),+$('price').value,$('kind').value]);$('item').value='';draw();save()};$('budget').oninput=()=>{draw();if($('budget').checkValidity())save()};draw()
}
function match(d){
 let terms=['Fatigue','Sore throat','Chills','Runny nose','Sweating','Muscle pain'],records=[[0,1,2,3],[1,2,4,5],[0,2,3,4],[1,3,4,5]]
 d.innerHTML='<h3>Overlap explorer</h3><p>Fictional patterns for testing an algorithm. Scores measure shared labels only and have no diagnostic meaning.</p><article>'+terms.map((x,i)=>'<label style="display:block"><input style="width:auto" type=checkbox '+(i<2?'checked':'')+'> '+x+'</label>').join('')+'</article><output id="out"></output>'
 function draw(){let boxes=d.querySelectorAll('input');$('out').innerHTML=records.map((a,i)=>[i,a.filter(j=>boxes[j].checked).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([i,n])=>'<div class="row">Pattern '+ 'ABCD'[i]+' · '+n+' of 4 labels · '+n*25+'%<progress max=4 value='+n+'></progress></div>').join('')||'Select a label to rank the sample records.'}d.onchange=draw;draw()
}
function chat(d){
 const sessions={A:[],B:[]}
 d.innerHTML='<h3>Conversation memory</h3><p>Scripted exchanges illustrate the three-turn memory limit. Switch sessions to check isolation.</p><article><label>Session<select id="session"><option>A</option><option>B</option></select></label><button id="reset">Clear session</button></article><output id="out"></output><article><button id="send">Next example</button><button id="recall">Check memory</button></article>'
 const lines=[['I have a presentation tomorrow.','What is your topic?'],['My topic is solar power.','How long is the talk?'],['Five minutes.','Would you like to rehearse?'],['Yes, the opening.','What is your first line?']]
 function draw(action){const a=sessions[$('session').value];if(action===1)a.push(lines[a.length?(lines.indexOf(a.at(-1))+1)%4:0]);if(a.length>3)a.shift();if(action===2)a.length=0
 $('out').innerHTML='<small>'+a.length+' / 3 exchanges stored</small>'+a.map(x=>'<p><b>Visitor</b> · '+x[0]+'<br><b>Reply</b> · '+x[1]+'</p>').join('')+'<p>'+(action===3?(a.length?'Oldest retained message · '+a[0][0]:'No retained messages.'):'')+'</p>'}
 $('session').onchange=()=>draw();$('send').onclick=()=>draw(1);$('reset').onclick=()=>draw(2);$('recall').onclick=()=>draw(3);draw(1)
}
window.onhashchange=render;render()
