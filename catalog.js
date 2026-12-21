const catalogue=[
 [
  "BitSecure-Fraud-Detection",
  "BitSecure",
  "Machine Learning",
  "Explore 432 fraud detection experiments and test a six-model scoring example on synthetic data.",
  "Python · Anomaly detection · Ensemble learning",
  ""
 ],
 [
  "EduLoan-AI",
  "EduLoan AI",
  "Finance",
  "Compare loan terms, screen historical lender records and track applications.",
  "Next.js · Flask · SQLite",
  "eduloan"
 ],
 [
  "spendmind",
  "SpendMind",
  "Finance",
  "Scan receipts, sort expenses by mood and export a filtered report.",
  "Streamlit · Tesseract · pandas",
  "spendmind"
 ],
 [
  "Presco-Your-Doctor-Appointment-App",
  "Presco",
  "Health",
  "Book doctor appointments through separate patient, doctor and administrator views.",
  "MongoDB · Express · React · Node.js"
 ],
 [
  "to-do-app",
  "TodoPro",
  "Web apps",
  "Organize tasks by due date and priority, with account access and search.",
  "Flask · SQLite"
 ],
 [
  "2201640100126",
  "URL Shortener API",
  "Web apps",
  "Create short links and track visits through a Node.js API.",
  "Node.js · SQLite"
 ],
 [
  "Loan-Counselor-Agent",
  "Loan Counselor Agent",
  "Finance",
  "Explore the education loan application process through a conversational assistant.",
  "Python · Next.js"
 ],
 [
  "Smart-Health-Assistant",
  "Smart Health Assistant",
  "Health",
  "Explore symptom overlap, appointment booking and PDF generation.",
  "Flask · SQLite",
  "smarthealth"
 ],
 [
  "mentalhealth_bot",
  "Mental Health Bot",
  "Health",
  "Explore how a chatbot retains recent messages and clears a session.",
  "Flask · LangChain",
  "conversation"
 ],
 [
  "simple-language-translator-using-lanchain",
  "Italian Translator",
  "Language AI",
  "Translate English sentences into Italian in a notebook.",
  "LangChain · Jupyter"
 ],
 [
  "navi",
  "Navi",
  "Web apps",
  "Explore a French-language sailing website with yacht and boatyard sections.",
  "HTML · CSS · JavaScript"
 ],
 [
  "Calculator",
  "Calculator",
  "Practice",
  "Perform basic arithmetic in a browser.",
  "HTML · CSS · JavaScript"
 ],
 [
  "Tic-Tac-Toe",
  "Tic-Tac-Toe",
  "Practice",
  "Play a classic three-in-a-row game in the terminal.",
  "C++"
 ],
 [
  "my-portfolio",
  "Personal Portfolio",
  "Web apps",
  "An earlier portfolio website covering my education, skills and projects.",
  "HTML · CSS · JavaScript"
 ]
]
function projectDirectory(){
 const section=document.createElement('section')
 section.id='directory'
 section.innerHTML='<div class="tag">On GitHub</div><h2>Project directory</h2><form role="search"><label>Search by project or technology<input type="search" placeholder="Try Flask or OCR"></label><label>Category<select><option>All categories</option></select></label><button type="reset">Reset</button></form><p role="status"></p><div class="entries"></div>'
 main.insertBefore(section,main.lastElementChild)
 const form=section.querySelector('form'),[search,category]=form.elements,results=section.querySelector('.entries')
 for(const name of new Set(catalogue.map(p=>p[2])))category.add(new Option(name,name))
 function show(){
  const hits=catalogue.filter(p=>(!category.selectedIndex||category.value===p[2])&&p.join(' ').toLowerCase().includes(search.value.toLowerCase().trim()))
  section.querySelector('[role=status]').textContent=hits.length?hits.length+' of '+catalogue.length+' projects':'No results. Try a different term or reset the filters.'
  results.replaceChildren()
  for(const [slug,title,group,desc,stack,demo] of hits){
   const entry=document.createElement('article')
   entry.innerHTML='<small>'+group+'</small><h3>'+title+'</h3><p>'+desc+'</p><small>'+stack+'</small><nav><a href="https://github.com/deepalisachan04/'+slug+'">GitHub ↗</a>'+(demo?'<a href="#'+demo+'">Try demo →</a>':'')+'</nav>'
   results.append(entry)
  }
 }
 form.oninput=show
 form.onsubmit=e=>e.preventDefault()
 form.onreset=()=>{search.value="";category.selectedIndex=0;show()}
 show()
}
