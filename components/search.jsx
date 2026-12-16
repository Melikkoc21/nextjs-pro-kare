'use client';
import {useEffect,useState} from 'react';
import {Cards} from './ui';
import {filterFilms} from '@/lib/films.mjs';
export default function Search({initial,genres}){
 const [query,Q]=useState(''),[genre,G]=useState(''),[remote,R]=useState(null);
 useEffect(()=>{
  if(query.trim().length<2)return;
  const controller=new AbortController();
  const timer=setTimeout(async()=>{
   try {
    const p=new URLSearchParams({q:query,tur:genre});
    const result=await fetch('/api/filmler?'+p,{signal:controller.signal});
    if(result.ok) R({query,genre,...await result.json()});
   }catch{}
  },250);
  return()=>{clearTimeout(timer);controller.abort()};
 },[query,genre]);
 const result=remote?.query===query&&remote?.genre===genre?remote:null;
 const shown=result?.films||filterFilms(initial,query,genre);
 return <>
  <div className="toolbar"><label><span className="sr">Film ara</span><input type="search" value={query} maxLength={100} onChange={e=>Q(e.target.value)} placeholder="Film ara: Interstellar…"/></label>
  <div className="filters" aria-label="Film türleri">{['',...genres].map(g=><button key={g} type="button" aria-pressed={genre===g} onClick={()=>G(g)}>{g||'Tümü'}</button>)}</div></div>
  <p className="result" aria-live="polite">{shown.length} film{result?.source==='tmdb'?' · TMDB':''}</p>
  {shown.length?<Cards films={shown}/>:<div className="empty"><h3>Film bulunamadı.</h3><p>Başka bir ad ara ya da seçili türü değiştir.</p><button className="save" onClick={()=>{Q('');G('')}}>Filtreleri temizle</button></div>}
 </>;
}
