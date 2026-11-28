#!/usr/bin/env node
// Offline promotional draft generator; no posting, betting advice or API calls.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

export function canonical(value) {
  if (Array.isArray(value)) return '['+value.map(canonical).join(',')+']';
  if (value !== null && typeof value === 'object')
    return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}';
  return JSON.stringify(value);
}
const hash = s => createHash('sha256').update(canonical(s)).digest('hex');
const keys=['1','X','2'];
const date = v => typeof v==='string' && /(?:Z|[+-]\d\d:\d\d)$/.test(v) ? Date.parse(v) : NaN;
export function validate(data) {
  if(data?.schema!==1 || !Array.isArray(data.forecasts)) throw Error('Invalid archive');
  const ids=new Set();
  for(const r of data.forecasts){
    const s=r?.snapshot,p=s?.probabilities,t=r?.settlement;
    if(!s||!p||!t||typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(r.id)||ids.has(r.id)||
       !['home','away','league','model_version'].every(k=>typeof s[k]==='string'&&s[k].trim()&&!/[\x00-\x1f\x7f]/.test(s[k]))||
       !Number.isInteger(s.match_id)||!Number.isInteger(s.season)||
       !keys.every(k=>Number.isFinite(p[k])&&p[k]>=0&&p[k]<=1)||
       Math.abs(keys.reduce((a,k)=>a+p[k],0)-1)>0.00001||
       !Number.isFinite(date(s.created_at))||!Number.isFinite(date(s.kickoff))||date(s.created_at)>=date(s.kickoff)||
       hash(s)!==r.snapshot_sha256) throw Error('Invalid or duplicate forecast');
    if(t.state==='graded'){
      const a=t.score;
      if(!Array.isArray(a)||a.length!==2||a.some(n=>!Number.isInteger(n)||n<0)||t.outcome!==(a[0]>a[1]?'1':a[0]<a[1]?'2':'X'))throw Error('Invalid result');
    }else if(t.state!=='pending'||t.score!==null||t.outcome!==null)throw Error('Invalid settlement');
    ids.add(r.id);
  }
  return data.forecasts;
}
export function drafts(data,now=Date.now()){
  if(!Number.isFinite(now))throw Error('Invalid reference time');
  const rows=validate(data);
  const next=rows.filter(r=>r.settlement.state==='pending'&&date(r.snapshot.created_at)<=now&&date(r.snapshot.kickoff)>now).sort((a,b)=>date(a.snapshot.kickoff)-date(b.snapshot.kickoff)||a.id.localeCompare(b.id))[0];
  const graded=rows.filter(r=>r.settlement.state==='graded'&&date(r.snapshot.kickoff)<now);
  const pct=v=>(v*100).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
  const base='https://szalekmati.github.io/rzotkiewka-ai/';
  const note='Model statystyczny, nie gwarancja wyniku. Materiał informacyjny.';
  const result={generated_at:new Date(now).toISOString(),status:'draft_manual_review',analysis:null,recap:null};
  if(next){
    const s=next.snapshot,p=s.probabilities;
    result.analysis={id:next.id,text:`⚽ ${s.home} – ${s.away}\nStart: ${new Intl.DateTimeFormat('pl-PL',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Warsaw'}).format(date(s.kickoff))} (PL)\n1: ${pct(p['1'])} | X: ${pct(p.X)} | 2: ${pct(p['2'])}\nModel ${s.model_version}. Zapis: ${s.created_at}.\n${note}\n${base}?forecast=${encodeURIComponent(next.id)}#ranking\n#RZOTKIEWKA #AnalizaPilki`};
  }
  if(graded.length){
    const hits=graded.filter(r=>keys.reduce((a,k)=>r.snapshot.probabilities[k]>r.snapshot.probabilities[a]?k:a,keys[0])===r.settlement.outcome).length;
    result.recap={n:graded.length,hits,text:`🫜 Publiczne archiwum: ${hits}/${graded.length} trafień najwyższej klasy 1/X/2, ${graded.length-hits} pomyłek. Pełna rozliczona próba dostępna w archiwum. Trafność nie oznacza zysku z zakładów.\n${base}#ranking`};
  }
  return result;
}
function selfTest(){
 const s={home:'A',away:'B',league:'bl1',season:2026,match_id:1,model_version:'test',created_at:'2026-11-28T10:00:00Z',kickoff:'2026-11-28T12:00:00Z',probabilities:{'1':.5,X:.25,'2':.25}};
 const r={id:'test-1',snapshot:s,snapshot_sha256:hash(s),settlement:{state:'pending',score:null,outcome:null}};
 const now=Date.parse('2026-11-28T11:00:00Z');
 assert.equal(drafts({schema:1,forecasts:[r]},now).analysis.id,r.id);
 assert.equal(drafts({schema:1,forecasts:[r]},date(s.kickoff)).analysis,null);
 assert.throws(()=>validate({schema:1,forecasts:[r,r]}));
 assert.throws(()=>validate({schema:1,forecasts:[{...r,snapshot_sha256:'0'.repeat(64)}]}));
 console.log('4 synthetic assertions passed');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.argv[2]==='--self-test')selfTest();
 else console.log(JSON.stringify(drafts(JSON.parse(readFileSync(process.argv[2]||'predictions.json','utf8'))),null,2));
}
