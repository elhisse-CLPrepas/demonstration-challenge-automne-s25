import { readFile, readdir, access, writeFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'..');
const read=async p=>(await readFile(path.join(root,p),'utf8')).replace(/^\uFEFF/,'');
const evidence=JSON.parse(await read('src/evidence.json'));
assert.equal(evidence.length,10);assert.equal(new Set(evidence.map(p=>p.id)).size,10);
assert.deepEqual([...new Set(evidence.map(p=>p.module))],['01','02','03','04','05','06','07']);
for(const p of evidence){assert.match(p.sha256,/^[a-f0-9]{64}$/);assert.ok(p.excerpt.length>50);assert.ok(p.limit);assert.ok(p.locator);await access(path.join(root,'dist',p.download));}
assert.deepEqual(evidence.slice(7).map(p=>p.id),['P08','P09','P10']);
for(const p of evidence.slice(7)){assert.equal(p.provenance,'github');assert.ok(p.sourceUrl.includes('/blob/'+p.commit+'/'));}
const fix=evidence.find(p=>p.id==='P09').comparison;assert.notEqual(fix.before,fix.after);assert.ok(fix.afterLine.includes('navigator.serviceWorker.controller'));assert.ok(fix.afterLine.includes('applyButton.hidden=true'));
const progression=JSON.parse(await read('public/preuves/avant-apres.json'));
assert.ok(progression.avant_present&&progression.apres_present&&progression.fond_avant&&progression.fond_apres);
let links=0;
for(const dir of ['documents','preuves'])for(const name of await readdir(path.join(root,'public',dir))){
 if(!name.endsWith('.md'))continue;
 const source=(await read(`public/${dir}/${name}`)).replace(/```[\s\S]*?```/g,'');
 assert.ok(!source.includes('\uFFFD'),`Encodage ${name}`);
 for(const match of source.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)){
  const target=match[1];if(/^(https?:|mailto:|#)/.test(target))continue;
  await access(path.resolve(root,'public',dir,decodeURIComponent(target.split('#')[0])));links++;
 }
}
const html=await read('dist/index.html');assert.match(html,/lang="fr"/);
assert.ok(html.includes('/demonstration-challenge-automne-s25/assets/'),'Base Pages');
for(const file of ['package-lock.json','.github/workflows/pages.yml','AGENTS.md'])await access(path.join(root,file));
const result={date:new Date().toISOString(),preuves:10,modules:7,liensMarkdownLocaux:links,avantApresGit:true,basePages:true,resultat:'CONFORME',limite:'Controle statique. La recette navigateur figure dans le rapport qualite.'};
await writeFile(path.join(root,'docs/verification-build.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
