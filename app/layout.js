import Link from 'next/link';
import {Theme} from '@/components/ui';
import './style.css';
export const metadata={title:{default:'Kare • Film keşfi',template:'%s • Kare'},description:'Aradığın filmi bul, detayları incele, listene ekle.'};
export default function Root({children}){return <html lang="tr" suppressHydrationWarning><body><a href="#icerik" className="skip">İçeriğe geç</a><header className="wrap top"><Link href="/" className="brand"><span>◈</span> KARE</Link><nav aria-label="Ana menü"><Link href="/#kesfet">Keşfet</Link><Link href="/listem">Listem</Link><Theme/></nav></header><main className="wrap" id="icerik">{children}</main><footer className="wrap foot"><span>KARE / Next.js Pro</span><small>Eğitim amaçlı film keşif uygulaması. Film oynatmaz.</small></footer></body></html>}
