'use client';
import Link from 'next/link';
import {useEffect,useState,useSyncExternalStore} from 'react';
const KEY='kare-filmler';
const listeners=new Set();
const event=()=>listeners.forEach(fn=>fn());
function subscribe(fn){listeners.add(fn);window.addEventListener('storage',fn);return()=>{listeners.delete(fn);window.removeEventListener('storage',fn)}}
function read(){try{return localStorage.getItem(KEY)||'[]'}catch{return '[]'}}
function useList(){const raw=useSyncExternalStore(subscribe,read,()=> '[]');try{const a=JSON.parse(raw);return Array.isArray(a)?a:[]}catch{return []}}
export function Save({film}){
 const list=useList(),isSaved=list.some(x=>x.id===film.id);
 function toggle(){
  const safe={id:film.id,name:film.name,tr:film.tr,year:film.year,genre:film.genre,duration:film.duration,style:film.style};
  try{localStorage.setItem(KEY,JSON.stringify(isSaved?list.filter(x=>x.id!==film.id):[safe,...list].slice(0,100)));event()}catch{}
 }
 return <button type="button" className={'save '+(isSaved?'added':'')} aria-label={isSaved?film.name+' listemden çıkar':film.name+' listeme ekle'} aria-pressed={isSaved} onClick={toggle}>{isSaved?'✓ Listemde':'+ Listeme ekle'}</button>;
}
export function Poster({film}){return <div aria-hidden="true" className={'poster art-'+film.style}><i/><b/><span>{film.name.slice(0,1)}</span></div>}
export function Cards({films}){
 return <div className="cards">{films.map(f=><article className="card" key={f.id}><Link href={'/film/'+f.id} className="cardLink" aria-label={f.name+' detayları'}><Poster film={f}/><div className="cardText"><p>{f.genre||'Sinema'} · {f.year||'—'}</p><h3>{f.name}</h3></div></Link><div className="cardEnd"><Save film={f}/></div></article>)}</div>;
}
export function SavedList(){
 const list=useList();
 return list.length?<Cards films={list}/>:<div className="empty"><h2>Henüz film eklemedin.</h2><p>Beğendiğin filmleri Listeme ekle düğmesiyle burada topla.</p><Link className="primary" href="/#kesfet">Filmleri keşfet</Link></div>;
}
export function Theme(){
 const [light,set]=useState(false);
 useEffect(()=>{try{const t=localStorage.getItem('kare-theme')==='light';set(t);document.documentElement.dataset.theme=t?'light':'dark'}catch{}},[]);
 return <button className="theme" type="button" aria-label={light?'Koyu tema':'Açık tema'} onClick={()=>{const n=!light;set(n);document.documentElement.dataset.theme=n?'light':'dark';try{localStorage.setItem('kare-theme',n?'light':'dark')}catch{}}}>{light?'☾':'☼'}</button>;
}
