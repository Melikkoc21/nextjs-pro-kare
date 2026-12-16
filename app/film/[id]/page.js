import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Poster,Save} from '@/components/ui';
import {findFilm} from '@/lib/films.mjs';
import {tmdb,toFilm} from '@/lib/tmdb';
async function filmFor(id){
 if(/^tmdb-\d{1,10}$/.test(id)){try{const f=await tmdb('/movie/'+id.slice(5));return f&&toFilm(f)}catch{return null}}
 return findFilm(id);
}
export async function generateMetadata({params}){const f=await filmFor((await params).id);return {title:f?.name??'Film bulunamadı',description:f?.note};}
export default async function Detail({params}){const f=await filmFor((await params).id);if(!f)notFound();return <div className="detail"><Link href="/#kesfet" className="back">Keşfe dön</Link><div className="detailLayout"><Poster film={f}/><section><p className="eyebrow">{f.genre||'FİLM'}{f.year?' · '+f.year:''}</p><h1>{f.name}</h1>{f.tr!==f.name&&<p className="sub">{f.tr}</p>}{f.duration>0&&<p className="sub">Süre: {f.duration} dakika</p>}<p className="desc">{f.note}</p><Save film={f}/>{f.remote&&<p className="sub credit">Film verisi: <a href="https://www.themoviedb.org/">TMDB</a>. Bu proje TMDB tarafından onaylanmamıştır.</p>}</section></div></div>}
