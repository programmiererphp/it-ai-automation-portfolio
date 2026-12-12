const series=[
['marketing','Marketing','Wer verkauft den Rucksack wirklich?','Which channel really sells the backpack?','TikTok weckt Interesse, Instagram erklärt das Produkt und Amazon verbucht den Kauf. Wie ein Agent das nächste Werbebudget plant.','TikTok sparks interest, Instagram explains the product and Amazon records the sale. How an agent plans the next advertising budget.'],
['n8n','n8n · B2B','Freitag, 16:47 Uhr. Ein Kunde braucht 600 Stühle.','Friday, 4:47 pm. A customer needs 600 chairs.','Vom Posteingang zum belastbaren Angebot. Ein n8n-Workflow prüft Bestand, Fracht und Marge und erkennt, wann er nachfragen muss.','From inbox to a credible quote. An n8n workflow checks stock, freight and margin and knows when to ask a question.'],
['produktion','Industrie / Manufacturing','Die teuerste Stunde der Woche','The most expensive hour of the week','Ein Maschinenstillstand bringt drei Aufträge durcheinander. Wie ein KI-Agent und ein mathematischer Planer gemeinsam entscheiden.','A machine outage puts three orders at risk. An AI agent and a scheduling solver work together to find a way out.'],
['hotel','Hotellerie / Hospitality','Ein freies Zimmer, das niemand buchen kann','An empty room nobody can book','Wie ein Hotelagent Lücken im Kalender erkennt und für eine einzige Nacht die richtige Verkaufsregel vorschlägt.','How a hotel agent spots calendar gaps and proposes a sales rule for a single night.']
]
const slug=location.pathname.split('/').pop().replace(/\.html$/,'')
const current=series.find(x=>x[0]===slug)
const headline=x=>x[en?3:2]
function shelf(skipBase=false){
 return '<section id="articles"><h2>'+t('Fachartikel','Articles')+'</h2><div class="grid">'+series.filter(x=>x!==current).map(x=>`<a class="box story" href="${x[0]}.html"><small>${x[1]}</small><h3>${headline(x)}</h3><p>${x[en?5:4]}</p><b>${t('Artikel lesen','Read article')} →</b></a>`).join('')+(skipBase?'':`<a class="box story wide" href="article.html"><small>${t('Grundlagen','Overview')} · E-Commerce</small><h3>${title} →</h3></a>`)+'</div></section>'
}
const euro=x=>new Intl.NumberFormat(t('de-DE','en-GB'),{style:'currency',currency:'EUR',maximumFractionDigits:2,minimumFractionDigits:0}).format(x)
function calculator(){
 const box=$('#experiment')
 const [label,min,max,step,start,unit,calc]={
 marketing:[t('Zusätzliche behaltene Bestellungen','Incremental orders kept'),0,100,1,50,'',n=>[euro(n*24-1200),t('Zusätzlicher Deckungsbeitrag nach Werbung','Incremental contribution after advertising'),n+' × '+euro(24)+' − '+euro(1200)]],
 n8n:[t('Gesamte Frachtkosten','Total freight cost'),0,2400,50,900,' €',n=>[euro(600*6-n),t('Deckungsbeitrag für 600 Stück','Contribution for 600 units'),t('Je Stuhl ','Per chair ')+euro((3600-n)/600)+' · '+(n<=1200?t('Margengrenze erreicht','Margin floor met'):t('Neu kalkulieren','Reprice'))]],
 produktion:[t('Mehrkosten für Fremdvergabe','Extra subcontracting cost'),0,1500,50,550,' €',n=>[euro(900-n),t('Vorteil der Fremdvergabe gegenüber dem günstigsten internen Plan','Advantage of outsourcing over the best in-house plan'),t('900 € vermiedene Kosten abzüglich Fremdvergabe','€900 avoided cost less outsourcing')]],
 hotel:[t('Chance auf eine spätere Direktbuchung','Chance of a later direct booking'),0,100,5,50,' %',n=>[euro(80-140*n/100),t('Vorteil der sofortigen Buchung gegenüber dem Warten','Advantage of booking now over waiting'),t('Erwartungswert beim Warten ','Expected value of waiting ')+euro(140*n/100)]]
 }[slug]
 box.innerHTML=`<small>${t('Selbst ausprobieren · Modellrechnung','Try it · illustrative scenario')}</small><label for="scenario">${label} <strong></strong></label><input id="scenario" type="range" min="${min}" max="${max}" step="${step}" value="${start}"><output for="scenario" aria-live="polite"></output>`
 const slider=box.querySelector('input')
 slider.oninput=()=>{let [value,caption,math]=calc(Number(slider.value));box.querySelector('strong').textContent=slider.value+unit;box.querySelector('output').innerHTML='<b>'+value+'</b>'+caption+'<br>'+math}
 slider.oninput()
}
async function story(){
 const r=await fetch('articles/'+slug+t('-de.html','-en.html'))
 if(!r.ok)throw Error('article')
 document.title=headline(current)+' · Oleg Khutoryansky'
 $('main').innerHTML=`<article><a href="./#articles">← ${t('Alle Fachartikel','All articles')}</a><p class="eyebrow">${current[1]} · Oleg Khutoryansky · 12.12.2026</p><h1>${headline(current)}</h1>${await r.text()}</article>${shelf()}`
 calculator()
}
