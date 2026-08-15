import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const url='http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:720}});
page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
await page.goto(url);await page.waitForFunction(()=>window.__fathom);await page.screenshot({path:'proof/title.png'});
await page.evaluate(()=>{const f=window.__fathom;f.reset({seed:42});f.startDive();f.beginPlay();f.setCreatureAI(false);f.setForager({tx:18,ty:14,dir:'left'});f.setBrightness(.72);f.setPredator('gloamfin',{tx:17,ty:12,dir:'down',mode:'wander'});f.spawnDrifter({tx:23,ty:12});f.clearCooldowns();f.press('Space');f.step(55)});await page.screenshot({path:'proof/gameplay.png'});
await page.evaluate(()=>{const f=window.__fathom;f.setCreatureAI(false);for(let i=0;i<3;i++){f.setPredator('gloamfin',{tx:f.snapshot().forager.tx,ty:f.snapshot().forager.ty,mode:'wander'});f.step(1);if(i<2)f.beginPlay()}});await page.screenshot({path:'proof/game-over.png'});await page.close();
async function video(name,setup,ms){const ctx=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:'proof/.tmp',size:{width:1280,height:720}}});const p=await ctx.newPage();await p.goto(url);await p.waitForFunction(()=>window.__fathom);await p.evaluate(setup);await p.waitForTimeout(ms);const video=p.video();await p.close();const vp=await video.path();await ctx.close();await fs.rename(vp,`proof/${name}.webm`)}
await video('sonar',()=>{const f=window.__fathom;f.reset({seed:7});f.startDive();f.beginPlay();f.setCreatureAI(false);f.setForager({tx:18,ty:14,dir:'left'});f.setPredator('gloamfin',{tx:12,ty:12,dir:'right',mode:'wander'});f.clearCooldowns();f.press('Space');f.setAutoStep(true)},2400);
await video('hunt',()=>{const f=window.__fathom;f.reset({seed:11});f.startDive();f.beginPlay();f.setBrightness(1);f.setForager({tx:18,ty:14,dir:'left'});f.setPredator('lanternjaw',{tx:18,ty:12,dir:'down',mode:'wander'});f.keyDown('ArrowLeft');f.setAutoStep(true);setTimeout(()=>{f.keyUp('ArrowLeft');f.press('ShiftLeft')},1700)},3500);
await browser.close();await fs.rm('proof/.tmp',{recursive:true,force:true});
