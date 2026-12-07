SPL.gun("1009", 34, {
  okuma: `
## Bugünün haritası
Son bölüm: **portföy performansını ölçmek**. Önce getiriyi doğru hesaplamak (zaman mı para mı ağırlıklı, brüt mü net mi), sonra **riske göre düzeltilmiş** ölçütlerin ilk üçü: **Sharpe**, **Treynor** ve **M²**.

1. Performans analizinin amacı
2. Fonları karşılaştırmadan önce gruplamak
3. Hangi getiri? Zaman ağırlıklı, para ağırlıklı, brüt, net
4. Mutlak ve göreceli performans
5. Sharpe ölçütü
6. Treynor ölçütü
7. M² ölçütü

---

## 1. Performans analizinin amacı
- Değerlendirme (performans analizi) portföy yönetim sürecinin **nihai aşamasıdır**. Yalnızca "diğerlerinden ne kadar iyi?" sorusunu değil, performansı **yaratan nedenleri** de sorgular.

> [!ezber] **Sağlıklı bir performans analizinin üç sorusu**
> 1. Portföyün performansı **ne kadardır**?
> 2. Bu performans **neden** elde edilmiştir?
> 3. Performans **nasıl artırılabilir**?

- Önce getiri ölçülür ve kıyaslanır; sonra nedenler incelenir: getiri ve risk birlikte, yöneticinin katkısı, **varlık seçimi**, **çeşitlendirme**, **piyasa zamanlaması**. Ortalamanın üzerinde getirinin iki önemli faktörü **zamanlama** ve **yatırım aracı seçimidir**.

## 2. Fonları karşılaştırmadan önce gruplamak
- Portföyler bireysel (yöneticinin yönettiği bireysel yatırımcı portföyleri) ve kurumsal (yatırım fonları ve yatırım ortaklıkları) olabilir; verileri halka açık olduğu için örnekler **yatırım fonları** üzerinden verilir.
- Fonların hedefleri ve dolayısıyla riskleri farklıdır: **hisse senedi fonları** yüksek getiri-yüksek risk, **kamu borçlanma araçları fonları** en düşük risk-getiri, **dengeli fonlar** orta grupta.
- Hepsini aynı potada değerlendirmek bazılarını haksız yere cezalandırır, bazılarına hak ettiğinden yüksek not verir. Bu yüzden önce **yatırım hedeflerine göre gruplanır**, sonra getiri-risk oranlarına bakılır.

## 3. Hangi getiri?
> [!ezber] **Nakit akışını kim kontrol ediyor?**
> - **Yatırım fonları** gibi yatırımcının istediği zaman para yatırıp çektiği fonlarda yöneticinin nakit akışlarına **kontrolü yoktur** → nakit akışlarının etkisini dışlayan **zaman ağırlıklı getiri** kullanılır.
> - **Özel sermaye (private equity)** gibi nakit giriş-çıkış zamanını **yöneticinin kendisinin belirlediği** fonlarda → **para ağırlıklı getiri (iç verim oranı)** kullanılır.

- **Net getiri** = brüt getiri − alım-satım komisyonları − yönetim giderleri − idari giderler.
- **Yöneticinin performansı** ölçülürken yalnızca **yöneticinin kontrolündeki** maliyetler düşülür: **alım-satım komisyonları** (işlem sıklığı onun stratejisidir) ve **yönetim ücreti**. **Saklama, denetim, yasal giderler** gibi idari giderler yöneticinin kontrolü dışında olduğu için brüt getiri içinde kalır.
- **Yatırımcı açısından** önemli olan tüm maliyetler düşüldükten sonraki **net getiridir**. Birçok ülkede düzenleyiciler, yatırımcıyı koruma misyonuyla, portföy yönetim şirketlerinden net getiri yayımlamalarını ister.

## 4. Mutlak ve göreceli performans
- Yatırımcılar **riskten kaçındığı** için performans yalnız getiriyle ölçülmez: aynı yüksek getiriyi **daha düşük riskle** elde eden fon daha başarılıdır. Bu yüzden **riske göre düzeltilmiş** ölçütler kullanılır.
- **Mutlak analiz:** portföyün toplam getirisi ve riski üzerinden. İki başlık: **birim risk başına getiri** (Sharpe, Treynor, M², Sortino) ve **farksal getiri / alfa** (Jensen alfası, değerlendirme ölçütü).
- **Göreceli analiz:** performans bir **referans portföye (benchmark)** göre değerlendirilir (bilgi ölçütü, yakalama ölçütü).
- Şekil 9.1: risksiz faizle borç alıp verilebiliyorsa birim risk başına getirisi en yüksek portföyle (A) kurulan **r_f–A doğrusu** her risk düzeyinde daha fazla getiri sunar.

## 5. Sharpe ölçütü (William Sharpe)
> [!ezber] **S_p = (r_p − r_f) / σ_p**
> Risksiz faizi aşan getiri ÷ **toplam risk (standart sapma)**. En yüksek Sharpe en başarılı portföydür. Grafikte r_f ile portföyü birleştiren doğrunun **eğimidir**; Sermaye Piyasası Doğrusu üzerindeki her portföyün Sharpe'ı pazar portföyününkine eşittir.

**Sharpe ölçütünün sınırları**
- Getirilerin **normal dağıldığını** varsayar; asimetrik ya da **kalın kuyruklu** getirili alternatif yatırımlarda yetersiz kalabilir.
- Pay **negatifse** (r_p < r_f) sıralamada kullanılamaz: daha riskli portföy daha az negatif, yani daha iyi görünür.
- Değeri (ör. 0,2 ya da 0,3) tek başına anlam taşımaz, yalnızca kıyaslamada anlamlıdır; farkın **ekonomik anlamlılığını** (servete yüzde kaç yansıdığını) söylemez. Bu eksikliği gidermek için M² geliştirilmiştir.

## 6. Treynor ölçütü (Jack Treynor)
> [!ezber] **T_p = (r_p − r_f) / β_p**
> Sharpe **toplam riski**, Treynor **piyasa (sistematik) riskini** kullanır. Grafikte r_f ile portföyü birleştiren doğrunun eğimidir; Menkul Kıymet Pazarı Doğrusu üzerindeki portföylerin Treynor'u pazarınkine eşittir.

Tablo 9.1 (r_f = %3):

| Portföy | Getiri | σ | β | Sharpe | Treynor |
|---|---|---|---|---|---|
| A | %9 | %12 | 0,52 | 0,50 | 11,5 |
| B | %11 | %28 | 1,50 | 0,29 | 5,3 |
| Pazar | %10 | %19 | 1,00 | 0,37 | 7,0 |

- Burada iki ölçüt aynı sırayı verir (A > pazar > B), ama bu her zaman böyle değildir: **kötü çeşitlendirilmiş** bir fon Treynor'a göre iyi, Sharpe'a göre kötü çıkabilir, çünkü standart sapması yüksektir.
- Treynor'da da pay **pozitif** olmalıdır ve ölçüt de ekonomik anlamlılık hakkında bilgi vermez; bu eksikliği **Jensen alfası** giderir.

> [!dikkat] Hangi ölçüt hangi portföy için?
> s. 203'e göre iyi çeşitlendirilmiş portföyde beta ayırt edici olmadığı için **Sharpe**, iyi çeşitlendirilmemiş portföyde **Treynor** uygundur. Oysa s. 207, yine betayı kullanan **Jensen alfasının** iyi çeşitlendirilmiş geniş portföyler için uygun olduğunu söyler (ders kitaplarında da Treynor genellikle büyük, çeşitlendirilmiş bir portföyün parçası için önerilir). Bu tavsiye sorularda kullanılmadı.

## 7. M² ölçütü (Franco ve Leah Modigliani, 1997)
> [!ezber] **M² = [(r_p − r_f) / σ_p] × σ_m + r_f = S_p × σ_m + r_f**
> Sharpe'ı **piyasa riskiyle** ölçekler: farklı kaldıraçtaki portföyleri **aynı risk düzeyine** getirir. Performansı hem mutlak hem göreceli değerlendirmeye izin verir.
> En büyük avantajı: sonucu yatırımcının kolayca anlayacağı **yüzdesel getiri** cinsinden verir.

- Örnek: r_f = %10, r_p = %15, σ_p = %20, σ_m = %8 → M² = (5/20) × 8 + 10 = **%12**. Piyasa getirisi %11 ise riske göre düzeltilmiş ilave getiri **%1**. Sharpe'lar: portföy 0,25, piyasa 0,125.
`,
  sorular: [
    {
      s: "Notlara göre sağlıklı bir performans analizinin yanıt araması gereken **üç temel soru** hangi seçenekte doğru verilmiştir?",
      c: ["Getiri ne kadar, risk ne kadar, ücret ne kadar?", "Hangi fon birinci, hangi fon sonuncu, ortalama nedir?", "Getiri nominal mi, reel mi, vergi sonrası mı?", "Portföy endeksi geçti mi, yönetici değişmeli mi, ücret düşmeli mi?", "Performans ne kadar, neden böyle, nasıl artırılabilir?"],
      d: 4,
      a: "Performans analizi yalnızca sıralama değildir; performansın **ne kadar** olduğunu, **neden** elde edildiğini ve **nasıl artırılabileceğini** sorgular. Önce getiri ölçülüp kıyaslanır, sonra getiri ve risk birlikte, yöneticinin katkısı, varlık seçimi, çeşitlendirme ve zamanlama incelenir.",
      k: "1009 resmi not s. 199"
    },
    {
      s: "Farklı yatırım fonlarının performansı karşılaştırılmadan önce notlara göre ilk olarak ne yapılmalıdır?",
      c: ["Fonlar yatırım hedeflerine göre gruplandırılmalıdır", "Tüm fonlar tek bir getiri-risk sıralamasına konmalıdır", "Yalnızca en yüksek getirili fonlar seçilmelidir", "Fonların yönetim ücretleri eşitlenmelidir", "Tüm fonlar aynı referans endekse göre ölçülmelidir"],
      d: 0,
      a: "Hisse senedi fonları yüksek, kamu borçlanma araçları fonları en düşük, dengeli fonlar orta risk-getiri grubundadır. Hepsini aynı potada değerlendirmek bazı fonları **haksız yere cezalandırır**, bazılarına hak ettiğinden fazla not verir. Bu yüzden önce **yatırım hedeflerine göre gruplama** yapılır.",
      k: "1009 resmi not s. 199-200"
    },
    {
      s: "Nakit giriş-çıkış zamanlarına **yöneticinin kendisinin karar verdiği** bir **özel sermaye (private equity)** fonunun performansı hangi getiriyle ölçülmelidir?",
      c: ["Zaman ağırlıklı getiri", "Para ağırlıklı getiri", "Aritmetik ortalama dönem getirisi", "Brüt dönem getirisi", "Logaritmik getiri"],
      d: 1,
      a: "Yönetici nakit akışlarını kendisi kontrol ettiğinde **para ağırlıklı getiri (iç verim oranı)** kullanılır. Yatırımcıların istediği zaman para yatırıp çektiği yatırım fonlarında ise yöneticinin nakit akışları üzerinde kontrolü olmadığı için bu etkiyi dışlayan **zaman ağırlıklı getiri** kullanılır.",
      k: "1009 resmi not s. 200"
    },
    {
      s: "**Portföy yöneticisinin** performansı ölçülürken notlara göre hangi gider brüt getiriden **düşülmez** (brüt getiri içinde bırakılır)?",
      c: ["Alım-satım komisyonları", "Portföy yönetim ücreti", "İşlem sıklığından doğan aracılık maliyeti", "Saklama ücreti", "Yöneticinin seçtiği strateji nedeniyle ödenen komisyonlar"],
      d: 3,
      a: "Yöneticinin kontrolündeki maliyetler düşülür: **alım-satım komisyonları** (işlem sıklığı onun tercihidir) ve **yönetim ücreti**. **Saklama, denetim, yasal giderler** gibi idari giderler yöneticinin kontrolü dışında olduğu için brüt getiri içinde kalır. Yatırımcı açısından ise tüm maliyetler düşülmüş **net getiri** önemlidir.",
      k: "1009 resmi not s. 200"
    },
    {
      s: "Getirisi **%14**, standart sapması **%25**, betası **1,25** olan bir portföyde risksiz faiz **%4**'tür. Sharpe ve Treynor ölçütleri kaçtır?",
      c: ["Sharpe 0,40; Treynor 8,00", "Sharpe 8,00; Treynor 0,40", "Sharpe 0,56; Treynor 11,20", "Sharpe 0,40; Treynor 0,32", "Sharpe 0,32; Treynor 8,00"],
      d: 0,
      a: "Sharpe = (14 − 4) / 25 = **0,40** (toplam risk). Treynor = (14 − 4) / 1,25 = **8,00** (sistematik risk). 0,56 ve 11,20 risksiz faizi düşmemekten (14/25, 14/1,25) gelir; Sharpe'ta beta, Treynor'da standart sapma kullanmak da ölçütleri karıştırmaktır.",
      k: "1009 resmi not s. 202-203"
    },
    {
      s: "Bir dönemde portföylerin getirisi risksiz faizin **altında** kaldıysa (Sharpe ölçütünün payı negatifse) notlara göre ne olur?",
      c: ["Sharpe ölçütü otomatik olarak Treynor ölçütüne eşit olur", "En düşük riskli portföy en yüksek Sharpe değerini alır", "Sharpe ölçütü yalnızca mutlak değeri alınarak yorumlanır", "Standart sapma yerine beta kullanılınca sorun ortadan kalkar", "Sıralama yapılamaz; riskli portföy daha iyi görünür"],
      d: 4,
      a: "Pay negatifken daha yüksek riskli portföyler matematiksel olarak daha yüksek (daha az negatif) Sharpe değeri alır; sonuç yanıltıcıdır, bu yüzden Sharpe **sıralama için kullanılamaz**. Treynor ölçütünde de pay pozitif olmalıdır; beta kullanmak sorunu çözmez.",
      k: "1009 resmi not s. 202, 204"
    },
    {
      s: "r_f = %5, portföy getirisi %13, portföy standart sapması %16, piyasa standart sapması %10 ve piyasa getirisi %9'dur. Portföyün **M²** ölçütü kaçtır?",
      c: ["%5,00", "%9,00", "%10,00", "%13,00", "%17,80"],
      d: 2,
      a: "M² = [(13 − 5) / 16] × 10 + 5 = 0,5 × 10 + 5 = **%10**. Piyasa %9 getirdiği için portföy riske göre düzeltilmiş olarak piyasanın **%1 üzerindedir**. r_f'yi eklemeyi unutmak %5'i, σ_p ile σ_m'nin yerini değiştirmek %17,80'i verir; %13 düzeltilmemiş getiridir.",
      k: "1009 resmi not s. 204"
    },
    {
      s: "Notlara göre **M² ölçütünün Sharpe ölçütüne** kıyasla en büyük avantajlarından biri nedir?",
      c: ["Getirilerin normal dağılmasını hiç varsaymaması", "Sonucu yüzdesel getiri cinsinden vermesi", "Yalnızca aşağı yönlü sapmaları dikkate alması", "Risksiz faiz oranını hesaba katmaması", "Portföyün betasını regresyon analiziyle tahmin etmesi"],
      d: 1,
      a: "M², Sharpe ölçütünü piyasa riskiyle (σ_m) ölçekleyip r_f ekleyerek sonucu yatırımcının kolayca anlayacağı **yüzdesel getiri** olarak verir ve farklı kaldıraçtaki portföyleri aynı risk düzeyine getirir. Yalnızca aşağı yönlü sapmaları dikkate alan ölçüt **Sortino**'dur.",
      k: "1009 resmi not s. 204-205"
    }
  ]
});
