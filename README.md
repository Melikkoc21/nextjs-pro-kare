# KARE · Next.js Pro

Türkçe bir film keşif uygulaması. Film arama, tür filtreleme, dinamik detay sayfası, izleme listesi ve açık/koyu tema içerir. Film oynatmaz; kartlardaki kapaklar özgün CSS çizimleridir.

![Uygulamanın gerçek tarayıcı önizlemesi: keşfet, arama, detay, listeye ekleme ve temayı değiştirme](docs/demo.gif)

## Çalıştırma

Node.js 22.13 veya üzeri ve npm gerekir.

```bash
npm ci
npm run dev
```

Tarayıcı: **http://localhost:3000**

```bash
npm test
npm run build
npm start
```

Varsayılan örnek katalog internet bağlantısı veya API anahtarı gerektirmez. Favoriler ve tema aynı tarayıcıda saklanır.

## Sayfalar

| Yol | İçerik |
| --- | --- |
| / | Keşfet, film arama ve tür filtreleri |
| /film/[id] | Dinamik film detayı ve listeye ekleme |
| /listem | Tarayıcıda saklanan izleme listesi |
| /api/filmler | JSON arama: örneğin /api/filmler?q=dune |

## İsteğe bağlı TMDB araması

1. `.env.example` dosyasını `.env.local` olarak kopyala. PowerShell: `Copy-Item .env.example .env.local`.
2. TMDB **API Read Access Token** değerini `TMDB_READ_TOKEN` alanına yaz ve sunucuyu yeniden başlat.
3. En az iki karakterle, **Tümü** seçiliyken yapılan aramalar TMDB’yi kullanır. TMDB kapalıysa veya isteğe yanıt vermezse yerel katalog aranır. Yerel tür filtreleri demo kataloğuna uygulanır.

Anahtar istemciye gönderilmez; `.env.local` dosyasını GitHub’a yükleme. TMDB verisi entegrasyonu isteğe bağlıdır. Bu uygulama TMDB tarafından onaylanmış değildir. Gerçek API anahtarı kullanılmadan yerel mod doğrulandı.

## Yapı

- `app/`: Next.js App Router, sunucuda hazırlanan sayfalar, dinamik rota ve arama API’si.
- `components/`: istemcideki arama, tema ve izleme listesi.
- `lib/`: örnek film verisi, filtreleme ve isteğe bağlı TMDB istemcisi.
- `test/`: arama ve filtreleme için Node testleri.

[Ödevdeki Türkçe film uygulaması videosu](https://www.youtube.com/watch?v=1Pkd-4jhPMw) · [Next.js App Router](https://nextjs.org/docs/app) · [TMDB arama belgesi](https://developer.themoviedb.org/reference/search-movie)

Bu proje, ders videosunun film keşfi akışına göre hazırlanmış özgün bir uygulamadır. Sunucu gerektiren rota ve API nedeniyle tam sürüm GitHub Pages üzerinde çalışmaz; kaynak, README ve GIF GitHub’da paylaşılabilir.
