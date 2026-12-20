# backend-auth-track

Sıfırdan küçük bir backend kurup üstüne kendi auth sistemini yazdığın bir öğrenme görevi. Hiçbir projeye bağlı değil.

Amaç çalışan bir app'ten çok şunları gerçekten anlamak: HTTP ve REST, bir backend'in skeleton'ı, authentication ve authorization, hashing ve salting, session ve cookie, OAuth ve JWT.

**Kimler için:** Bazı üyeler için zorunlu, ilgisi ve zamanı olan herkes için opsiyonel. Opsiyonel katılanlar kendi başlangıç günlerinden itibaren aynı aralıklarla ilerler.

## Nasıl çalışılır

- Kendi GitHub hesabında public bir repo aç (ör. `auth-playground`). Kod senin, portföyüne girer.
- Katılmak için bu repoya bir PR açıp aşağıdaki "Katılımcılar" tablosuna adını ve repo linkini ekle. İlk PR'ın bu olsun.
- AI araçlarını kullan, ama önce öğretmen olarak: "bunu bana anlat, neden böyle" diye sor, anladıktan sonra kodla. Yazdığın her satırı açıklayabilmelisin; ara teslimlerde bunu soracağız.
- Kendi reponun root'una bu repodaki `templates/AGENTS.md` dosyasını kopyala; AI aracın böylece sana kodu yazmak yerine öğretir.
- Takıldığında bu repoda bir issue aç; başkası da aynı yerde takılmış olabilir.

## Aşamalar

### 0. Temel (ara teslim: 20 Aralık Pazar)

- TypeScript ve Node.js temelleri, npm, `tsc`
- git: commit, push, branch, PR
- `curl -v` ile bir siteye request atıp output'u oku: method, URL, header, status code, body, cookie

Teslim: repoda ilk commit'ler; README'de kendi cümlelerinle bir `curl -v` output'unun açıklaması.

### 1. Auth'u elle yaz (ara teslim: 27 Aralık Pazar)

- Express + TypeScript skeleton'ı; REST endpoint'leri: `POST /register`, `POST /login`, `POST /logout`, `GET /me`
- Password: register sırasında rastgele bir salt üret, `crypto.scrypt` ya da argon2 ile hash'le, salt ve hash'i sakla; login'de aynı salt'la hash'leyip timing-safe karşılaştır
- Session: login'de rastgele bir session id üret, server'da sakla, cookie ile gönder; `HttpOnly`, `Secure` ve `SameSite` flag'lerini ayarla
- Data SQLite'ta ya da in-memory durabilir

Teslim: dört endpoint curl ile çalışıyor. README'de: salt neden gerekli, hash neden tersine çevrilemez, `HttpOnly` neyi engeller.

### 2-4. Passport, Google ve JWT (ara teslim: 24 Ocak Pazar)

> 28 Aralık - 11 Ocak arası final dönemi; bu aralıkta görev durur.

- 1. aşamadaki flow'u `passport-local` ile yeniden yaz; library'nin senin yerine neyi yaptığını README'ye yaz
- `passport-google-oauth20` ile Google login; OAuth 2.0 flow'unu adım adım bir diyagramla anlat (redirect, code, token)
- `passport-jwt` ile protected bir endpoint

Teslim: README'de authentication ile authorization farkı, session ile JWT farkı, OAuth 2.0 ile OpenID Connect farkı.

### Anlatım (25-31 Ocak haftası)

10-15 dakikada flow'u çiz, canlı demo yap, soruları cevapla.

## Bitti sayılması için

- [ ] Başka biri README'den repoyu kurup bütün flow'ları curl ile deneyebiliyor
- [ ] README'deki soruların cevapları kendi cümlelerinle
- [ ] Repoda secret yok: Google client secret `.env`'de, `.env.example` boş değerlerle
- [ ] Anlatım yapıldı

## İsteğe bağlı derinleşme

- Failed login'de rate limit ve account lockout
- Password reset flow (tek kullanımlık, süreli token)
- Refresh token
- TOTP ile MFA
- CSRF ve CORS'u bilerek kırıp düzeltmek
- App'i nginx arkasında, reverse proxy ile çalıştırmak

## Kaynaklar

Hepsi ücretsiz ve resmî ya da yerleşik kaynaklar (linkler 16 Aralık 2026'da kontrol edildi). Hepsini baştan sona okumak gerekmiyor; takıldığın yerde ilgili bölüme bak, AI'a da "bu sayfadaki şu kısmı anlat" diye sorabilirsin.

**0. Temel**
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- Node.js Learn: https://nodejs.org/en/learn
- Pro Git (ilk 3 bölüm yeter): https://git-scm.com/book/en/v2
- Everything curl: https://everything.curl.dev/
- MDN, HTTP overview: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview

**1. Auth'u elle yaz**
- Express, hello world ve routing: https://expressjs.com/en/starter/hello-world.html
- Node.js `crypto` (`scrypt`, `randomBytes`, `timingSafeEqual`): https://nodejs.org/api/crypto.html
- OWASP Password Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- MDN, HTTP cookies: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
- The Copenhagen Book (auth'u library kullanmadan anlatan kısa rehber): https://thecopenhagenbook.com/

**2-4. Passport, Google ve JWT**
- Passport, authentication kavramı: https://www.passportjs.org/concepts/authentication/
- Passport, username & password tutorial: https://www.passportjs.org/tutorials/password/
- Passport, Sign In with Google tutorial: https://www.passportjs.org/tutorials/google/
- Google, OAuth 2.0 for web server apps: https://developers.google.com/identity/protocols/oauth2/web-server
- Google, OpenID Connect: https://developers.google.com/identity/openid-connect/openid-connect
- OAuth 2.0: https://oauth.net/2/
- JWT introduction: https://jwt.io/introduction

**İsteğe bağlı derinleşme**
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- MDN, CORS: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS

## Katılımcılar

| Kim | Repo | Başlangıç |
|---|---|---|
| Ata Özker Baran (@atazv) | https://github.com/atazv/auth-playground | 16 Aralık 2026 |
