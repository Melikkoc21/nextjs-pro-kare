import {test} from 'node:test';
import assert from 'node:assert/strict';
import {films,filterFilms,findFilm} from '../lib/films.mjs';
test('orijinal ad ve Türkçe adla arar',()=>{assert.equal(filterFilms(films,'interstellar')[0].id,'interstellar');assert.equal(filterFilms(films,'YILDIZLARARASI')[0].id,'interstellar')});
test('Türkçe karakterleri ve baştaki boşluğu tolere eder',()=>assert.equal(filterFilms(films,'  ruhlarin kacisi ')[0].id,'spirited-away'));
test('tür ve ad filtrelerini birlikte uygular',()=>assert.deepEqual(filterFilms(films,'dune','Dram'),[]));
test('boş arama tüm filmleri verir',()=>assert.equal(filterFilms(films).length,8));
test('geçersiz film kimliği sonuç döndürmez',()=>assert.equal(findFilm('olmayan'),undefined));
