// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='displayHistory,loadData,saveData,get state(){return state},shared,markDirty,activeDoc,attach:setupRtc,htmlToMd,mdToHtml'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function twoWindows(browser,localFile,source,action){
 for(const web of [false,true]){
  const context=await browser.newContext({viewport:{width:1280,height:940}})
  try{
   const target=web?'https://offline.invalid/example/index.html':localFile
   await context.route(/^https?:/,route=>route.request().url().split('?')[0]===target?route.fulfill({contentType:'text/html',body:source}):route.abort())
   const a=await context.newPage(),b=await context.newPage()
   for(const p of [a,b]){
    p.setDefaultTimeout(5800)
    p.on('dialog',d=>d.accept())
    await p.goto(target);await p.waitForTimeout(325)
   }
   const token='Synchronprobe841'
   const [menu,control]=await action(a,b,token)
   await b.bringToFront()
   await b.waitForFunction(t=>document.body.innerText.includes(t)||[...document.querySelectorAll('input,textarea')].some(e=>e.value===t),token)
   if(control==='#btnExpMd')await b.locator('[data-rec]').filter({hasText:token}).click()
   if(menu)await b.click(menu)
   const [file]=await Promise.all([b.waitForEvent('download'),b.click(control)])
   const data=fs.readFileSync(await file.path(),'utf8')
   assert.ok(data.includes(token),'Empfangener Inhalt fehlt im Export')
   if(control==='#io-exp')assert.doesNotMatch(data,/secretNote|secretIniBonus|SL-Detail/)
   console.log(web?'Gemeinsamer Testursprung OK':'Lokale Datei OK')
  }finally{await context.close()}
 }
}

const fileAction=async(a,b,token)=>{
  for(const p of [a,b])await p.click('[data-view=slides]')
  await b.focus('#slKicker')
  await a.fill('#slNotes','NICHT_TEILEN')
  await a.fill('#slTitle',token)
  const [view]=await Promise.all([a.context().waitForEvent('page'),a.click('#openAudience')])
  await view.waitForFunction(t=>document.querySelector('#presentCanvas')?.innerText.includes(t),token,{timeout:4900})
  assert.ok(!(await view.innerText('body')).includes('NICHT_TEILEN'))
  await a.click('#btnStartPresent')
  await a.click('#btnPresNext');await view.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('2'))
  await a.click('#btnPresPrev');await view.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('1'))
  await a.click('#btnPresExit')
  await view.waitForFunction(()=>document.querySelector('#presCounter')?.innerText==='Freigabe beendet',null,{timeout:3500})
  assert.equal(await view.innerText('#presentCanvas'),'')
  await view.close()
  await b.bringToFront()
  await b.waitForFunction(t=>document.querySelector('#slTitle').value===t,token)
  await b.fill('#slKicker','Nebenfeld')
  await a.fill('#slTitle',token+'2')
  await b.bringToFront()
  await b.waitForFunction(t=>document.querySelector('#slTitle').value===t,token+'2')
  assert.equal(await b.inputValue('#slKicker'),'Nebenfeld')
  await a.context().addInitScript(()=>{
   window.received=[]
   window.addEventListener('message',e=>{
    if(e.data==='document-slide-studio:screen'&&e.ports[0]){
     e.ports[0].addEventListener('message',ev=>window.received.push(ev.data))
    }
   })
  })
  const [again]=await Promise.all([a.context().waitForEvent('page'),a.click('#openAudience')])
  await again.waitForFunction(t=>document.querySelector('#presentCanvas')?.innerText.includes(t),token,{timeout:4900})
  const [presenter]=await Promise.all([a.context().waitForEvent('page'),a.click('#btnOpenPresenter')])
  await presenter.waitForFunction(()=>document.querySelector('#pvNotes')?.innerText.includes('NICHT_TEILEN'),null,{timeout:5000})
  await a.fill('#slTitle','Gespeicherte Änderung')
  await a.selectOption('#slLayout','two-col')
  await a.fill('#slBody','Nur die erste Folie')
  await a.fill('#slCol2','Weitere Spalte')
  await a.press('#slCol2','Tab')
  for(const [tab,sel] of [[presenter,'#pvCurrent'],[again,'#presentCanvas']]){
   await tab.waitForFunction(s=>['Gespeicherte Änderung','Nur die erste Folie','Weitere Spalte'].every(x=>document.querySelector(s)?.innerText.includes(x)),sel,{timeout:5300})
  }
  await a.fill('#slNotes','Noch privat')
  await presenter.waitForFunction(()=>document.querySelector('#pvNotes').innerText.includes('Noch privat'),null,{timeout:5000})
  assert.ok(!(await again.innerText('body')).includes('Noch privat'))
  const sent=await again.evaluate(()=>window.received)
  assert.ok(sent.length)
  for(const entry of sent){
   assert.equal(entry.idx,0)
   assert.deepEqual(Object.keys(entry).sort(),['idx','slide','theme','total','type'])
   assert.ok(Object.keys(entry.slide).every(k=>['body','col2','kicker','layout','subtitle','title'].includes(k)))
  }
  assert.doesNotMatch(JSON.stringify(sent),/Noch privat|NICHT_TEILEN|notes|noteLog|documents|versions|fields/)
  await presenter.click('#pvNext')
  await again.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('2'),null,{timeout:5000})
  await presenter.click('#pvPrev')
  await again.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('1'),null,{timeout:5000})
  assert.ok(!(await again.innerText('body')).includes('NICHT_TEILEN'))
  await a.fill('#slTitle',token+'2')
  await a.press('#slTitle','Tab')
  await again.waitForFunction(t=>document.querySelector('#presentCanvas')?.innerText.includes(t),token,{timeout:5000})
  await presenter.close()
  await a.click('#btnStartPresent')
  await a.keyboard.press('Escape')
  await again.waitForFunction(()=>document.querySelector('#presCounter')?.innerText==='Freigabe beendet',null,{timeout:3500})
  const count=await again.evaluate(()=>window.received.length)
  await a.fill('#slTitle',token+' nach Ende')
  await a.press('#slTitle','Tab')
  await a.waitForTimeout(900)
  assert.equal(await again.innerText('#presentCanvas'),'')
  assert.equal(await again.evaluate(()=>window.received.length),count)
  await again.close()
  return ['#btnExportDlg','#btnExpJson']
}
async function editorRelease(browser,engine){
 const ctx=await browser.newContext({hasTouch:true,viewport:{width:320,height:840}})
 try{
  await ctx.route(/^https?:/,r=>r.abort())
  const a=await ctx.newPage()
  a.setDefaultTimeout(5800)
  await a.goto(url);await a.click('[data-view=slides]')
  const open=a.locator('#openAudience'),stop=a.getByRole('button',{name:'Freigabe beenden',exact:true})
  const status=text=>a.waitForFunction(t=>document.querySelector('#audienceStatus').textContent.includes(t),text)
  const focus=()=>a.evaluate(()=>document.activeElement.id)
  const ended=async view=>{
   await view.waitForFunction(()=>document.querySelector('#presCounter')?.innerText==='Freigabe beendet',null,{timeout:4500})
   assert.equal(await view.innerText('#presentCanvas'),'')
  }
  // Nur die Rückgabe des Popup-Blockers ist simuliert.
  const block=async()=>{
   await a.evaluate(()=>{const original=window.open;window.open=()=>{window.open=original;return null}})
   await open.press('Enter');await status('blockiert')
   assert.equal(await focus(),'openAudience')
  }
  await block()
  assert.ok(!await stop.isVisible())
  await a.fill('#slNotes','Privates Beispiel')
  await a.fill('#slTitle','Gespeicherte Testfolie')
  await a.press('#slTitle','Tab')
  await a.waitForFunction(()=>document.querySelector('#saveStatus').innerText.includes('Lokal gespeichert'))
  const start=async()=>{
   const [view]=await Promise.all([a.waitForEvent('popup'),open.tap()])
   await view.waitForFunction(()=>document.querySelector('#presentCanvas')?.innerText.includes('Testfolie'),null,{timeout:5000})
   assert.doesNotMatch(await view.innerText('body'),/Privates Beispiel/)
   await a.bringToFront()
   await status('Freigabe aktiv')
   return view
  }
  const first=await start()
  await block()
  assert.match(await a.innerText('#audienceStatus'),/Freigabe aktiv/)
  await stop.focus()
  await first.close()
  await status('geschlossen')
  assert.equal(await focus(),'openAudience')
  assert.ok(!await stop.isVisible())
  const left=await start(),right=await start()
  await status('2 Fenster')
  await a.focus('#slNotes')
  await right.close()
  await status('1 Fenster')
  assert.equal(await focus(),'slNotes')
  assert.equal(await a.inputValue('#slNotes'),'Privates Beispiel')
  assert.ok((await stop.boundingBox()).height>=44)
  await stop.tap()
  await ended(left)
  assert.equal(await focus(),'openAudience')
  await a.fill('#slTitle','Testfolie neu')
  await a.press('#slTitle','Tab')
  await a.waitForFunction(()=>document.querySelector('#saveStatus').innerText.includes('Lokal gespeichert'))
  await a.setViewportSize({width:390,height:840})
  const next=await start(),also=await start()
  await status('2 Fenster')
  assert.match(await next.innerText('#presentCanvas'),/Testfolie neu/)
  await ended(left)
  await open.focus();await a.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab')
  assert.equal(await focus(),'stopAudience')
  await a.keyboard.press('Space')
  for(const tab of [next,also])await ended(tab)
  assert.equal(await focus(),'openAudience')
  // Im selben Ereignis beenden, bevor das neue Fenster seinen Port bestätigt.
  await a.evaluate(()=>document.querySelector('#openAudience').addEventListener('click',()=>document.querySelector('#stopAudience').click(),{once:true}))
  const [late]=await Promise.all([a.waitForEvent('popup'),open.press('Enter')])
  await ended(late)
  assert.ok(!await stop.isVisible())
  assert.equal(await a.inputValue('#slTitle'),'Testfolie neu')
  assert.equal(await a.inputValue('#slNotes'),'Privates Beispiel')
  console.log('Editorstopp, Fensterwechsel, erneute Freigabe und Fokus OK')
 }finally{await ctx.close()}
}

async function presenterLayout(browser){
 const ctx=await browser.newContext({viewport:{width:1250,height:840}})
 try{
  await ctx.route(/^https?:/,r=>r.abort())
  const a=await ctx.newPage()
  await a.goto(url);await a.click('[data-view=slides]')
  const popup=async id=>(await Promise.all([a.waitForEvent('popup'),a.click(id)]))[0]
  const ref=await popup('#btnOpenPresenter'),screen=await popup('#openAudience')
  ref.setDefaultTimeout(5000);screen.setDefaultTimeout(5000)
  await ref.waitForSelector('#pvCurrent .sl-title')
  for(const width of [1250,320,390,768,820,1024,1366]){
   const size={width,height:width===820?900:840}
   await ref.setViewportSize(size);await screen.setViewportSize(size)
   await ref.click('#pvTimerToggle')
   assert.equal(await ref.innerText('#pvTimerToggle'),'Timer pausieren')
   if(width===820)await ref.waitForFunction(()=>document.querySelector('#pvTimer').innerText!=='00:00')
   await ref.click('#pvTimerToggle')
   assert.equal(await ref.innerText('#pvTimerToggle'),'Timer fortsetzen')
   await ref.click('#pvTimerReset')
   assert.equal(await ref.innerText('#pvTimer'),'00:00')
   assert.equal(await ref.innerText('#pvTimerToggle'),'Timer starten')
   for(const [index,n] of [1,2,3,4,5,4,3,2,1].entries()){
    if(index)await ref.click(index<=4?'#pvNext':'#pvPrev')
    assert.equal(await ref.innerText('#pvCounter'),n+' / 5')
    await screen.waitForFunction(i=>document.querySelector('#presCounter')?.innerText===i+' / 5',n)
    assert.equal(await ref.innerText('#pvCurrent'),await screen.innerText('#presentCanvas'))
    assert.ok(await ref.evaluate(()=>{
     if(document.documentElement.scrollWidth>innerWidth+1)return false
     for(const el of document.querySelectorAll('#pvCurrent,#pvNextSlide')){
      const r=el.getBoundingClientRect()
      const range=new Range();range.selectNodeContents(el)
      if([...range.getClientRects()].some(t=>t.width&&(t.top<r.top-1||t.bottom>r.bottom+1||t.left<r.left-1||t.right>r.right+1)))return false
     }
     return true
    }),'Folie '+n+' bei '+width+' px')
   }
  }
  await a.setViewportSize({width:320,height:820})
  await screen.setViewportSize({width:320,height:620})
  await ref.setViewportSize({width:320,height:620})
  await a.selectOption('#slLayout','content')
  await a.fill('#slBody','Langer Text '.repeat(400)+'Letzte Zeile')
  await a.fill('#slNotes','Notiz'.repeat(200))
  await a.press('#slNotes','Tab')
  for(const [tab,id] of [[ref,'#pvCurrent'],[screen,'#presentCanvas']]){
   await tab.waitForFunction(s=>document.querySelector(s).innerText.includes('Letzte Zeile'),id)
   await tab.locator(id+' .sl-footer').scrollIntoViewIfNeeded()
   assert.ok(await tab.evaluate(s=>{
    const f=document.querySelector(s+' .sl-footer').getBoundingClientRect()
    return f.top>=0&&f.bottom<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1
   },id))
  }
  assert.doesNotMatch(await screen.innerText('body'),/Notiz/)
  await a.click('#stopAudience')
  console.log('Referent und Publikum, fünf Folien, sieben Breiten, Timer und langer Text OK')
 }finally{await ctx.close()}
}
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 await editorRelease(browser,engine)
 await presenterLayout(browser)
 await twoWindows(browser,url,src,fileAction)
 if(engine==='chromium'){
  const leader=await page('rtc'),visitor=await page('rtc')

  for(const tab of [leader,visitor]){
   await tab.setViewportSize({width:320,height:820})
   await tab.click('#btnCollab');await tab.fill('#iceUrl','')
   assert.match(await tab.textContent('#rtcProgress'),/Nicht verbunden/)
   assert.ok(await tab.isDisabled('#rtcDisconnect'))
  }
  await visitor.fill('#rtcRemote','{}');await visitor.click('#btnRtcAccept')
  await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.includes('vollständige Angebot'))
  for(let i=0;i<2;i++){
   await leader.click('#btnRtcOffer');await leader.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Angebot bereit'))
   await visitor.fill('#rtcRemote',await leader.inputValue('#rtcLocal'))
   await visitor.click('#btnRtcAccept');await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Antwort bereit'))
   await leader.fill('#rtcRemote',await visitor.inputValue('#rtcLocal'));await leader.click('#btnRtcAnswer')
   for(const tab of [leader,visitor]){
    await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nachrichtenkanal offen'))
    assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
   }
   await leader.click('#rtcDisconnect')
   for(const tab of [leader,visitor])await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nicht verbunden'))
  }
  await visitor.context().close();await leader.context().close()
 }
 if(engine==='chromium')for(const network of ['tabs','rtc']){
  const host=await page(network),guest=await page(network,network==='tabs'?host.context():undefined)
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  const both=[host,guest]
  if(network==='rtc'){await connect();await guest.waitForFunction(()=>packets.length)}
  const disconnect=async()=>{
   if(network==='rtc'){
    for(const t of both)await t.evaluate(()=>peer.close())
    await guest.waitForFunction(()=>link.readyState==='closed')
   }
  }
  for(const t of both)await t.click('[data-view=slides]')
  await Promise.all([host.fill('#slTitle','A_WERT'),guest.fill('#slKicker','B_WERT')])
  for(const t of both)await t.waitForFunction(()=>testApi.state.deck.slides.some(x=>x.title==='A_WERT'&&x.kicker==='B_WERT'))
  await host.fill('#slNotes','LOCAL_ONLY')
  if(network==='rtc')await disconnect()
  for(const t of both){await t.focus('#slTitle')}
  await host.fill('#slTitle','Links');await guest.fill('#slTitle','Rechts')
  if(network==='rtc')await connect()
  for(const t of both)await t.waitForFunction(()=>document.querySelectorAll('#slideChoices button').length===2)
  await guest.locator('#slideChoices button').filter({hasText:'Rechts'}).click()
  for(const t of both)await t.waitForFunction(()=>!document.querySelector('#slideChoices button')&&testApi.state.deck.slides[0].title==='Rechts')
  if(network==='rtc')await disconnect()
  await Promise.all(both.map(t=>t.click('#btnAddSlide')))
  if(network==='rtc')await connect()
  for(const t of both)await t.waitForFunction(()=>testApi.state.deck.slides.length===7)
  if(network==='rtc')await disconnect()
  host.removeAllListeners('dialog');host.on('dialog',d=>d.accept())
  await Promise.all([host.click('#btnSlideDel'),guest.click('#btnAddSlide')])
  if(network==='rtc')await connect()
  for(const t of both)await t.waitForFunction(()=>testApi.state.deck.slides.length===7&&testApi.state.deck.removals?.some(x=>x.removed))
  if(network==='rtc')assert.doesNotMatch(await guest.evaluate(()=>packets.join('')+JSON.stringify(testApi.state)),/LOCAL_ONLY/)
  await host.waitForTimeout(560)
  await disconnect()
  for(const t of both){
   await t.reload()
   await t.waitForFunction(()=>testApi.state.deck.slides.length===7&&testApi.state.deck.slides[0].title==='Rechts'&&testApi.state.deck.slides[0].kicker==='B_WERT')
  }
  assert.equal(await host.evaluate(()=>testApi.state.deck.slides[0].notes),'LOCAL_ONLY')
  await host.context().close();if(network==='rtc')await guest.context().close()
 }
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 const fit=await page()
 await fit.click('[data-view=slides]')
 for(const width of [320,390,1366]){
  await fit.setViewportSize({width,height:800})
  for(let i=0;i<5;i++){
   await fit.locator('.slide-thumb').nth(i).click()
   assert.ok(await fit.locator('#slidePreview').evaluate(el=>el.clientHeight>=el.scrollHeight-1&&el.clientWidth>=el.scrollWidth-1))
  }
 }
 await fit.context().close()
 const checkSlides=await page()
 await checkSlides.click('[data-view=slides]')
 const countSlides=await checkSlides.evaluate(()=>testApi.state.deck.slides.length)
 await checkSlides.click('#btnSlideDel')
 assert.equal(await checkSlides.evaluate(()=>testApi.state.deck.slides.length),countSlides)
 checkSlides.removeAllListeners('dialog')
 checkSlides.on('dialog',d=>{assert.match(d.message(),/Folie 1/);d.accept()})
 await checkSlides.click('#btnSlideDel')
 await checkSlides.waitForFunction(count=>testApi.state.deck.slides.length===count-1,countSlides)
 await checkSlides.context().close()
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"get_document_stats": ["documents", "slides"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 await click('#btnToggleMd')
 const md='# Über\n\n- Eins\n- Zwei\n\n[Link](https://example.invalid/) und '+String.fromCharCode(96)+'code'+String.fromCharCode(96)
 await fill('#mdEditor',md);await click('#btnToggleMd')
 assert.equal(await p.evaluate(()=>testApi.htmlToMd(document.querySelector('#wysiwygEditor'))),md)
 const editor=await page()
 await editor.getByRole('button',{name:'Neues Dokument'}).press('Enter')
 assert.equal(await editor.inputValue('#docTitleInput'),'Neues Dokument')
 await editor.click('[data-view=slides]')
 await editor.getByRole('button',{name:'Folie 2 öffnen'}).press('Enter')
 assert.equal(await editor.evaluate(()=>testApi.state.activeSlideIdx),1)
 await editor.context().close()
 await click('[data-view=slides]');await fill('#slNotes','PRIVATE_TEST');await p.waitForTimeout(380)
 assert.doesNotMatch(JSON.stringify(await p.evaluate(()=>testApi.shared())),/PRIVATE_TEST|\"notes\"/)
 if(engine==='chromium'){
  const presenter=await p.context().newPage();await presenter.goto(url+'?presenter=1');await presenter.waitForFunction(()=>document.querySelector('#pvNotes').textContent==='PRIVATE_TEST')
  await fill('#slNotes','NOTES_CHANGED')
  await presenter.waitForFunction(()=>document.querySelector('#pvNotes').textContent==='NOTES_CHANGED')
  await click('#btnStartPresent');await click('#btnPresNext');await presenter.waitForFunction(()=>document.querySelector('#pvCounter').textContent.startsWith('2'))
  const audience=await p.context().newPage();await audience.goto(url+'?audience=1');await audience.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('2'))
  assert.doesNotMatch(await audience.locator('body').innerText(),/PRIVATE_TEST|NOTES_CHANGED/)
  for(const [id,label] of [['Toggle','Timer pausieren'],['Toggle','Timer fortsetzen'],['Toggle','Timer pausieren'],['Reset','Timer starten']]){
    await presenter.click('#pvTimer'+id)
    assert.equal(await presenter.innerText('#pvTimerToggle'),label)
  }
  await presenter.click('#pvPrev');await audience.waitForFunction(()=>document.querySelector('#presCounter').textContent.startsWith('1'))
 }
 await p.reload();await p.waitForFunction(()=>testApi.activeDoc().markdown.includes('example.invalid'))

 if(engine==='chromium'){
  const host=await page('rtc'),guest=await page('rtc')
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  await connect()
  await host.evaluate(()=>link.send('{'))
  await host.waitForTimeout(140)
  await host.evaluate(()=>{testApi.state.deck.slides[0].notes="PRIVATE_TEST";testApi.activeDoc().markdown="TEST_2";testApi.activeDoc().updatedAt=Date.now();testApi.markDirty()})
  await guest.waitForFunction(()=>testApi.activeDoc().markdown==="TEST_2")
  assert.doesNotMatch(await guest.evaluate(()=>packets.join("")),/PRIVATE_TEST/)
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
  await connect()
  await guest.waitForFunction(()=>packets.length>0)
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
 }

 const a=await page(),b=await page('',a.context())
 const exportJson=async source=>{
   const promise=source.waitForEvent('download')
   await source.locator('#btnExpJson').evaluate(b=>b.click())
   return JSON.parse(fs.readFileSync(await (await promise).path(),'utf8'))
 }
 const reimport=async data=>{
   const target=await page()
   target.removeAllListeners('dialog');target.on('dialog',d=>d.accept())
   await target.setInputFiles('#fileJsonReplace',{name:'Probe.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
   await target.waitForTimeout(500);await target.reload();await target.waitForTimeout(300)
   return target
 }
 for(const [left,right,take] of [['quote','two-col','quote'],['quote','two-col','two-col'],['content','title','title']]){
  const first=await page(),second=await page()
  for(const [t,value] of [[first,left],[second,right]]){
   await t.click('[data-view=slides]')
   await t.selectOption('#slLayout',value)
   await t.focus('#slTitle')
  }
  const input=await exportJson(second)
  await first.click('#btnExportDlg')
  await first.setInputFiles('#fileJsonMerge',{name:'Probe.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(input))})
  await first.waitForSelector('#exportDialog',{state:'hidden'})
  await first.waitForSelector('#slideChoices button')
  for(const key of [left,right]){
   const label=await first.locator('#slLayout option[value="'+key+'"]').textContent()
   const button=first.getByRole('button',{name:'Folie 1 · Layout · Übernehmen · '+label,exact:true})
   assert.equal(await button.count(),1)
   assert.equal(await button.innerText(),'Übernehmen · '+label)
  }
  const label=await first.locator('#slLayout option[value="'+take+'"]').textContent()
  await first.getByRole('button',{name:'Folie 1 · Layout · Übernehmen · '+label,exact:true}).click()
  assert.equal(await first.inputValue('#slLayout'),take)
  assert.equal(await first.locator('#slideChoices button').count(),0)
  assert.equal(await first.locator('#slidePreview').getAttribute('aria-label'),'Folie 1 · '+label)
  assert.equal((await exportJson(first)).deck.slides[0].layout,take)
  await first.waitForTimeout(600)
  await first.reload();await first.click('[data-view=slides]')
  assert.equal(await first.inputValue('#slLayout'),take)
  assert.equal(await first.locator('#slideChoices button').count(),0)
  await first.context().close();await second.context().close()
 }
 const sections=await page()
 for(const width of [320,390,1366]){
   await sections.setViewportSize({width,height:800})
   const long='# Doppelt\n'+('Abschnitt mit Text\n'.repeat(80))+'## Doppelt\nEnde'
   await sections.click('#btnToggleMd');await sections.fill('#mdEditor',long)
   const second=sections.locator('#outlineList button').nth(1)
   await second.press('Enter')
   assert.ok(await sections.evaluate(()=>{const e=document.querySelector('#mdEditor');return e===document.activeElement&&e.selectionStart===e.value.indexOf('##')&&e.scrollTop>0}))
   await sections.click('#btnToggleMd');await second.click()
   assert.ok(await sections.evaluate(()=>document.activeElement.id==='wysiwygEditor'&&getSelection().anchorNode===document.querySelector('#wysiwygEditor h2')))
 }
 await sections.context().close()
 const rich=await page()
 const original='| Spalte | Wert |\\n|--|--|\\n|A|2|\\n![Alternativtext](bild.png)'.replaceAll('\\\\n','\\n')
 await rich.click('#btnToggleMd');await rich.fill('#mdEditor',original)
 await rich.click('#btnToggleMd');assert.ok(await rich.isVisible('#mdEditor'))
 rich.removeAllListeners('dialog');rich.on('dialog',d=>d.accept())
 await rich.click('#btnToggleMd');await rich.fill('#wysiwygEditor','Bearbeitung')
 await rich.waitForTimeout(500);await rich.reload();await rich.waitForSelector('#docChangeCount')
 assert.doesNotMatch(JSON.stringify(await rich.evaluate(()=>testApi.shared())),/Alternativtext|versions/)
 await rich.click('#docChangeCount')
 const variant=rich.locator('#docVersions details').filter({hasText:'Alternativtext'}).first()
 await variant.locator('summary').press('Enter')
 await rich.waitForTimeout(1700)
 assert.ok(await variant.locator('button').isVisible())
 assert.ok(await variant.locator('summary').evaluate(el=>document.activeElement===el))
 const otherTab=await page('',rich.context())
 await otherTab.click('[data-view=slides]')
 await otherTab.fill('#slNotes','Notiz im zweiten Fenster')
 await otherTab.waitForFunction(()=>document.querySelector('#saveStatus').innerText.includes('Lokal gespeichert'))
 await rich.bringToFront()
 await rich.waitForTimeout(1300)
 assert.ok(await variant.locator('button').isVisible())
 await variant.locator('button').click()
 assert.equal(await rich.inputValue('#mdEditor'),original)
 await rich.context().close()
 for(const tab of [a,b])await tab.click('#btnToggleMd')
 await Promise.all([a.fill('#mdEditor','TEXT_A'),b.fill('#mdEditor','TEXT_B')])
 for(const tab of [a,b])await tab.waitForFunction(()=>document.querySelector('#saveStatus').innerText.includes('Lokal gespeichert'))
 await b.waitForFunction(async()=>{
   const saved=await testApi.loadData(),doc=saved?.documents?.find(d=>d.id===testApi.activeDoc().id)
   return doc&&['TEXT_A','TEXT_B'].every(marker=>[doc,...doc.versions||[]].some(row=>row.markdown===marker))
 })
 await b.reload()
 await b.waitForFunction(()=>['TEXT_A','TEXT_B'].every(marker=>[testApi.activeDoc(),...testApi.activeDoc().versions||[]].some(row=>row.markdown===marker)))
 const both=await b.evaluate(()=>[testApi.activeDoc(),...testApi.activeDoc().versions].map(x=>x.markdown))
 for(const marker of ['TEXT_A','TEXT_B'])assert.ok(both.includes(marker))
 for(const tab of [a,b])await tab.click('[data-view=slides]')
 await a.fill('#slNotes','LOKAL_A');await a.waitForTimeout(500)
 await b.fill('#slTitle','Titel B');await b.waitForTimeout(500)
 await a.reload();await a.waitForFunction(()=>testApi.state.deck.slides[0].notes==='LOKAL_A')
 await a.click('[data-view=slides]')
 await Promise.all([a.fill('#slNotes','PARALLEL_A'),b.fill('#slNotes','PARALLEL_B')])
 await b.waitForTimeout(700);await b.reload()
 await b.waitForFunction(()=>['PARALLEL_A','PARALLEL_B'].every(txt=>testApi.state.deck.slides[0].noteLog?.some(v=>v.text===txt)))
 const back=await exportJson(b),fresh=await reimport(back)
 for(const x of ['LOKAL_A','PARALLEL_A','PARALLEL_B'])assert.ok(await fresh.evaluate(x=>testApi.state.deck.slides[0].noteLog.some(v=>v.text===x),x))
 assert.doesNotMatch(JSON.stringify(await fresh.evaluate(()=>testApi.shared())),/LOKAL_A|PARALLEL|noteLog|notes/)
 await fresh.click('[data-view=slides]');await fresh.click('#historyTitle')
 const restore=fresh.locator('#versions button').filter({hasText:'LOKAL_A'})
 await restore.click();assert.equal(await fresh.inputValue('#slNotes'),'LOKAL_A')
 await fresh.context().close();await a.context().close()
 // Testdoubles for both storage backends, scoped to this temporary page.
 const linkSource=await page()
 await linkSource.fill('#docTitleInput','Linkprobe')
 await linkSource.waitForTimeout(500)
 await linkSource.click('#btnCollab');await linkSource.click('#btnShareHash')
 await linkSource.waitForFunction(()=>document.querySelector('#shareHashOut').value.includes('#snap='))
 const sharedLink=await linkSource.inputValue('#shareHashOut')
 assert.ok(sharedLink.startsWith(url+'#snap='))
 await linkSource.context().close()
 for(const withData of [true,false]){
  const target=await page()
  if(withData){
   await target.click('[data-view=slides]');await target.fill('#slNotes','LOKALE_NOTIZ')
   await target.waitForTimeout(500)
   await target.goto(url+'?open=1'+sharedLink.slice(url.length))
   await target.waitForTimeout(400)
   assert.equal(await target.evaluate(()=>testApi.state.documents.some(x=>x.title==='Linkprobe')),false)
  }
  target.removeAllListeners('dialog');target.on('dialog',d=>d.accept())
  await target.goto(url+'?open=2'+sharedLink.slice(url.length))
  const transferred=t=>t.waitForFunction(()=>!location.hash&&testApi.state.documents.some(x=>x.title==='Linkprobe'))
  await transferred(target);await target.reload();await transferred(target)
  const other=await page('',target.context());await transferred(other)
  const backup=other.waitForEvent('download')
  await other.locator('#btnExpJson').evaluate(b=>b.click())
  const content=fs.readFileSync(await (await backup).path(),'utf8')
  assert.match(content,/Linkprobe/)
  if(withData){
   assert.match(content,/LOKALE_NOTIZ/)
   assert.doesNotMatch(await other.evaluate(()=>JSON.stringify(testApi.shared())),/LOKALE_NOTIZ/)
  }
  await target.context().close()
 }
 if(engine==='chromium'&&require('node:child_process').spawnSync('pdftotext',['-v']).status===0){
   const print=await page()
   await print.click('#btnToggleMd')
   for(const text of ['PRIVATE_ALTENTWURF','FREIGABE_MARKER']){
     await print.fill('#mdEditor',text);await print.waitForFunction(()=>document.querySelector('#saveStatus').innerText.includes('Lokal gespeichert'))
   }
   await print.click('#btnToggleMd');await print.click('#docChangeCount')
   await print.locator('#docVersions details').filter({hasText:'PRIVATE_ALTENTWURF'}).first().locator('summary').click()
   const input=await print.pdf({format:'A4'})
   const text=require('node:child_process').execFileSync('pdftotext',['-','-'],{input,encoding:'utf8'})
   assert.match(text,/FREIGABE_MARKER/);assert.doesNotMatch(text,/PRIVATE_ALTENTWURF|Dokumentfassungen/)
   await print.context().close()
 }
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.saveData(testApi.state)
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 {
  const screen=await page()
  await screen.setViewportSize({width:320,height:800})
  await screen.evaluate(()=>{
   const d=testApi.activeDoc()
   d.versions=['EINS','ZWEI','DREI'].map(mark=>({markdown:mark,title:'Gleicher Titel',updatedAt:123456789}))
   testApi.displayHistory()
  })
  await screen.click('#docChangeCount')
  const rows=screen.locator('#docVersions details')
  assert.equal(new Set(await rows.locator('summary').allTextContents()).size,3)
  const before=await screen.evaluate(()=>testApi.activeDoc().markdown)
  for(let i=0;i<3;i++){
   const summary=rows.nth(i).locator('summary')
   await summary.press('Enter')
   assert.equal(await rows.nth(i).locator('pre').innerText(),['EINS','ZWEI','DREI'][i])
   assert.equal(await rows.nth(i).getByRole('button',{name:'Fassung '+(i+1)+' übernehmen',exact:true}).count(),1)
   await summary.press('Enter')
  }
  assert.equal(await screen.evaluate(()=>testApi.activeDoc().markdown),before)
  await rows.nth(1).locator('summary').click()
  await screen.getByRole('button',{name:'Fassung 2 übernehmen',exact:true}).press('Space')
  assert.equal(await screen.evaluate(()=>testApi.activeDoc().markdown),'ZWEI')
  assert.doesNotMatch(await screen.evaluate(()=>JSON.stringify(testApi.shared())),/EINS|DREI/)
  await screen.emulateMedia({media:'print'})
  assert.equal(await screen.isVisible('#docVersions'),false)
  assert.ok(await screen.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await screen.context().close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
