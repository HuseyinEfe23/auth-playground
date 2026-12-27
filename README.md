AUTH - PLAYGROUND



Backend ve authentication mantığını sıfırdan öğrenmek için oluşturduğum çalışma reposu.



0\. Temel - curl -v Analizi



Test komutu: `curl -v https://httpbin.org/get`



Method (`GET`) ve URL (`/get`): `GET`, sunucudan sadece veri okumak/getirmek istediğimizi belirten HTTP metodudur (sunucuda bir değişiklik yapmaz). `/get` ise `httpbin.org` sunucusunda istek attığımız adrestir (path).



Header'lar (Başlıklar): İstek ve yanıt hakkında ekstra bilgi taşıyan etiketlerdir.



Host: httpbin.org ; Hangi sunucuya istek gönderildiğini belirtir.



User-Agent: curl/8.23.0 ; İsteğin bir tarayıcıdan değil `curl` aracından geldiğini bildirir.



content-type: application/json ; Sunucudan dönen verinin JSON formatında olduğunu söyler.



Status Code (`200 OK`): Sunucunun isteğe verdiği kısa durum özetidir. `200 OK`, isteğin sorunsuz alındığını ve başarılı olduğunu gösterir.



Cookie (`Set-Cookie`): Oturum açma gibi durumlarda sunucunun istemciyi hatırlamak için gönderdiği küçük veridir. Bu istekte giriş yapmadığımız ve herkese açık bir test sayfasına (`GET /get`) istek attığımız için yanıtta `Set-Cookie` header'ı yoktur.



Body (Gövde): Sunucunun döndürdüğü asıl içeriktir. Bu yanıttaki JSON verisi, `httpbin.org/get` adresinin özelliği gereği gönderdiğimiz `headers`, `method`, `url` bilgilerini ve dış IP adresimizi (`origin`) geri yansıtır.



















&#x20;Salt neden gerekli?

Aynı şifreyi kullanan iki kullanıcının hash çıktılarının aynı olmaması için her kullanıcıya özel rastgele bir değer (salt) eklenir. Bu sayede saldırganların önceden hazırlanmış tablo (rainbow table) saldırılarıyla şifreleri topluca çözmesi engellenir.



&#x20;Hash neden tersine çevrilemez?

Hash fonksiyonları tek yönlü matematiksel işlemlerdir; girdi verisini sabit uzunlukta karmaşık bir özete dönüştürür ve bu süreçte bilgi kaybı yaşanır. Bu yüzden hash çıktısından orijinal şifreyi geri hesaplamak pratik olarak mümkün değildir.



&#x20;HttpOnly neyi engeller?

HttpOnly flag'i, cookie'ye tarayıcıdaki JavaScript kodlarının (document.cookie) erişmesini engeller. Böylece bir XSS (Cross-Site Scripting) saldırısı durumunda saldırganın kullanıcının session cookie'sini çalmasının önüne geçilir.



