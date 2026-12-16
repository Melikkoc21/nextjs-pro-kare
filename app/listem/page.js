import {SavedList} from '@/components/ui';
export const metadata={title:'Listem'};
export default function List(){return <section className="discover"><p className="eyebrow">KİŞİSEL ARŞİV</p><h1 className="pageTitle">İzleme listem</h1><p className="sub">Eklediğin filmler bu tarayıcıda saklanır.</p><SavedList/></section>}
