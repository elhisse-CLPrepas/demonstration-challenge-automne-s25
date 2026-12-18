import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const browser=await chromium.launch({headless:true,executablePath:'C:/Users/Utilisateur/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe'});
const context=await browser.newContext({viewport:{width:1440,height:1000}});
const page=await context.newPage();const checks=[];
const url='https://elhisse-clprepas.github.io/atelier-web-module05-ln-ia/';
async function check(name,fn){try{const detail=await fn();checks.push({name,status:'CONFORME',detail});return detail}catch(e){checks.push({name,status:'NON VERIFIE',detail:e.message});return null}}
try{
 await check('Application publique HTTP 200',async()=>{const r=await page.goto(url,{waitUntil:'domcontentloaded'});if(r.status()!==200)throw Error('HTTP '+r.status());return page.title()});
 const manifest=await check('Manifeste et mode standalone',async()=>{const r=await context.request.get(url+'manifest.webmanifest');if(r.status()!==200)throw Error('HTTP '+r.status());const m=await r.json();if(m.display!=='standalone')throw Error('Mode non standalone');return m});
 if(manifest)await check('Icones PWA accessibles',async()=>{for(const i of manifest.icons){const r=await context.request.get(new URL(i.src,url).href);if(r.status()!==200)throw Error(i.src)}return manifest.icons.map(i=>i.sizes)});
 const ready=await check('Service worker actif et cache prepare',async()=>{const state=await page.evaluate(async()=>{const r=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Installation non terminee en 45 secondes')),45000))]);return {scope:r.scope,active:r.active?.scriptURL,caches:await caches.keys()}});if(!state.active||!state.caches.length)throw Error('Worker ou cache absent');return state});
 if(ready){await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(1500);await context.setOffline(true);await check('Rechargement du socle sans reseau',async()=>{await page.reload({waitUntil:'domcontentloaded',timeout:20000});const text=await page.locator('body').innerText();if(text.length<150)throw Error('Contenu insuffisant');return {titre:await page.title(),caracteres:text.length,mode:'reseau desactive dans le contexte isole'}});await context.setOffline(false)}
 const report={date:new Date().toISOString(),url,browser:browser.version(),checks,limites:'Profil Chromium neuf et isole. Hors connexion simule par le navigateur de test. Aucune installation systeme ni mise a jour entre deux installations existantes. Aucune donnee personnelle utilisee.'};
 await writeFile(path.join(root,'docs/recette-pwa-P08.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}finally{await browser.close()}
