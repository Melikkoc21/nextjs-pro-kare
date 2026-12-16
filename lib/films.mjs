export const films=[
 {id:'interstellar',name:'Interstellar',tr:'Yıldızlararası',year:2014,genre:'Bilim kurgu',duration:169,style:'orbit',note:'Dünya yaşanmaz hâle gelirken bir grup astronot, insanlık için yeni bir yuva arar.'},
 {id:'inception',name:'Inception',tr:'Başlangıç',year:2010,genre:'Bilim kurgu',duration:148,style:'city',note:'Rüyalara sızabilen bir ekip bu kez bilgi çalmak yerine bir fikir yerleştirmeye çalışır.'},
 {id:'dune',name:'Dune',tr:'Çöl Gezegeni',year:2021,genre:'Bilim kurgu',duration:155,style:'dune',note:'Paul Atreides, çöllerle kaplı Arrakis’te ailesinin kaderini değiştiren bir mücadeleye sürüklenir.'},
 {id:'arrival',name:'Arrival',tr:'Geliş',year:2016,genre:'Bilim kurgu',duration:116,style:'arrival',note:'Bir dilbilimci, Dünya’ya gelen ziyaretçilerle ortak bir dil bulmaya çalışır.'},
 {id:'spirited-away',name:'Spirited Away',tr:'Ruhların Kaçışı',year:2001,genre:'Animasyon',duration:125,style:'spirit',note:'Chihiro, ailesini kurtarmak için ruhların dünyasında tek başına yolunu bulur.'},
 {id:'wall-e',name:'WALL·E',tr:'Vol.i',year:2008,genre:'Animasyon',duration:98,style:'city',note:'Dünya’da yalnız kalan küçük bir robot, beklenmedik bir ziyaretle uzaya uzanan bir maceraya atılır.'},
 {id:'grand-budapest',name:'The Grand Budapest Hotel',tr:'Büyük Budapeşte Oteli',year:2014,genre:'Komedi',duration:99,style:'hotel',note:'Bir otel görevlisi ve genç çırağı, bir miras ve kayıp bir tablonun peşindeki maceranın ortasında kalır.'},
 {id:'whiplash',name:'Whiplash',tr:'Whiplash',year:2014,genre:'Dram',duration:107,style:'dune',note:'Genç bir caz davulcusu, sınırlarını zorlayan bir eğitmenin gözetiminde çalışır.'}
];
export const genres=[...new Set(films.map(x=>x.genre))];
const fold=x=>x.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('ı','i');
export function filterFilms(items,query='',genre=''){
 const q=fold(query);
 return items.filter(f=>(!genre||f.genre===genre)&&(!q||fold(f.name+' '+(f.tr||'')).includes(q)));
}
export const findFilm=id=>films.find(f=>f.id===id);
