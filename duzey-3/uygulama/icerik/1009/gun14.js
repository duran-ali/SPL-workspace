SPL.gun("1009", 14, {
  okuma: `
## Bugünün haritası
FVFM'nin türetilmesi: herkesin aynı riskli portföyü, yani **pazar portföyünü** tutması, **yatırım fonu teoremi ve pasif strateji**, **pazar risk primi**, **tekil riskin neden fiyatlanmadığı**, **beta** ve ünlü **E(rᵢ) = r_f + βᵢ[E(r_M) − r_f]** eşitliği.

1. Risksiz borçlanma ile tek riskli portföy
2. Pazar portföyü ve SPD
3. Yatırım fonu teoremi ve pasif yatırım stratejisi
4. Pazar risk primi
5. Tekil (sistematik olmayan) risk neden fiyatlanmaz?
6. Varlığın portföy riskine katkısı ve beta
7. FVFM eşitliği, portföy betası, agresif ve defansif varlıklar

---

## 1. Tek riskli portföy
- Risksiz borçlanma/borç verme **yokken** (Şekil 4.1) BC eğrisi etkin sınırı, ABC eğrisi minimum varyanslı portföyleri gösterir; beklentiler farklıysa her yatırımcının etkin sınırı farklı olabilir.
- Risksiz faizden borçlanma/borç verme **mümkünse**, risk tercihlerinden bağımsız olarak her yatırımcı için **tek bir riskli portföy** vardır: R_f'den çizilip etkin sınıra **teğet** geçen doğrunun dokunduğu **Pᵢ** portföyü. Yatırımcılar risk tercihine göre Pᵢ ile risksiz borçlanma/borç vermeyi birleştirir.

## 2. Pazar portföyü
**Homojen beklentiler** ve **aynı risksiz faiz** varsa tüm diyagramlar aynıdır; herkes **aynı riskli portföyü** tutar. Dengede herkesin tuttuğu bu portföy **pazar portföyü** olmalıdır.

> [!ezber] **Pazar portföyü:** **bütün riskli varlıkları** içeren ve her varlığın ağırlığının, o varlığın **pazar değerinin tüm riskli varlıkların toplam pazar değerine oranı** olduğu portföy. Tüm yatırımcıların portföyleri toplanınca elde edilir; değeri ekonomideki **toplam servete** eşittir.
> İki sonuç: (1) herkesin ulaşacağı **tek optimal riskli portföy pazar portföyüdür**; (2) herkes **pazar portföyü ile risksiz varlığın** bir bileşimine yatırım yapar. Bu doğru **Sermaye Piyasası Doğrusudur (SPD)**; tüm etkin portföyler onun üzerindedir.

> [!dikkat] Pazar portföyü piyasadaki **tek bir riskli varlığı bile dışarıda bırakamaz**: optimal portföyde yer almayan bir varlığın fiyatı, talep olmadığı için yatırımcılara cazip gelene kadar **düşer**. Bu fiyat düzeltme mekanizması bütün riskli varlıkların portföye girmesini zorunlu kılar.

## 3. Yatırım fonu teoremi ve pasif strateji
- Menkul kıymetleri tek tek analiz etmeden **pazar portföyüne** (bir pazar endeksine) yatırım yaparak etkin portföy elde edilebilir. Ama **herkes** bu stratejiyi izlerse kimse analiz yapmaz ve sonuç geçerliliğini yitirir (piyasa etkinliği meselesi).
- **[Çift] Yatırım Fonu Teoremi (Two Mutual Fund Theorem):** Portföy Seçimi ilkesinin farklı ifadesi. Karar iki bileşene ayrılır: (i) **profesyonel fon yöneticilerinin** pazarı temsil eden fonları oluşturması (teknik problem), (ii) **yatırımcının** kaynaklarını risk tercihine göre bu fon ile risksiz varlık arasında paylaştırması.
- Pratik önemi: **pasif** yatırımcı pazar endeksini etkin riskli portföyün **en iyi temsilcisi** sayabilir. Pasif strateji etkin olduğu için daha yüksek getiri arama çabaları boşa çıkar; işlem ve araştırma maliyetleri yüzünden **daha düşük getiri** bile elde edilebilir.

> [!bilgi] **Türkiye uygulaması:** Pazar portföyüne yaklaşmanın en yaygın yolu **BIST 100 veya BIST 30**'u takip eden **endeks fonlarıdır**. Yatırımcı risk iştahına uygun kısmı bu fona, kalanı **Hazine borçlanma araçlarına** veya **TL mevduata** yatırarak FVFM'ye yakın, etkin ve düşük maliyetli bir portföy kurabilir.

## 4. Pazar risk primi
Yatırımcının servetinin pazar portföyüne ayırdığı pay: **yᵢ = [E(r_M) − r_f] / (Aᵢ σ_M²)**. Toplam net borçlanma/borç verme sıfır olduğu için ortalama pozisyon **%100** (ȳ = 1) olur:

> [!ezber] **Pazar risk primi: E(r_M) − r_f = Ā × σ_M²** (Ā: yatırımcıların **ortalama** riskten kaçınma derecesi, σ_M²: pazar portföyünün varyansı)

## 5. Tekil risk neden fiyatlanmaz?
FVFM'ye göre piyasa, çeşitlendirmeyle yok edilebilen risk için **risk primi ödemez**; beklenen getiri yalnız **sistematik riske** göre belirlenir.

> [!bilgi] X hissesinin bir yıl sonraki beklenen nakit akışı 100 TL, tek başına toplam riski %40.
> - **Çeşitlendirme yapmayan** yatırımcı toplam risk için %26 ister: 100 / 1,26 = **79,37 TL**
> - **İyi çeşitlendirilmiş** yatırımcı yalnız sistematik risk için %20 ister: 100 / 1,20 = **83,33 TL**
> Daha yüksek fiyat biçen çeşitlendirilmiş yatırımcılar alıcı olur ve fiyatı **83,33 TL**'ye çeker. Çeşitlendirme yapmayanlar bu fiyattan alırsa tekil risk için **ek getiri elde edemez**, %20'ye razı olur. Dengede **yalnız sistematik risk fiyatlanır**.

## 6. Portföy riskine katkı ve beta
- Bir varlığın portföy riskine katkısı, **pazar portföyüyle kovaryansıyla** ölçülür. Varlık sayısı arttıkça kovaryans terimleri varyans terimlerinden çok daha fazla olur; varlığın diğerleriyle **kovaryansı** katkıyı belirler. Kovaryans **negatifse** risk azaltıcı, **pozitifse** artırıcı katkı vardır.
- Denge ilkesi: **bütün yatırımlar aynı getiri/risk oranını** sağlamalıdır. Pazar için bu oran [E(r_M) − r_f] / σ_M², yani **riskin pazar fiyatıdır**.

> [!ezber] **βᵢ = σᵢ_M / σ_M²** (varlığın pazarla kovaryansı / pazar varyansı): varlığın pazar portföyünün varyansına katkısı, **sistematik riskin ölçüsü**.

## 7. FVFM eşitliği
> [!ezber] **E(rᵢ) = r_f + βᵢ × [E(r_M) − r_f]**
> FVFM'nin en bilinen ve en yaygın kullanılan ifadesi (beklenen getiri-beta ilişkisi). Herkes aynı riskli portföyü tutarsa bütün yatırımcıların bir varlıktan istediği **risk primi aynıdır**.

- Çok az yatırımcının fiilen pazar portföyünü tutması modeli kullanışsız yapmaz: iyi çeşitlendirilmiş portföyler pazarla **yüksek korelasyonlu** olduğu için pazara göre beta yine kullanışlı bir sistematik risk ölçüsüdür.
- **Portföy betası, varlık betalarının ağırlıklı ortalamasıdır: β_P = Σ wᵢβᵢ**; FVFM portföyler için de geçerlidir.

> [!ezber] **Pazar portföyünün betası 1'dir** (β_M = σ_MM / σ_M² = 1); piyasadaki tüm riskli varlıkların ağırlıklı ortalama betası 1'dir.
> **β > 1: agresif**, **β < 1: defansif** varlık.

> [!bilgi] r_f = %6, E(r_M) = %14, β = 1,2 → E(r) = 6 + 1,2 × 8 = **%15,6**.
`,
  sorular: [
    {
      s: "FVFM'de **pazar portföyü** nasıl tanımlanır?",
      c: ["Beklenen getirisi en yüksek 30 hisseden oluşan bir portföy", "Tüm riskli varlıkları piyasa değeri ağırlığıyla içeren portföy", "Riski en düşük olan minimum varyans portföyü", "Risksiz varlık ile riskli varlıkların eşit ağırlıklı bir bileşimi", "Yatırımcının risk tercihine göre seçtiği portföy"],
      d: 1,
      a: "Pazar portföyü **bütün riskli varlıkları** içerir ve her varlığın ağırlığı o varlığın **pazar değerinin toplam pazar değerine oranıdır**. Tüm yatırımcıların portföyleri toplandığında elde edilir; değeri ekonomideki toplam servete eşittir.",
      k: "1009 resmi not s. 64"
    },
    {
      s: "**Yatırım Fonu Teoremi**'ne göre portföy seçim kararı hangi iki bileşene ayrılır?",
      c: ["Pazar fonunun kurulması ve fon ile risksiz varlık arasında dağılım", "Temel analiz ile teknik analizin birlikte yürütülmesi", "Tekil hisse seçimi ve piyasa zamanlamasının yapılması", "Vergi planlaması ile işlem maliyetlerinin kontrol edilmesi", "Yerli ve yabancı varlıklar arasında ülke ve para birimi seçimi yapılması"],
      d: 0,
      a: "Karar iki bileşene ayrılır: (i) teknik bir problem olarak **profesyonel fon yöneticilerinin pazarı temsil eden yatırım fonlarını oluşturması** ve (ii) **yatırımcının kaynaklarını risk tercihine göre bu fon ile risksiz varlık arasında tahsis etmesi**.",
      k: "1009 resmi not s. 64"
    },
    {
      s: "Yatırımcıların ortalama riskten kaçınma derecesi **Ā = 3** ve pazar portföyünün standart sapması **%20** ise notlardaki ilişkiye göre **pazar risk primi** kaçtır?",
      c: ["%6", "%60", "%12", "%1,2", "%3"],
      d: 2,
      a: "E(r_M) − r_f = Ā × σ_M² = 3 × 0,20² = 3 × 0,04 = **%12**. Varyans yerine standart sapma kullanmak %60 gibi hatalı sonuç verir.",
      k: "1009 resmi not s. 65"
    },
    {
      s: "Bir hissenin bir yıl sonraki beklenen nakit akışı **100 TL**'dir. Çeşitlendirme yapmayan yatırımcılar toplam risk için **%30**, iyi çeşitlendirilmiş yatırımcılar yalnız sistematik risk için **%25** getiri istiyor. FVFM mantığına göre denge fiyatı yaklaşık kaç TL olur?",
      c: ["76,92 TL", "100,00 TL", "78,40 TL", "80,00 TL", "75,00 TL"],
      d: 3,
      a: "İyi çeşitlendirilmiş yatırımcılar hisseye daha yüksek değer biçer: 100 / 1,25 = **80 TL**. Alıcı konumunda oldukları için denge fiyatını bu seviyeye çekerler; çeşitlendirme yapmayanların biçtiği değer 100 / 1,30 ≈ 76,92 TL'dir. Dengede **yalnız sistematik risk fiyatlanır**.",
      k: "1009 resmi not s. 65-66"
    },
    {
      s: "Bir hissenin getirisi ile pazar portföyünün getirisi arasındaki kovaryans **0,024**, pazar portföyünün standart sapması **%20**'dir. Hissenin **betası** kaçtır?",
      c: ["0,12", "0,60", "1,20", "0,024", "1,67"],
      d: 1,
      a: "β = σᵢ_M / σ_M² = 0,024 / 0,20² = 0,024 / 0,04 = **0,60**. Paydada standart sapma (0,20) kullanmak 0,12 verir; bu yanlıştır.",
      k: "1009 resmi not s. 67-68"
    },
    {
      s: "Risksiz faiz **%6**, pazarın beklenen getirisi **%14** ve hissenin betası **1,2** ise FVFM'ye göre hissenin beklenen getirisi kaçtır?",
      c: ["%14,0", "%16,8", "%9,6", "%15,6", "%13,2"],
      d: 3,
      a: "E(rᵢ) = r_f + βᵢ × [E(r_M) − r_f] = 6 + 1,2 × (14 − 6) = 6 + 9,6 = **%15,6**. %16,8, betayı pazarın getirisiyle çarpma hatasıdır (1,2 × 14).",
      k: "1009 resmi not s. 68"
    },
    {
      s: "Bir portföyün %50'si betası **1,2** olan hissede, %30'u betası **0,8** olan hissede ve %20'si **risksiz varlıktadır**. Portföyün betası kaçtır?",
      c: ["1,00", "0,84", "0,67", "2,00", "1,04"],
      d: 1,
      a: "β_P = Σ wᵢβᵢ = 0,5 × 1,2 + 0,3 × 0,8 + 0,2 × 0 = 0,60 + 0,24 = **0,84**. Risksiz varlığın betası sıfırdır.",
      k: "1009 resmi not s. 68-69"
    },
    {
      s: "FVFM'de **pazar portföyünün betası** ve betası 1'den büyük varlıkların adı için hangisi doğrudur?",
      c: ["β_M = 0; agresif", "β_M = 1; defansif", "β_M = 1; agresif", "β_M = 0; defansif", "β_M = −1; agresif"],
      d: 2,
      a: "Pazar portföyünün betası tanım gereği **1**'dir (β_M = σ_MM / σ_M²); pazardaki varlıkların ağırlıklı ortalama betası 1'dir. Betası 1'den **büyük** varlıklar pazara ortalamadan daha duyarlı olduğu için **agresif**, küçük olanlar **defansif** olarak adlandırılır.",
      k: "1009 resmi not s. 69"
    }
  ]
});
