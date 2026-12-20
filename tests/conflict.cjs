// Separate edits in two tabs, interrupted write and deliberate choice on next launch.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const playwright=require('playwright');
const source=path.resolve(__dirname,'../index.html');
const engine=process.argv[2]||'chromium';
const A='EntwurfEins93',B='EntwurfZwei65';
(async()=>{
  const b=await playwright[engine].launch(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  try{
    const ctx=await b.newContext({locale:'de-DE'});
    const url='https://test.invalid/document-slide-studio/';
    await ctx.route('**/*',r=>r.fulfill({contentType:'text/html',body:r.request().url()===url?fs.readFileSync(source):'<!doctype html>'}));
    const tabs=[];
    async function open(app=true){
      const p=await ctx.newPage();tabs.push(p);p.setDefaultTimeout(7500);
      await p.goto(app?url:url+'block');
      if(app){
        await p.waitForTimeout(330);await p.click('[data-view=slides]');
        await p.waitForSelector('#slTitle');
      }
      return p;
    }
    const a=await open(),other=await open(),blocker=await open(false);
    const cdp=engine==='chromium'?await ctx.newCDPSession(a):null;
    await blocker.evaluate(async()=>{
      const results=await indexedDB.databases();
      if(!results.length)throw Error('Keine Datenbank');
      for(const row of results){
        const db=await new Promise((ok,no)=>{const r=indexedDB.open(row.name);r.onerror=no;r.onsuccess=()=>ok(r.result)});
        const table=db.objectStoreNames[0],tx=db.transaction(table,'readwrite'),store=tx.objectStore(table);
        const until=performance.now()+9000;
        function hold(){if(!window.unlock&&performance.now()<until)store.get('test').onsuccess=hold}
        hold();tx.oncomplete=()=>db.close();
      }
    });
    await a.fill('#slTitle',A);
    await blocker.waitForFunction(t=>Object.keys(localStorage).some(k=>k.includes(':pending:v1:')&&localStorage.getItem(k).includes(t)),A);
    if(cdp){
      const crashed=a.waitForEvent('crash');
      cdp.send('Page.crash').catch(()=>{});await crashed;
    }else await a.close();
    await other.fill('#slTitle',B);
    await blocker.evaluate(()=>window.unlock=true);
    await other.waitForFunction(()=>document.querySelector('#saveStatus')?.innerText.includes('Lokal gespeichert'));
    await other.close();
    const q=await open();
    assert.equal(await q.inputValue('#slTitle'),B);
    const box=q.locator('.pending-edit').filter({hasText:'liegt separat vor'});
    await box.waitFor();
    const [download]=await Promise.all([q.waitForEvent('download'),box.getByRole('button',{name:'Zwischenstand als JSON sichern'}).click()]);
    const out=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
    assert.equal(out.deck.slides[0].title,A);
    assert(!JSON.stringify(out).includes(B));
    const drop=box.getByRole('button',{name:'Zwischenstand verwerfen'});
    q.once('dialog',d=>d.dismiss());await drop.click();
    assert(await box.isVisible());
    q.once('dialog',d=>d.accept());await drop.click();
    assert.equal(await box.count(),0);
    await q.close();
    const last=await open();
    assert.equal(await last.inputValue('#slTitle'),B);
    assert.equal(await last.locator('.pending-edit').count(),0);
    console.log(JSON.stringify({engine,version:b.version(),crashed:!!cdp,action:'separate Kopie',selected:B,downloaded:out.deck.slides[0].title,cancel:true,remove:true,afterRestart:true}));
  }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
