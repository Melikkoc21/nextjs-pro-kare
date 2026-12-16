import {filterFilms,films,genres} from '@/lib/films.mjs';
import {tmdb,toFilm} from '@/lib/tmdb';
export async function GET(req){
 const {searchParams}=new URL(req.url);
 const q=(searchParams.get('q')||'').trim(),g=searchParams.get('tur')||'';
 if(q.length>100 || (g&&!genres.includes(g)))return Response.json({error:'Geçersiz arama.'},{status:400});
 if(q.length>=2 && !g && process.env.TMDB_READ_TOKEN){
  try{
   const result=await tmdb('/search/movie',{query:q,include_adult:'false'});
   if(result)return Response.json({films:(result.results||[]).slice(0,24).map(toFilm),source:'tmdb'});
  }catch{}
 }
 return Response.json({films:filterFilms(films,q,g),source:'local'});
}
