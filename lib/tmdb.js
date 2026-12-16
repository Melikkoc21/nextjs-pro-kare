import 'server-only';
export async function tmdb(path,params={}){
 if(!process.env.TMDB_READ_TOKEN)return null;
 const u=new URL('https://api.themoviedb.org/3'+path);
 Object.entries({language:'tr-TR',...params}).forEach(([k,v])=>u.searchParams.set(k,v));
 const res=await fetch(u,{headers:{Authorization:'Bearer '+process.env.TMDB_READ_TOKEN},signal:AbortSignal.timeout(6500),cache:'no-store'});
 if(res.status===404)return null;
 if(!res.ok)throw new Error('Film verisi alınamadı');
 return res.json();
}
export const toFilm=x=>({id:'tmdb-'+x.id,name:x.title,tr:x.original_title,year:(x.release_date||'').slice(0,4),genre:x.genres?.[0]?.name||'',duration:x.runtime||0,note:x.overview||'Bu film için özet bulunmuyor.',style:'arrival',remote:true});
