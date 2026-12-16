import Link from 'next/link';
import Search from '@/components/search';
import {Poster,Save} from '@/components/ui';
import {films,genres} from '@/lib/films.mjs';
export default function Home(){const f=films[0];return <>
 <section className="hero"><Poster film={f}/><div className="heroContent"><p className="eyebrow">KARE’NİN SEÇİMİ / 01</p><h1>Interstellar</h1><p className="sub">2014 · Bilim kurgu · 169 dk</p><p className="heroNote">{f.note}</p><div className="actions"><Link className="primary" href="/film/interstellar">Film detayları</Link><Save film={f}/></div></div></section>
 <section className="discover" id="kesfet"><p className="eyebrow">FİLM ARŞİVİ</p><h2>Filmleri keşfet</h2><Search initial={films} genres={genres}/></section>
 </>}
