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

