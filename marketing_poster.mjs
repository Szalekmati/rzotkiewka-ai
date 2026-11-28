#!/usr/bin/env node
// Generate a vertical SVG from the same verified, still-upcoming forecast as marketing_engine.
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { drafts } from './marketing_engine.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { canonical } from './marketing_engine.mjs';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function lines(s){
  const words=s.split(/\s+/), out=[];let line='';
  for(const w of words){
    if(w.length>24)throw Error('Team name needs manual layout');
    if(line&&(line+' '+w).length>24){out.push(line);line=w;}else line+=(line?' ':'')+w;
  }
  if(line)out.push(line);
  if(out.length>3)throw Error('Team name needs manual layout');
  return out;
}
export function poster(data,now=Date.now()){
  const draft=drafts(data,now).analysis;
  if(!draft)return null;
  const r=data.forecasts.find(v=>v.id===draft.id),s=r.snapshot;
  const text=(x,y,v,size=48,color='#f4f8f8',weight=700)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'">'+esc(v)+'</text>';
  const team=(name,y)=>lines(name).map((v,i)=>text(90,y+i*72,v,62)).join('');
  const start=new Intl.DateTimeFormat('pl-PL',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Warsaw'}).format(new Date(s.kickoff));
  const bars=['1','X','2'].map((k,i)=>{
    const y=1000+i*145,p=s.probabilities[k];
    return text(90,y,k,52,'#a6f475')+text(235,y,(100*p).toFixed(1).replace('.',',')+'%',52)+
    '<rect x="90" y="'+(y+28)+'" width="900" height="22" rx="11" fill="#293743"/><rect x="90" y="'+(y+28)+'" width="'+(900*p).toFixed(2)+'" height="22" rx="11" fill="#a6f475"/>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" font-family="system-ui,Arial,sans-serif">'+
  '<rect width="1080" height="1920" fill="#0a0e13"/><rect x="48" y="160" width="984" height="1570" rx="44" fill="#131a22" stroke="#293743" stroke-width="3"/>'+
  text(90,255,'RZOTKIEWKA AI',58,'#a6f475')+text(90,330,'ANALIZA PRZEDMECZOWA',36,'#a2b1bc')+
  team(s.home,445)+text(90,680,'VS',38,'#a6f475')+team(s.away,755)+
  text(90,945,start+' (PL)',34,'#a2b1bc')+bars+
  text(90,1490,'Model statystyczny, nie gwarancja.',34,'#a2b1bc')+
  text(90,1540,'Sprawdź pełną historię prognoz:',34,'#a2b1bc')+
  text(90,1600,'szalekmati.github.io/rzotkiewka-ai/',32,'#a6f475')+
  text(90,1650,'Projekt grafiki • sprawdź przed publikacją',29,'#a2b1bc')+'</svg>';
}
function test(){
  const s={home:'A & B',away:'C < D',league:'bl1',season:2026,match_id:1,model_version:'test',created_at:'2026-11-28T10:00:00Z',kickoff:'2026-11-28T12:00:00Z',probabilities:{'1':.5,X:.25,'2':.25}};
  const r={id:'test-1',snapshot:s,snapshot_sha256:createHash('sha256').update(canonical(s)).digest('hex'),settlement:{state:'pending',score:null,outcome:null}};
  const data={schema:1,forecasts:[r]}, now=Date.parse('2026-11-28T11:00:00Z'),svg=poster(data,now);
  assert(svg.includes('width="1080" height="1920"'));
  assert(svg.includes('A &amp; B'));
  assert(svg.includes('C &lt; D'));
  assert.equal(poster(data,Date.parse(s.kickoff)),null);
  assert.throws(()=>poster({schema:1,forecasts:[{...r,snapshot_sha256:'bad'}]},now));
  console.log('5 synthetic assertions passed');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  if(process.argv[2]==='--self-test')test();
  else{
    const svg=poster(JSON.parse(readFileSync(process.argv[2]||'predictions.json','utf8')));
    if(!svg){console.error('No upcoming verified forecast');process.exitCode=2;}
    else{
      const out=process.argv[3]||'marketing-poster.svg';
      if(!out.endsWith('.svg'))throw Error('Output must be SVG');
      writeFileSync(out,svg,{flag:'wx'});
      console.log(out);
    }
  }
}
