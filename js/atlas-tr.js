'use strict';
/* atlas-tr.js — Dopamin Simülatörü Türkçe Nörobiyoloji & Klinik Atlası Katmanı (v4.0 TR)
   Özgün simülasyon: Stefano Caronia (Dopamine Simulator v3.8, MIT).
   Türkçe Atlas genişletmesi: Doç. Dr. Miraç Barış Usta (OMÜ Tıp Fakültesi, ÇRS AD · 11 Aralık 2026).
   Bu katman yalnızca dil Türkçeyken (lang === 'tr') ve gömülü olmayan tam sayfada (!GOMULU) görünür;
   özgün simülasyon fiziği, 11 dil sözlüğü ve 162/162 birim testi değişmeden korunur. */

window.DOPA_ATLAS = {
  presets: [
    {
      id: 'dehb-odev',
      icon: '📚',
      label: 'DEHB · Sıkıcı Ödev (%15)',
      note: 'DEHB modu (11 yaş, %15 düşük uyaran): Hızlı geri alım yapan DAT1 taşıyıcıları (5 adet) ve düşük başlangıç D2 reseptör sayısı nedeniyle alıcı nöronların çoğunlukla eşik altında kaldığını izleyin.',
      apply: function () {
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('adhd');
        setAge(11);
        setStimUI(15);
        syncAgeUI(11);
      }
    },
    {
      id: 'dehb-mph',
      icon: '💊',
      label: 'DEHB + Metilfenidat (DAT1)',
      note: 'DEHB modu (11 yaş, %15 uyaran) + Metilfenidat (orta model ayarı): DAT1 taşıyıcılarının bloke olmasıyla aralıktaki serbest dopamin kalış süresi uzar ve alıcı nöron eşiği aşar (Volkow 1998; Nourredine 2026).',
      apply: function () {
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('adhd');
        setAge(11);
        setStimUI(15);
        syncAgeUI(11);
        setMphDose(1);
        syncDoseUI(1);
        startMph();
      }
    },
    {
      id: 'uyku-kafein',
      icon: '☕',
      label: 'Uyku Borcu + Kafein Maskesi',
      note: '16 yaş, yüksek uyku borcu + Kafein: Kafein (A2A antagonisti) uyku borcunu ortadan kaldırmaz, yalnızca algılanan eşiğin yarısını geçici olarak maskeler; süre bitiminde birikmiş yorgunluk geri döner.',
      apply: function () {
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('normal');
        setAge(16);
        setStimUI(25);
        syncAgeUI(16);
        sleepDebt = 0.65;
        startCaffeine();
      }
    },
    {
      id: 'kolay-odul',
      icon: '📱',
      label: 'Kolay Ödüller & D2 Toleransı',
      note: '15 yaş DEHB + Kolay Ödüller açık: Hızlı, düşük çabalı ödül patlamaları sırasında modelin D2 duyarlılık barının yavaşça düştüğünü ve kapatılınca toparlandığını izleyin (benzetme; Tang 2026; Carter 2026).',
      apply: function () {
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('adhd');
        setAge(15);
        setStimUI(30);
        syncAgeUI(15);
        if (!scrollActive) toggleScroll();
      }
    },
    {
      id: 'ari-klinik',
      icon: '⚖️',
      label: 'Aripiprazol Kısmi Agonizm (Klinik)',
      note: 'Klinik görünüm (Çocuk modu kapalı, %60 uyaran) + Aripiprazol: D2 reseptörlerinin %85’i işgal edilse de hücreye zayıf kısmi uyarı kıvılcımları (turuncu) gider; klasik tam blokajla farkını Yan Yana Karşılaştırmada da görebilirsiniz (Burris 2002; Yokoi 2002).',
      apply: function () {
        if (kidMode) setKidMode(false);
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('normal');
        setAge(18);
        setStimUI(60);
        syncAgeUI(18);
        startMed('ari');
      }
    },
    {
      id: 'oto-fren',
      icon: '🔄',
      label: 'Otoreseptör Freni (Klinik)',
      note: 'Klinik görünüm (%75 uyaran) + D2 Otoreseptör Freni açık: Sinaptik aralıkta serbest dopamin arttıkça presinaptik D2 otoreseptörleri salınımı negatif geri beslemeyle frenler (Ford 2014).',
      apply: function () {
        if (kidMode) setKidMode(false);
        if (typeof tamSifirla === 'function') tamSifirla();
        setMode('normal');
        setAge(25);
        setStimUI(75);
        syncAgeUI(25);
        setMech('auto', true);
      }
    }
  ],

  yolaklar: [
    {
      id: 'mezolimbik',
      ad: '1. Mezolimbik Yolak',
      rota: 'Ventral Tegmental Alan (VTA) → Nükleus Akkumbens & Amigdala',
      renk: '#00ff88',
      rol: 'Ödül belirginliği (incentive salience), yenilik arayışı, motivasyonel itki ve beklenen–gerçekleşen ödül farkı (ödül tahmin hatası).',
      fazla: 'Aşırı fazik dopamin sinyali: psikotik süreçte uygunsuz anlam yükleme (aberrant salience), varsanılar ve sanrılar; madde ve davranışsal bağımlılık döngüleri.',
      eksik: 'Ödül beklentisinin sönükleşmesi, anhedoni, gecikmiş ödüle karşı düşük motivasyon ve küçük-hemen gelen ödüle yönelme (DEHB ödül işleme profili; Buitelaar & Newcorn 2026).',
      farmako: 'D2 antagonistleri (haloperidol, risperidon vb.) bu yolakta %65+ işgal ile pozitif psikotik belirtileri yatıştırır (Kapur 2000). Aripiprazol kısmi agonizmle aşırı salınımı dengeler (Burris 2002).',
      simulasyonNotu: 'Ekrandaki striatal sinaps çizimi, DAT1 yoğunluğu ve D2 reseptör dinamiği açısından mezolimbik/nigrostriatal mimariye en yakındır.'
    },
    {
      id: 'mezokortikal',
      ad: '2. Mezokortikal Yolak',
      rota: 'Ventral Tegmental Alan (VTA) → Prefrontal Korteks (PFK)',
      renk: '#00e5ff',
      rol: 'Yürütücü işlevler: çalışma belleği, sürdürülen dikkat, planlama, görev başlatma ve dürtü freni.',
      fazla: 'Çok yüksek katekolamin salınımı (ağır stres veya yüksek doz stimülan): prefrontal nöron sinyal-gürültü oranını bozarak ‘ters-U’ eğrisinin sağ tarafında esneklik kaybına yol açabilir (Devilbiss & Berridge 2008).',
      eksik: 'Dikkat sürdürmede zorlanma, erteleme/başlatma duvarı (DEHB); psikotik bozukluklarda negatif belirtiler ve bilişsel yavaşlama.',
      farmako: 'Prefrontal kortekste DAT azdır; dopamini büyük ölçüde noradrenalin taşıyıcısı (NET) ve COMT temizler. Bu yüzden Atomoksetin (NET blokajı; Bymaster 2002) ve Guanfasin (postsinaptik α2A agonisti; Biederman 2008) asıl etkisini burada gösterir!',
      simulasyonNotu: 'Önemli sınır: Simülatörün tuvali striatum tipi bir sinapstır; atomoksetin ve guanfasinin PFK’deki seçici mekanizması ekranda yalnızca öğretici bir benzetme olarak temsil edilir.'
    },
    {
      id: 'nigrostriatal',
      ad: '3. Nigrostriatal Yolak',
      rota: 'Substantia Nigra (pars compacta) → Dorsal Striatum (Kaudat & Putamen)',
      renk: '#ffcc00',
      rol: 'İstemli hareketin başlatılması, motor alışkanlıkların otomatikleştirilmesi ve kas tonusu ince ayarı.',
      fazla: 'İstemsiz hiperkinetik hareketler, koreiform hareketler ve uzun süreli D2 blokajı sonrası reseptör aşırı duyarlılığına (upregülasyon) bağlı tardif diskinezi (Silvestri 2000).',
      eksik: 'Bradikinezi, rijidite ve istirahat tremoru (Parkinsonizm); antipsikotik ilaçlarda D2 işgali %78’in üzerine çıktığında akut distoni, akatizi ve ilaca bağlı parkinsonizm (EPS) riski hızla artar (Kapur 2000).',
      farmako: 'Aripiprazol, %90 üzerinde yüksek D2 işgaline karşın içsel kısmi agonizm özelliği sayesinde klasik tam antagonistlere göre belirgin daha düşük EPS profili gösterir (Yokoi 2002); yine de akatizi klinik takipte izlenir.',
      simulasyonNotu: 'Simülatörde ‘Mekanizmalar → Uzun süreli antipsikotik’ anahtarını açıp Antipsikotik uygulayarak D2 reseptör sayısındaki +%34 artış benzetmesini canlı gözleyebilirsiniz.'
    },
    {
      id: 'tuberoinfundibuler',
      ad: '4. Tuberoinfundibuler Yolak',
      rota: 'Hipotalamus (Arkuat Çekirdek) → Ön Hipofiz (Laktotrof Hücreler)',
      renk: '#c4a7ff',
      rol: 'Hipofizden prolaktin hormonunun salınımını tonik D2 uyarısıyla sürekli baskılamak (fren görevi).',
      fazla: 'D2 agonistleri (ör. bromokriptin, kabergolin) prolaktini hızla düşürür.',
      eksik: 'Güçlü D2 blokajı (%72+ işgal; Kapur 2000) bu fizyolojik freni kaldırır → hiperprolaktinemi (galaktore, adet düzensizliği, ergenlerde jinekomasti ve uzun vadede kemik yoğunluğu riski).',
      farmako: 'ÇRS pratiğinde risperidon veya haloperidol gibi güçlü D2 antagonistlerinde prolaktin klinik takibi önemlidir; aripiprazol kısmi agonizmle prolaktini genellikle yükseltmez (hatta düşürebilir).',
      simulasyonNotu: 'Bu endokrin yolak tuvalde ayrı çizilmemiştir; ancak Antipsikotik vs Aripiprazol karşılaştırmasında neden aynı D2 işgal oranının farklı hormonal sonuç doğurduğunu anlamak için temeldir.'
    }
  ],

  yasBandlari: [
    {
      id: 'y-5-10',
      aralik: '5–10 yaş',
      ad: 'Erken & Orta Çocukluk',
      simYas: 9,
      d2Not: 'D2 reseptör yoğunluğu yaşam boyu en yüksek aralıktadır (modelde 14–15 D2).',
      ozet: 'Prefrontal korteks hâlâ olgunlaşma aşamasındadır; bu yaşta davranışsal ebeveyn eğitimi ve dışsal görsel rutinler en güçlü iskeledir. Okul çağında (6+ yaş) DEHB’de multimodal yaklaşım başlar.',
      klinik: 'Çocuklarda kafein önerilmez; uyku eksikliği (10–12 saat ihtiyacı) dikkat ve dürtü kontrolünü yetişkinden çok daha sert bozar (Xian 2025).'
    },
    {
      id: 'y-11-14',
      aralik: '11–14 yaş',
      ad: 'Erken Ergenlik',
      simYas: 12,
      d2Not: 'Limbik ödül devresi çok duyarlı, prefrontal fren olgunlaşma sürecinde (modelde ~14 D2).',
      ozet: 'Yenilik, sosyal onay ve hızlı dijital ödüllere (kısa video, rekabetçi oyun) yanıt hızla yükselir; buna karşılık sıkıcı okul görevlerine başlama direnci belirginleşebilir.',
      klinik: 'Kısa video ve sorunlu oyun alışkanlığı uyku süresini kısalttığında (Kristensen 2021; Carter 2026) gündüz yürütücü işlev performansı iki yönlü düşer.'
    },
    {
      id: 'y-15-19',
      aralik: '15–19 yaş',
      ad: 'Geç Ergenlik & Sınav Yılları',
      simYas: 17,
      d2Not: 'Sirkadiyen faz gecikmesi fizyolojik zirvededir (modelde ~13 D2).',
      ozet: 'Biyolojik uyku saati geçe kayar; buna geç saat ekranı ve aşırı kafein (kahve/enerji içeceği) eklendiğinde adenozin borcu maskelenip ertesi gün odak çöküşüne yol açar.',
      klinik: 'Ergenlerde tedavi kararlarına gencin doğrudan katılımı şarttır; madde/nikotin/uyarıcı riski açısından açık, yargısız psikoeğitim koruyucudur (Faraone 2024).'
    },
    {
      id: 'y-20-49',
      aralik: '20–49 yaş',
      ad: 'Erişkinlik (Referans)',
      simYas: 30,
      d2Not: 'Modelin referans noktası: 30 yaşta nörotipik 12 D2, DEHB 5 D2.',
      ozet: 'Prefrontal ağlar 25 yaş civarında olgunlaşmasını tamamlar; erişkin DEHB’de dışsal hiperaktivite içsel huzursuzluğa, zaman körlüğüne ve ertelemeye dönüşür (Buitelaar & Newcorn 2026).',
      klinik: 'Erişkinlikte DEHB ilaçlarının doz-etki dengesi ve kardiyovasküler/uyku güvenliği düzenli hekim takibi gerektirir (Nourredine 2026).'
    },
    {
      id: 'y-50',
      aralik: '50+ yaş',
      ad: 'İleri Yaş',
      simYas: 65,
      d2Not: 'Modelde 30 yaş sonrası her on yılda D2 ve salınım yaklaşık %6 azalır.',
      ozet: 'Striatal D2 reseptör yoğunluğundaki fizyolojik yaşa bağlı azalma, ileri yaşta antipsikotik ve dopaminerjik ilaçlara karşı motor/EPS hassasiyetinin artmasına katkıda bulunur.',
      klinik: 'İleri yaşta D2 blokaj eşiği daraldığından daha düşük başlangıç dozları ve yakın motor yan etki izlemi gerekir.'
    }
  ],

  vakalar: [
    {
      id: 'vaka-odev',
      baslik: '1. “Ödevde 5 dk duramıyor ama oyunda 2 saat kalkmıyor!”',
      etiket: '9 yaş · DEHB · Ödül ve Uyaran Eşiği',
      presetId: 'dehb-odev',
      sunum: '9 yaşındaki ilkokul öğrencisinin ailesi polikliniğe “Hocam dikkati bozuk değil, tablette veya legoda saatlerce oturuyor; iş matematik defterine gelince 3 dakikada kalkıyor, demek ki inat ediyor” diyerek başvuruyor.',
      sinaps: 'DEHB’de sorun dikkatin hiç olmaması değil, düşük uyaranlı görevlerde alıcı nöronu eşik üstünde tutmanın zorluğudur. Düşük uyaranda (%15) hızlı DAT1 geri alımı aralıktaki dopamini çabuk çeker; buna karşın yüksek uyaranlı bir video oyununda (%80) yoğun fazik salınım eşiği kolayca aşar.',
      sinir: 'Simülasyondaki “5 D2 / 5 DAT1” oranları abartılmış öğretici bir modeldir; gerçekte DEHB tek bir reseptör sayımıyla açıklanamaz ve noradrenalin, ağ olgunlaşması ve çevre birlikte rol oynar (Buitelaar & Newcorn 2026; Faraone 2024).',
      klinik: 'Aileye “yapamıyor/başlayamıyor” ayrımı anlatılır; görev 10 dakikalık parçalara bölünür, ekran/oyun için sakin saatte geçiş anlaşması kurulur ve klinik işlev kaybı düzeyine göre multimodal destek planlanır.',
      doiIds: ['buitelaar2026', 'faraone2024', 'volkow1998']
    },
    {
      id: 'vaka-kafein',
      baslik: '2. Gece 02:00 uyku + 3 fincan kahve + 16:00 odak çöküşü',
      etiket: '16 yaş · Lise · Uyku Borcu & Kafein',
      presetId: 'uyku-kafein',
      sunum: '16 yaşındaki lise öğrencisi gece geç saatlere kadar telefonla vakit geçirip sabah 3 fincan kahveyle derse giriyor; öğleden sonra yoğun baş ağrısı, sinirlilik ve “okuduğumu anlamıyorum” yakınmasıyla başvuruyor.',
      sinaps: 'Uyanık kalınan her saat beyinde adenozin (uyku borcu) birikir ve alıcı nöronların ateşleme eşiğini yükseltir. Kafein adenozin A2A reseptörlerini geçici bloke ederek yorgunluğu ‘maskeler’ ama silmez; kafein etkisi bittiğinde birikmiş uyku borcu tüm ağırlığıyla geri döner.',
      sinir: 'Gerçek yaşamda kafeinin yarılanma ömrü 4–6 saattir; öğleden sonra içilen kahve o geceki derin uykuyu da bozarak kısır döngü yaratır (Xian 2025; Kristensen 2021).',
      klinik: 'Önce uyku saatini sabitlemek, öğleden sonra kafeini kesmek ve cihazları yatak odası dışında şarj etmek ilaçtan önce gelen en güçlü bilişsel destektir.',
      doiIds: ['xian2025', 'kristensen2021', 'carter2026']
    },
    {
      id: 'vaka-mph-doz',
      baslik: '3. Metilfenidat: Düşük–orta–yüksek ayar ve akşam geri tepmesi',
      etiket: '12 yaş · DEHB · DAT1 İşgal Eğrisi',
      presetId: 'dehb-mph',
      sunum: '12 yaşındaki DEHB tanılı çocukta düşük-orta doz metilfenidat ile okul dikkati belirgin düzelirken, daha yüksek dozda çocuk “kendimi gergin ve donuk hissediyorum, akşam iştahım yok ve uyuyamıyorum” diyor.',
      sinaps: 'PET verileri (Volkow 1998) oral metilfenidatın 10 mg’da ~%40, 40 mg’da ~%72 DAT1 bloke ettiğini; prefrontal nörofizyoloji verileri (Berridge 2006; Devilbiss & Berridge 2008) düşük-orta dozun PFK sinyal-gürültü oranını iyileştirirken yüksek dozun ters-U biçiminde esnekliği baskılayabildiğini gösterir.',
      sinir: 'Simülatördeki “düşük / orta / yüksek” ayarı gerçek mg karşılığı değildir; ancak 2026 Lancet Psychiatry doz-etki ağ meta-analizi de (Nourredine 2026) etkinliğin plato yaptığını ve bireysel optimum dozun esas olduğunu doğrular.',
      klinik: 'Klinik doz ayarı her zaman hekimle, semptom yararı + uyku/iştah/duygu yan etkileri birlikte tartılarak yapılır; uzun etkili formülasyonlar gün içi dalgalanmayı azaltabilir (Pelham 2001).',
      doiIds: ['nourredine2026', 'volkow1998', 'pelham2001', 'berridge2006', 'devilbiss2008']
    },
    {
      id: 'vaka-atx-gua',
      baslik: '4. DEHB + Kaygı / Tik: Atomoksetin ve Guanfasin neden farklı?',
      etiket: '14 yaş · DEHB + Eş Tanı · PFK Mekanizması',
      presetId: 'dehb-odev',
      sunum: '14 yaşındaki ergende DEHB’ye belirgin kaygı ve motor tikler eşlik ediyor. Hekim stimülan dışı seçenek olarak atomoksetin veya uzatılmış salımlı guanfasini aileyle değerlendiriyor.',
      sinaps: 'Atomoksetin noradrenalin taşıyıcısını (NET) seçici bloke ederek striatumda değil, özellikle prefrontal kortekste hem noradrenalini hem dopamini artırır (Bymaster 2002); tam klinik yanıt 4–12+ haftaya yayılır (Clemow & Bushe 2015). Guanfasin ise postsinaptik α2A reseptörleriyle PFK ağ bağlantılarını güçlendirir (Biederman 2008).',
      sinir: 'Önemli dürüstlük notu: Ekrandaki sinaps striatal dopamin sinapsıdır; bu iki ilacın gerçek prefrontal etki yeri burada yalnızca kaba bir görsel benzetmeyle sunulur. Yan Yana Karşılaştırma sayfasındaki “Atomoksetin ve guanfasin” hazır deneyini inceleyebilirsiniz.',
      klinik: 'Stimülan dışı ilaçlarda sabırlı başlangıç süresi, sedasyon/tansiyon (guanfasin) ve iştah/duygudurum izlemi (atomoksetin) aileye baştan açıklanır.',
      doiIds: ['bymaster2002', 'clemow2015', 'biederman2008', 'nourredine2026']
    },
    {
      id: 'vaka-aps-ari',
      baslik: '5. İlk Atak Psikoz: D2 İşgal Penceresi (%65–78) ve Aripiprazol',
      etiket: '17 yaş · Psikofarmakoloji · D2 Kısmi Agonizm',
      presetId: 'ari-klinik',
      sunum: '17 yaşındaki ilk atak psikoz hastasında klasik D2 antagonisti (haloperidol) yüksek dozda uygulandığında belirtiler geriliyor ancak belirgin rijidite (EPS) ve prolaktin yüksekliği gelişiyor. Aripiprazol farkı asistan seminerinde tartışılıyor.',
      sinaps: 'Kapur ve ark. (2000) PET çalışması klinik yanıtın >%65, prolaktin artışının >%72, EPS’nin ise >%78 D2 işgaliyle yükseldiğini göstermiştir. Aripiprazol ise yüksek D2 işgaline (%85–90+) karşın içsel kısmi agonizm özelliği (Burris 2002; Yokoi 2002) sayesinde dopamin fazlayken fren, azken zayıf taban sinyali üretir.',
      sinir: 'Simülatörde aripiprazolün 5-HT1A/5-HT2A etkileri ve akatizi yan etkisi modellenmemiştir; “kısmi kıvılcım” yalnızca D2 düzeyindeki temel ilkeyi görünür kılar.',
      klinik: 'Amaç D2 reseptörlerini %100 susturmak değil, terapötik pencerede kalıp motor ve endokrin yükü en aza indirmektir.',
      doiIds: ['kapur2000', 'burris2002', 'yokoi2002']
    },
    {
      id: 'vaka-up-iron',
      baslik: '6. Otoreseptör Freni, Uzun Süreli D2 Artışı & Ferritin Tartışması',
      etiket: 'Asistan Semineri · 3 İsteğe Bağlı Mekanizma',
      presetId: 'oto-fren',
      sunum: 'Kıdemli asistan seminerinde üç soru ele alınıyor: (1) Presinaptik D2 otoreseptörü dopamini nasıl dengeler? (2) Uzun süreli antipsikotik kesilince neden tardif diskinezi riski doğar? (3) Her DEHB’li çocukta ferritin bakmalı mıyız?',
      sinaps: 'D2 otoreseptörleri salınım ve sentez üzerinde negatif geri besleme freni kurar (Ford 2014). Uzun süreli D2 blokajında postsinaptik D2 bağlanma potansiyeli +%34’e dek artabilir (Silvestri 2000; süpersensitivite). Demir tirozin hidroksilaz kofaktörüdür; DEHB’de ferritin meta-analizde hafif düşük bulunsa da (Wang 2017), 2026 derlemesi rutin tarama kanıtını hâlâ tutarsız bulur (Araújo 2026).',
      sinir: 'Üç mekanizmanın hız ve yüzde değerleri (ör. 40 sn artış, %30 sentez yavaşlaması) eğitim amaçlı temsili seçimlerdir ve başlangıçta kapalı gelir.',
      klinik: 'Uzun süreli antipsikotikte düzenli AIMS/EPS değerlendirmesi ve gereksiz ani kesmeden kaçınma esastır; demir eksikliği şüphesi klinik anemi/beslenme öyküsüne göre hekimce değerlendirilir.',
      doiIds: ['ford2014', 'silvestri2000', 'wang2017', 'araujo2026']
    }
  ],

  /* ─── 26 PubMed-Doğrulanmış DOI (22 mevcut UYARLAMA.md + 4 güncel 2024–2026) ─── */
  kaynaklar: [
    {
      id: 'carter2026', yil: 2026, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Meta-Analiz · GRADE',
      yazar: 'Carter B, Khambhayta A, Passaretta F, ve ark.',
      baslik: 'Problematic Smartphone and Social Media Use Associated Mental Health Outcomes in Children and Young People With ADHD or ASD: A Systematic Review, Meta-Analysis and GRADE',
      dergi: 'Acta Paediatr. 2026', pmid: '43147842', doi: '10.1111/apa.70826',
      ozet: 'DEHB veya OSB’li çocuk ve gençlerde sorunlu akıllı telefon/sosyal medya kullanımı uyku, kaygı ve duygusal güçlüklerle anlamlı biçimde ilişkilidir; ani yasak yerine önceden planlanan sağlıklı dijital sınırlar önerilir.'
    },
    {
      id: 'buitelaar2026', yil: 2026, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'NEJM Klinik Derleme',
      yazar: 'Buitelaar JK, Newcorn JH.',
      baslik: 'Adult Attention Deficit-Hyperactivity Disorder',
      dergi: 'N Engl J Med. 2026;395(15):1519–1528', pmid: '42874105', doi: '10.1056/NEJMcp2516040',
      ozet: 'DEHB nörokimyasını yalnızca tek bir dopamin eksikliği değil, dopamin–noradrenalin (ve olası serotonerjik) ağ dinamikleri ve ödül işleme (küçük-hemen gelen ödülü büyük-geciken ödüle yeğleme) çerçevesinde özetler.'
    },
    {
      id: 'nourredine2026', yil: 2026, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Ağ Meta-Analizi',
      yazar: 'Nourredine M, Jurek L, Hamza T, Cipriani A, ve ark.',
      baslik: 'Pharmacological interventions for ADHD: a systematic review and dose-effect network meta-analysis',
      dergi: 'Lancet Psychiatry. 2026;13(6):485–495', pmid: '42134365', doi: '10.1016/S2215-0366(26)00091-X',
      ozet: 'DEHB ilaçlarında etkinlik belirli doz aralıklarında platoya ulaşır; daha yüksek dozun doğrusal ek yarar getirmediğini, bireysel etkinlik–yan etki dengesinin esas olduğunu gösterir.'
    },
    {
      id: 'tang2026', yil: 2026, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Meta-Analiz',
      yazar: 'Tang D, Zhang X, Gou P, ve ark.',
      baslik: 'Association Between Short-Form Video Use and Mental Health: Systematic Review and Meta-Analysis',
      dergi: 'J Med Internet Res. 2026;28:e82503', pmid: '41849573', doi: '10.2196/82503',
      ozet: '58 çalışmalık meta-analiz kısa video kullanımının sorunlu düzeyde depresyon, kaygı ve stresle ilişkili olduğunu, olağan kullanımda anlamlı fark olmadığını gösterir (kesitsel; reseptör ölçmez).'
    },
    {
      id: 'araujo2026', yil: 2026, tema: 'mekanizma', temaAd: 'Otoreseptör & Demir', tur: 'Derleme',
      yazar: 'Araújo T, Rodrigues M, Campos D.',
      baslik: 'Impact of Serum Ferritin on the Pathophysiology of Attention-Deficit/Hyperactivity Disorder: What Is the Evidence?',
      dergi: 'Cureus. 2026;18(2):e103196', pmid: '41664666', doi: '10.7759/cureus.103196',
      ozet: 'DEHB’de serum ferritin düzeyi ile belirti şiddeti arasındaki kanıtın tutarsız olduğunu ve her çocukta rutin ferritin taraması önermek için yeterli olmadığını vurgular.'
    },
    {
      id: 'xian2025', yil: 2025, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Meta-Analiz',
      yazar: 'Xian P, Sheng X, Liu S, ve ark.',
      baslik: 'Sleep dysregulation in ADHD children: a systematic review and meta-analysis',
      dergi: 'Psychol Med. 2025;55:e321', pmid: '41147210', doi: '10.1017/S0033291725102158',
      ozet: 'DEHB’li çocuklarda uykuya dalma gecikmesi ve uyku borcu belirgin biçimde sıktır; uyku düzeni korunmadan gündüz dikkat ve duygusal dayanıklılık tam iyileşmez.'
    },
    {
      id: 'conte2025', yil: 2025, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Sistematik Derleme',
      yazar: 'Conte G, Iorio GD, Esposito D, ve ark.',
      baslik: 'Scrolling through adolescence: a systematic review of the impact of TikTok on adolescent mental health',
      dergi: 'Eur Child Adolesc Psychiatry. 2025;34(5):1511–1527', pmid: '39412670', doi: '10.1007/s00787-024-02581-w',
      ozet: 'Ergenlerde kısa video platformlarının aşırı kullanımda ruh sağlığı risklerini, aynı zamanda kendini ifade ve akran bağı gibi bağlamsal boyutları dengeli biçimde inceler.'
    },
    {
      id: 'faraone2024', yil: 2024, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Uluslararası Primer',
      yazar: 'Faraone SV, Bellgrove MA, Brikell I, Cortese S, ve ark.',
      baslik: 'Attention-deficit/hyperactivity disorder',
      dergi: 'Nat Rev Dis Primers. 2024;10(1):11', pmid: '38388701', doi: '10.1038/s41572-024-00495-0',
      ozet: 'DEHB’nin çok genli, çoklu beyin ağına yayılan nörobiyolojisini ve farmakoterapi + davranışsal/okul desteğini birleştiren güncel uluslararası referans özeti.'
    },
    {
      id: 'kristensen2021', yil: 2021, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Meta-Analiz',
      yazar: 'Kristensen JH, Pallesen S, King DL, ve ark.',
      baslik: 'Problematic Gaming and Sleep: A Systematic Review and Meta-Analysis',
      dergi: 'Front Psychiatry. 2021;12:675237', pmid: '34163386', doi: '10.3389/fpsyt.2021.675237',
      ozet: 'Sorunlu video oyunu oynamanın özellikle ergenlerde daha kısa uyku süresi ve daha düşük uyku kalitesiyle tutarlı biçimde ilişkili olduğunu gösterir.'
    },
    {
      id: 'ostinelli2021', yil: 2021, tema: 'ekran', temaAd: 'Ekran, Oyun & Uyku', tur: 'Meta-Analiz',
      yazar: 'Ostinelli EG, Zangani C, Giordano B, ve ark.',
      baslik: 'Depressive symptoms and depression in individuals with internet gaming disorder: A systematic review and meta-analysis',
      dergi: 'J Affect Disord. 2021;284:136–142', pmid: '33592432', doi: '10.1016/j.jad.2021.02.014',
      ozet: 'İnternet oyun oynama bozukluğu olan bireylerin yaklaşık üçte birinde depresyon eşlik eder; sorunlu ekran kullanımında duygudurum taraması şarttır.'
    },
    {
      id: 'wang2017', yil: 2017, tema: 'mekanizma', temaAd: 'Otoreseptör & Demir', tur: 'Meta-Analiz',
      yazar: 'Wang Y, Huang L, Zhang L, ve ark.',
      baslik: 'Iron Status in Attention-Deficit/Hyperactivity Disorder: A Systematic Review and Meta-Analysis',
      dergi: 'PLoS One. 2017;12(1):e0169145', pmid: '28046016', doi: '10.1371/journal.pone.0169145',
      ozet: '10 çalışmalık meta-analizde DEHB’li çocuklarda serum ferritini ortalama daha düşük (SMD −0,40), serum demiri ise farksız bulunmuştur.'
    },
    {
      id: 'clemow2015', yil: 2015, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Klinik Derleme',
      yazar: 'Clemow DB, Bushe CJ.',
      baslik: 'Atomoxetine in patients with ADHD: A clinical and pharmacological review of the onset, trajectory, duration of response and implications for patients',
      dergi: 'J Psychopharmacol. 2015;29(12):1221–1230', pmid: '26349559', doi: '10.1177/0269881115602489',
      ozet: 'Atomoksetin etkisinin 1–2 haftada başlayabildiğini ancak tam klinik yanıtın 24 hafta ve ötesine kadar kademeli arttığını özetler (not: yazarlar üretici firma çalışanıdır).'
    },
    {
      id: 'ford2014', yil: 2014, tema: 'mekanizma', temaAd: 'Otoreseptör & Demir', tur: 'Nörobilim Derlemesi',
      yazar: 'Ford CP.',
      baslik: 'The role of D2-autoreceptors in regulating dopamine neuron activity and transmission',
      dergi: 'Neuroscience. 2014;282:13–22', pmid: '24463000', doi: '10.1016/j.neuroscience.2014.01.025',
      ozet: 'Presinaptik Gi/o bağlı D2 otoreseptörlerinin dopamin nöron ateşlemesini, sentezini, salınımını ve geri alımını negatif geri beslemeyle nasıl denetlediğini açıklar.'
    },
    {
      id: 'glasner2014', yil: 2014, tema: 'madde', temaAd: 'Maddeler & Yoksunluk', tur: 'Klinik Derleme',
      yazar: 'Glasner-Edwards S, Mooney LJ.',
      baslik: 'Methamphetamine psychosis: epidemiology and management',
      dergi: 'CNS Drugs. 2014;28(12):1115–1126', pmid: '25373627', doi: '10.1007/s40263-014-0209-8',
      ozet: 'Yüksek doz veya kronik metamfetamin kullanımının yol açtığı psikotik tabloların epidemiyolojisi ve klinik yönetim ilkelerini inceler.'
    },
    {
      id: 'cruickshank2009', yil: 2009, tema: 'madde', temaAd: 'Maddeler & Yoksunluk', tur: 'Farmakoloji Derlemesi',
      yazar: 'Cruickshank CC, Dyer KR.',
      baslik: 'A review of the clinical pharmacology of methamphetamine',
      dergi: 'Addiction. 2009;104(7):1085–1099', pmid: '19426289', doi: '10.1111/j.1360-0443.2009.02564.x',
      ozet: 'Metamfetaminin yaklaşık 10 saatlik uzun eliminasyon yarılanma ömrünü, yoğun monoamin salınımını ve nörotoksisite/uyku yükünü özetler.'
    },
    {
      id: 'devilbiss2008', yil: 2008, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Nörofizyoloji',
      yazar: 'Devilbiss DM, Berridge CW.',
      baslik: 'Cognition-enhancing doses of methylphenidate preferentially increase prefrontal cortex neuronal responsiveness',
      dergi: 'Biol Psychiatry. 2008;64(7):626–635', pmid: '18585681', doi: '10.1016/j.biopsych.2008.04.037',
      ozet: 'Preklinik PFK kayıtlarında düşük doz metilfenidatın nöronal sinyal yanıtını artırdığını, yüksek dozun ise uyarılmış ateşlemeyi baskılayarak ters-U eğrisi oluşturduğunu gösterir.'
    },
    {
      id: 'biederman2008', yil: 2008, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'RKÇ',
      yazar: 'Biederman J, Melmed RD, Patel A, ve ark.',
      baslik: 'A randomized, double-blind, placebo-controlled study of guanfacine extended release in children and adolescents with attention-deficit/hyperactivity disorder',
      dergi: 'Pediatrics. 2008;121(1):e73–84', pmid: '18166547', doi: '10.1542/peds.2006-3695',
      ozet: '6–17 yaş 345 çocuk ve ergende uzatılmış salımlı guanfasinin (α2A agonisti) plaseboya üstünlüğünü ve sedasyon/yorgunluk yan etki profilini ortaya koyar.'
    },
    {
      id: 'berridge2006', yil: 2006, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Preklinik Nörokimya',
      yazar: 'Berridge CW, Devilbiss DM, Andrzejewski ME, ve ark.',
      baslik: 'Methylphenidate preferentially increases catecholamine neurotransmission within the prefrontal cortex at low doses that enhance cognitive function',
      dergi: 'Biol Psychiatry. 2006;60(10):1111–1120', pmid: '16806100', doi: '10.1016/j.biopsych.2006.04.022',
      ozet: 'Bilişsel performansı artıran düşük doz metilfenidatın, striatumdan çok prefrontal kortekste noradrenalin ve dopamini seçici biçimde yükselttiğini gösterir.'
    },
    {
      id: 'mcgregor2005', yil: 2005, tema: 'madde', temaAd: 'Maddeler & Yoksunluk', tur: 'Klinik Kohort',
      yazar: 'McGregor C, Srisurapanont M, Jittiwutikarn J, ve ark.',
      baslik: 'The nature, time course and severity of methamphetamine withdrawal',
      dergi: 'Addiction. 2005;100(9):1320–1329', pmid: '16128721', doi: '10.1111/j.1360-0443.2005.01160.x',
      ozet: 'Metamfetamin yoksunluğunda çökkün duygudurum, kaygı ve uyku bozukluğunun özellikle ilk 7–10 günlük akut evrede şiddetlendiğini belgeler.'
    },
    {
      id: 'bymaster2002', yil: 2002, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Preklinik Nörokimya',
      yazar: 'Bymaster FP, Katner JS, Nelson DL, ve ark.',
      baslik: 'Atomoxetine increases extracellular levels of norepinephrine and dopamine in prefrontal cortex of rat: a potential mechanism for efficacy in attention deficit/hyperactivity disorder',
      dergi: 'Neuropsychopharmacology. 2002;27(5):699–711', pmid: '12431845', doi: '10.1016/S0893-133X(02)00346-9',
      ozet: 'Atomoksetinin NET blokajıyla prefrontal kortekste hem noradrenalini hem dopamini ~3 kat artırırken striatum/nükleus akkumbenste dopamini değiştirmediğini (düşük kötüye kullanım potansiyeli) gösterir.'
    },
    {
      id: 'yokoi2002', yil: 2002, tema: 'antipsikotik', temaAd: 'Antipsikotik & D2', tur: 'PET Görüntüleme',
      yazar: 'Yokoi F, Gründer G, Biziere K, ve ark.',
      baslik: 'Dopamine D2 and D3 receptor occupancy in normal humans treated with the antipsychotic drug aripiprazole (OPC 14597): a study using positron emission tomography and [11C]raclopride',
      dergi: 'Neuropsychopharmacology. 2002;27(2):248–259', pmid: '12093598', doi: '10.1016/S0893-133X(02)00304-4',
      ozet: 'Aripiprazolün insanlarda %40–95 gibi çok yüksek D2/D3 işgaline ulaşmasına karşın kısmi agonizm nedeniyle %90 üzerinde bile belirgin EPS oluşturmadığını gösteren klasik PET çalışması.'
    },
    {
      id: 'burris2002', yil: 2002, tema: 'antipsikotik', temaAd: 'Antipsikotik & D2', tur: 'Reseptör Farmakolojisi',
      yazar: 'Burris KD, Molski TF, Xu C, ve ark.',
      baslik: 'Aripiprazole, a novel antipsychotic, is a high-affinity partial agonist at human dopamine D2 receptors',
      dergi: 'J Pharmacol Exp Ther. 2002;302(1):381–389', pmid: '12065741', doi: '10.1124/jpet.102.033175',
      ozet: 'Aripiprazolün insan D2 reseptörlerinde yüksek afiniteli kısmi agonist olduğunu (reseptör yedeğine göre %25–90 içsel etkinlik) tanımlayan temel çalışma (not: yazarlar BMS çalışanıdır).'
    },
    {
      id: 'pelham2001', yil: 2001, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Klinik RKÇ',
      yazar: 'Pelham WE, Gnagy EM, Burrows-Maclean L, ve ark.',
      baslik: 'Once-a-day Concerta methylphenidate versus three-times-daily methylphenidate in laboratory and natural settings',
      dergi: 'Pediatrics. 2001;107(6):E105', pmid: '11389303', doi: '10.1542/peds.107.6.e105',
      ozet: '6–12 yaş çocuklarda günde tek doz uzatılmış salımlı metilfenidatın günde üç doz kısa etkili forma eşdeğer olduğunu ve en az 12 saat sürdüğünü gösterir.'
    },
    {
      id: 'silvestri2000', yil: 2000, tema: 'antipsikotik', temaAd: 'Antipsikotik & D2', tur: 'Klinik PET',
      yazar: 'Silvestri S, Seeman MV, Negrete JC, ve ark.',
      baslik: 'Increased dopamine D2 receptor binding after long-term treatment with antipsychotics in humans: a clinical PET study',
      dergi: 'Psychopharmacology (Berl). 2000;152(2):174–180', pmid: '11057521', doi: '10.1007/s002130000532',
      ozet: 'Uzun süreli antipsikotik kesiminden sonra insanlarda striatal D2 bağlanma potansiyelinin ortalama +%34 arttığını (en yüksek +%98 artışta ağır tardif diskinezi) gösteren öncü PET çalışması.'
    },
    {
      id: 'kapur2000', yil: 2000, tema: 'antipsikotik', temaAd: 'Antipsikotik & D2', tur: 'Klinik PET',
      yazar: 'Kapur S, Zipursky R, Jones C, ve ark.',
      baslik: 'Relationship between dopamine D(2) occupancy, clinical response, and side effects: a double-blind PET study of first-episode schizophrenia',
      dergi: 'Am J Psychiatry. 2000;157(4):514–520', pmid: '10739409', doi: '10.1176/appi.ajp.157.4.514',
      ozet: 'İlk atak psikozda klasik D2 işgal eşiklerini tanımlayan köşe taşı çalışma: klinik yanıt >%65, prolaktin artışı >%72, ekstrapiramidal yan etkiler (EPS) >%78.'
    },
    {
      id: 'volkow1998', yil: 1998, tema: 'dehb', temaAd: 'DEHB & Stimülanlar', tur: 'Klinik PET',
      yazar: 'Volkow ND, Wang GJ, Fowler JS, ve ark.',
      baslik: 'Dopamine transporter occupancies in the human brain induced by therapeutic doses of oral methylphenidate',
      dergi: 'Am J Psychiatry. 1998;155(10):1325–1331', pmid: '9766762', doi: '10.1176/ajp.155.10.1325',
      ozet: 'Ağızdan terapötik metilfenidat dozlarının insan beynindeki DAT blokaj oranlarını doğrudan PET ile ölçen temel çalışma (5 mg %12 · 10 mg %40 · 20 mg %54 · 40 mg %72 · 60 mg %74).'
    }
  ]
};

/* ─── Yardımcı UI Senkronizasyonları ─── */
function syncAgeUI(v) {
  const el = document.getElementById('age');
  const val = document.getElementById('age-val');
  if (el) { el.value = v; if (typeof syncRange === 'function') syncRange(el, v, 5, 100); }
  if (val) val.textContent = String(v);
}
function syncDoseUI(v) {
  const el = document.getElementById('mphdose');
  if (el) { el.value = v; if (typeof syncRange === 'function') syncRange(el, v, 0, 2); }
}

(function () {
  const AT = window.DOPA_ATLAS;
  if (!AT) return;

  const PAPER_MAP = Object.fromEntries(AT.kaynaklar.map((k) => [k.id, k]));
  const st = {
    presetId: null,
    yolakId: AT.yolaklar[0].id,
    yasId: AT.yasBandlari[1].id,
    vakaId: AT.vakalar[0].id,
    refTema: 'hepsi',
    refSira: 'yeni',
    refAra: ''
  };

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }
  function norm(s) {
    return String(s || '').toLocaleLowerCase('tr-TR');
  }
  function doiHtml(ids) {
    const refs = (ids || []).map((id) => PAPER_MAP[id]).filter(Boolean);
    if (!refs.length) return '';
    return '<div class="at-dois">' + refs.map((r) =>
      `<a class="at-doi" href="https://doi.org/${encodeURIComponent(r.doi)}" target="_blank" rel="noopener noreferrer">${esc(r.yazar.split(',')[0])} (${r.yil}) · doi:${esc(r.doi)} ↗</a>`
    ).join('') + '</div>';
  }

  /* ─── 1. Canlı Simülasyon 6 Hazır Senaryo Şeridi ─── */
  function runPreset(id) {
    const p = AT.presets.find((x) => x.id === id);
    if (!p) return;
    st.presetId = id;
    if (typeof showPage === 'function' && page !== 'sim') showPage('sim');
    p.apply();
    if (typeof clearTrails === 'function') clearTrails();
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof renderToasts === 'function') renderToasts();
    renderPresetBar();
  }

  function renderPresetBar() {
    const host = document.getElementById('atlas-presets');
    if (!host) return;
    const isTr = (typeof lang === 'undefined' || lang === 'tr') && !(typeof GOMULU !== 'undefined' && GOMULU);
    host.hidden = !isTr;
    if (!isTr) return;
    const cur = AT.presets.find((x) => x.id === st.presetId);
    host.innerHTML = `
      <div class="at-preset-head">
        <span class="at-kicker">⚡ 1 Tıkla Canlı Öğretim Senaryoları (6 Hazır Deney)</span>
        <div class="at-preset-actions">
          <a class="at-mini-link" href="karsilastir.html">⇄ Yan Yana Karşılaştırma (9 Deney) ↗</a>
          <button type="button" class="at-mini-btn" data-at-reset="1">↻ Sıfırla</button>
        </div>
      </div>
      <div class="at-preset-row" role="group" aria-label="Hazır canlı simülasyon senaryoları">
        ${AT.presets.map((p) => `<button type="button" class="at-chip" data-at-preset="${p.id}" aria-pressed="${st.presetId === p.id}"><span aria-hidden="true">${p.icon}</span> ${esc(p.label)}</button>`).join('')}
      </div>
      ${cur ? `<div class="at-preset-note"><strong>Şu an kanvasta ne izliyorsunuz?</strong> ${esc(cur.note)}</div>` : ''}
    `;
  }

  /* ─── 2. Sekme 4: 4 Dopamin Yolağı & Yaşa Göre Olgunlaşma Ekseni ─── */
  function renderYolakPage() {
    const el = document.getElementById('page-yolak');
    if (!el) return;
    const y = AT.yolaklar.find((x) => x.id === st.yolakId) || AT.yolaklar[0];
    const ageB = AT.yasBandlari.find((x) => x.id === st.yasId) || AT.yasBandlari[0];

    el.innerHTML = `
      <div class="at-head">
        <span class="at-badge">Nöroanatomi &amp; Yaşam Boyu Ekseni · Ek 2026</span>
        <h2>4 Büyük Dopamin Yolağı ve Yaş Boyunca Olgunlaşma</h2>
        <p class="at-lead">Tek bir “dopamin düzeyi” yoktur: aynı ilaç bir yolakta belirtiyi düzeltirken başka bir yolakta motor veya hormonal yan etki üretebilir. İncelemek istediğiniz yolağı veya yaş dönemini seçin.</p>
      </div>

      <section class="at-card">
        <div class="at-kicker" style="margin-bottom:8px;">4 Anatomik Dopamin Yolağı</div>
        <div class="at-chips" role="group" aria-label="Dopamin yolakları">
          ${AT.yolaklar.map((x) => `<button type="button" class="at-chip" data-at-yolak="${x.id}" aria-pressed="${x.id === y.id}"><span class="at-dot" style="background:${x.renk}"></span> ${esc(x.ad)}</button>`).join('')}
        </div>

        <div class="at-yolak-box" style="--yc:${y.renk}">
          <div class="at-yolak-top">
            <h3>${esc(y.ad)}</h3>
            <span class="at-route">${esc(y.rota)}</span>
          </div>
          <p class="at-p"><strong>Fizyolojik rol:</strong> ${esc(y.rol)}</p>
          <div class="at-two">
            <div class="at-subbox at-sub-warn">
              <h4>Aşırı Sinyal / Hiperaktivite</h4>
              <p>${esc(y.fazla)}</p>
            </div>
            <div class="at-subbox at-sub-info">
              <h4>Düşük Sinyal / Blokaj</h4>
              <p>${esc(y.eksik)}</p>
            </div>
          </div>
          <div class="at-subbox at-sub-teal">
            <h4>Psikofarmakoloji Bağlantısı</h4>
            <p>${esc(y.farmako)}</p>
          </div>
          <div class="at-subbox">
            <h4>Bu Simülatörle İlişkisi</h4>
            <p>${esc(y.simulasyonNotu)}</p>
          </div>
        </div>
      </section>

      <section class="at-card">
        <div class="at-kicker" style="margin-bottom:8px;">Yaşam Boyu Dopamin &amp; Reseptör Olgunlaşma Şeridi (5–100 Yaş)</div>
        <div class="at-agestrip" role="listbox" aria-label="Yaş dönemleri">
          ${AT.yasBandlari.map((b) => `
            <button type="button" class="at-agebtn" role="option" data-at-yas="${b.id}" aria-selected="${b.id === ageB.id}">
              <strong>${esc(b.aralik)}</strong>
              <span>${esc(b.ad)}</span>
            </button>`).join('')}
        </div>
        <div class="at-age-detail">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <h3>${esc(ageB.aralik)} — ${esc(ageB.ad)}</h3>
              <p class="at-meta-line">${esc(ageB.d2Not)}</p>
            </div>
            <button type="button" class="at-btn-primary" data-at-apply-age="${ageB.simYas}">🧪 ${ageB.simYas} Yaşı Simülatörde Aç</button>
          </div>
          <div class="at-two" style="margin-top:10px;">
            <div class="at-subbox"><h4>Gelişimsel Nörobiyoloji</h4><p>${esc(ageB.ozet)}</p></div>
            <div class="at-subbox at-sub-teal"><h4>Klinik &amp; Aile Notu</h4><p>${esc(ageB.klinik)}</p></div>
          </div>
        </div>
      </section>
    `;
  }

  /* ─── 3. Sekme 5: 6 Klinik & Seminer Vaka Senaryosu ─── */
  function renderVakaPage() {
    const el = document.getElementById('page-vaka');
    if (!el) return;
    const v = AT.vakalar.find((x) => x.id === st.vakaId) || AT.vakalar[0];

    el.innerHTML = `
      <div class="at-head">
        <span class="at-badge">Eğitim Amaçlı Klinik Vakalar · Canlı Simülasyon Bağlantılı</span>
        <h2>6 Klinik ve Seminer Vaka Senaryosu</h2>
        <p class="at-lead">Poliklinikte ve asistan seminerlerinde en sık tartışılan 6 dopamin/psikofarmakoloji tablosu. Her vakadan tek tıkla ilgili sinaptik düzeneği canlı simülatörde açabilirsiniz (puan üretmez, tanı koymaz).</p>
      </div>

      <div class="at-master">
        <aside class="at-index" aria-label="Klinik vakalar">
          ${AT.vakalar.map((x) => `
            <button type="button" class="at-idx-btn" data-at-vaka="${x.id}" aria-current="${x.id === v.id}">
              <strong>${esc(x.baslik)}</strong>
              <span>${esc(x.etiket)}</span>
            </button>`).join('')}
        </aside>

        <article class="at-card at-vaka-detay" aria-live="polite">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:10px; padding-bottom:10px; border-bottom:1px solid var(--at-line);">
            <div>
              <span class="at-badge">${esc(v.etiket)}</span>
              <h3 style="margin-top:6px;">${esc(v.baslik)}</h3>
            </div>
            <button type="button" class="at-btn-primary" data-at-preset="${v.presetId}">🧪 Bu Vakayı Canlı Simülatörde Aç</button>
          </div>

          <div class="at-subbox">
            <h4>1. Klinik Başvuru</h4>
            <p>${esc(v.sunum)}</p>
          </div>
          <div class="at-two">
            <div class="at-subbox at-sub-teal">
              <h4>2. Sinaptik &amp; Nörobiyolojik Okuma</h4>
              <p>${esc(v.sinaps)}</p>
            </div>
            <div class="at-subbox at-sub-warn">
              <h4>3. Modelin Sınırı (Ne Abartıldı / Ne Yok?)</h4>
              <p>${esc(v.sinir)}</p>
            </div>
          </div>
          <div class="at-subbox at-sub-ok">
            <h4>4. Klinik &amp; Aile Çıkarımı</h4>
            <p>${esc(v.klinik)}</p>
          </div>
          <div>
            <div class="at-kicker" style="margin-bottom:4px;">Doğrulanmış İlgili Yayınlar</div>
            ${doiHtml(v.doiIds)}
          </div>
        </article>
      </div>
    `;
  }

  /* ─── 4. Sekme 6: 26 PubMed-Doğrulanmış DOI Kaynakça ─── */
  function renderKaynakPage() {
    const el = document.getElementById('page-kaynak');
    if (!el) return;
    const say = (t) => (t === 'hepsi' ? AT.kaynaklar.length : AT.kaynaklar.filter((k) => k.tema === t).length);
    const temalar = [
      ['hepsi', `Tümü (${say('hepsi')})`],
      ['dehb', `DEHB & Stimülanlar (${say('dehb')})`],
      ['antipsikotik', `Antipsikotik & D2 (${say('antipsikotik')})`],
      ['ekran', `Ekran, Oyun & Uyku (${say('ekran')})`],
      ['mekanizma', `Otoreseptör & Demir (${say('mekanizma')})`],
      ['madde', `Maddeler & Yoksunluk (${say('madde')})`]
    ];
    const q = norm(st.refAra.trim());
    let list = AT.kaynaklar.filter((k) => {
      if (st.refTema !== 'hepsi' && k.tema !== st.refTema) return false;
      if (!q) return true;
      return norm([k.yazar, k.baslik, k.dergi, k.ozet, k.tur, k.temaAd, String(k.yil), k.doi, k.pmid].join(' ')).includes(q);
    });
    if (st.refSira === 'eski') list = [...list].reverse();

    el.innerHTML = `
      <div class="at-head">
        <span class="at-badge">NCBI PubMed Doğrulanmış · 1998–2026</span>
        <h2>Dopamin Nörobiyolojisi ve Psikofarmakoloji Kaynakçası (26 DOI)</h2>
        <p class="at-lead">Simülasyondaki ilaç, doz ayarı, otoreseptör, D2 işgali, uyku ve ekran notlarının dayandığı 26 birincil hakemli makale (tamamı PubMed PMID ile doğrulanmıştır).</p>
      </div>

      <section class="at-card" style="display:grid; gap:10px;">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <input type="search" id="at-ref-ara" class="at-input" value="${esc(st.refAra)}" placeholder="Yazar, dergi veya konu ara (örn. Kapur, Volkow, Nourredine, aripiprazol, uyku, PET)..." aria-label="Kaynaklarda ara">
          <span class="at-badge">${list.length} / ${AT.kaynaklar.length} yayın</span>
          ${st.refTema !== 'hepsi' || st.refAra || st.refSira !== 'yeni' ? '<button type="button" class="at-mini-btn" data-at-refreset="1">Sıfırla</button>' : ''}
        </div>
        <div class="at-chips" role="group" aria-label="Kaynak teması">
          ${temalar.map(([v, l]) => `<button type="button" class="at-chip" data-at-reftema="${v}" aria-pressed="${st.refTema === v}">${esc(l)}</button>`).join('')}
        </div>
        <div class="at-chips" role="group" aria-label="Sıralama">
          <button type="button" class="at-chip" data-at-refsira="yeni" aria-pressed="${st.refSira === 'yeni'}">En Yeni Önce (2026 → 1998)</button>
          <button type="button" class="at-chip" data-at-refsira="eski" aria-pressed="${st.refSira === 'eski'}">Temel Çalışmalar Önce (1998 → 2026)</button>
        </div>
      </section>

      <div class="at-paper-grid">
        ${list.length ? list.map((k) => `
          <article class="at-paper">
            <div class="at-paper-meta">
              <span class="at-year">${k.yil}</span>
              <span class="at-badge">${esc(k.temaAd)}</span>
              <span class="at-type">${esc(k.tur)}</span>
              <span class="at-pmid">PMID ${esc(k.pmid)}</span>
            </div>
            <div class="at-paper-t">${esc(k.baslik)}</div>
            <div class="at-paper-c">${esc(k.yazar)} — <em>${esc(k.dergi)}</em></div>
            <div class="at-paper-take"><strong>Klinik çıkarım:</strong> ${esc(k.ozet)}</div>
            <div class="at-dois">
              <a class="at-doi" href="https://doi.org/${encodeURIComponent(k.doi)}" target="_blank" rel="noopener noreferrer">doi:${esc(k.doi)} ↗</a>
              <a class="at-doi" href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(k.pmid)}/" target="_blank" rel="noopener noreferrer">PubMed ↗</a>
            </div>
          </article>`).join('') : '<div class="at-card">Bu süzgeçle eşleşen yayın yok.</div>'}
      </div>

      <section class="at-card">
        <div class="at-kicker" style="margin-bottom:4px;">DOI Kaydı Bulunmayan Ek PubMed Referansı</div>
        <p class="at-p">Arnsten AFT, Jin LE. Guanfacine for the treatment of cognitive disorders: a century of discoveries at Yale. <em>Yale J Biol Med.</em> 2012;85(1):45–58. <a class="at-doi" href="https://pubmed.ncbi.nlm.nih.gov/22461743/" target="_blank" rel="noopener noreferrer">PMID 22461743 ↗</a></p>
      </section>
    `;
  }

  /* ─── 5. Anlık Arama Modalı (/ veya Ctrl+K) ─── */
  function buildSearchItems() {
    const items = [];
    AT.presets.forEach((p) => items.push({ tur: 'Canlı Deney', baslik: p.icon + ' ' + p.label, alt: p.note, hay: norm(p.label + ' ' + p.note), go: () => runPreset(p.id) }));
    AT.yolaklar.forEach((y) => items.push({ tur: 'Yolak', baslik: y.ad, alt: y.rota, hay: norm(y.ad + ' ' + y.rota + ' ' + y.rol + ' ' + y.farmako), go: () => { st.yolakId = y.id; renderYolakPage(); showPage('yolak'); } }));
    AT.yasBandlari.forEach((b) => items.push({ tur: 'Yaş', baslik: b.aralik + ' · ' + b.ad, alt: b.ozet, hay: norm(b.aralik + ' ' + b.ad + ' ' + b.ozet + ' ' + b.klinik), go: () => { st.yasId = b.id; renderYolakPage(); showPage('yolak'); } }));
    AT.vakalar.forEach((v) => items.push({ tur: 'Vaka', baslik: v.baslik, alt: v.etiket, hay: norm(v.baslik + ' ' + v.etiket + ' ' + v.sunum + ' ' + v.sinaps), go: () => { st.vakaId = v.id; renderVakaPage(); showPage('vaka'); } }));
    AT.kaynaklar.forEach((k) => items.push({ tur: 'Kaynak', baslik: k.yazar.split(',')[0] + ' (' + k.yil + ') — ' + k.baslik, alt: k.ozet, hay: norm(k.yazar + ' ' + k.baslik + ' ' + k.dergi + ' ' + k.ozet + ' ' + k.doi + ' ' + k.yil), go: () => { st.refAra = k.yazar.split(' ')[0]; st.refTema = 'hepsi'; renderKaynakPage(); showPage('kaynak'); } }));
    return items;
  }
  const SEARCH_ITEMS = buildSearchItems();
  let lastMatches = [];

  function openSearch() {
    const m = document.getElementById('at-search-modal');
    if (!m) return;
    m.hidden = false;
    const inp = document.getElementById('at-search-input');
    inp.value = '';
    renderSearch('');
    inp.focus();
  }
  function closeSearch() {
    const m = document.getElementById('at-search-modal');
    if (m) m.hidden = true;
  }
  function renderSearch(q) {
    const nq = norm(q.trim());
    lastMatches = nq ? SEARCH_ITEMS.filter((x) => x.hay.includes(nq)).slice(0, 16) : SEARCH_ITEMS.slice(0, 10);
    const box = document.getElementById('at-search-results');
    if (!box) return;
    if (!lastMatches.length) {
      box.innerHTML = '<div style="padding:14px;color:var(--at-muted);font-size:.86rem;">Eşleşen içerik bulunamadı (ör. aripiprazol, uyku, Kapur, mezolimbik, DEHB).</div>';
      return;
    }
    box.innerHTML = lastMatches.map((x, i) => `
      <button type="button" class="at-sb-item" data-at-sr="${i}">
        <strong><span class="at-badge">${esc(x.tur)}</span> ${esc(x.baslik)}</strong>
        <span>${esc(x.alt)}</span>
      </button>`).join('');
  }

  /* ─── Dil Senkronizasyonu ─── */
  window.syncTurkishAtlas = function () {
    const isTr = (typeof lang === 'undefined' || lang === 'tr') && !(typeof GOMULU !== 'undefined' && GOMULU);
    document.querySelectorAll('.tr-only-tab').forEach((el) => { el.hidden = !isTr; });
    const searchBtn = document.getElementById('at-search-btn');
    if (searchBtn) searchBtn.hidden = !isTr;
    const themeWrap = document.getElementById('doc-theme-wrap');
    if (themeWrap) themeWrap.hidden = !isTr;
    if (!isTr && typeof page !== 'undefined' && ['yolak', 'vaka', 'kaynak'].includes(page)) {
      if (typeof showPage === 'function') showPage('sim');
    }
    renderPresetBar();
    if (isTr) {
      renderYolakPage();
      renderVakaPage();
      renderKaynakPage();
    }
  };

  /* ─── Olay Dinleyicileri ─── */
  document.addEventListener('click', (e) => {
    const el = e.target instanceof Element ? e.target.closest('[data-at-preset],[data-at-reset],[data-at-yolak],[data-at-yas],[data-at-apply-age],[data-at-vaka],[data-at-reftema],[data-at-refsira],[data-at-refreset],[data-at-sr]') : null;
    if (!el) return;
    const d = el.dataset;
    if (d.atPreset) return runPreset(d.atPreset);
    if (d.atReset) {
      st.presetId = null;
      if (typeof tamSifirla === 'function') tamSifirla();
      if (typeof clearTrails === 'function') clearTrails();
      if (typeof updateHUD === 'function') updateHUD();
      renderPresetBar();
      return;
    }
    if (d.atYolak) { st.yolakId = d.atYolak; return renderYolakPage(); }
    if (d.atYas) { st.yasId = d.atYas; return renderYolakPage(); }
    if (d.atApplyAge) {
      const v = Number(d.atApplyAge);
      if (typeof showPage === 'function') showPage('sim');
      setAge(v); syncAgeUI(v);
      if (typeof updateHUD === 'function') updateHUD();
      return;
    }
    if (d.atVaka) { st.vakaId = d.atVaka; return renderVakaPage(); }
    if (d.atReftema) { st.refTema = d.atReftema; return renderKaynakPage(); }
    if (d.atRefsira) { st.refSira = d.atRefsira; return renderKaynakPage(); }
    if (d.atRefreset) { st.refTema = 'hepsi'; st.refSira = 'yeni'; st.refAra = ''; return renderKaynakPage(); }
    if (d.atSr !== undefined) {
      const m = lastMatches[Number(d.atSr)];
      closeSearch();
      if (m) m.go();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'at-ref-ara') {
      st.refAra = e.target.value;
      const pos = e.target.selectionStart;
      renderKaynakPage();
      const inp = document.getElementById('at-ref-ara');
      if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch {} }
    }
    if (e.target && e.target.id === 'at-search-input') renderSearch(e.target.value);
  });

  function bindGlobalControls() {
    const sb = document.getElementById('at-search-btn');
    if (sb) sb.addEventListener('click', openSearch);
    const sc = document.getElementById('at-search-close');
    if (sc) sc.addEventListener('click', closeSearch);
    const sm = document.getElementById('at-search-modal');
    if (sm) sm.addEventListener('click', (e) => { if (e.target === sm) closeSearch(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') return closeSearch();
      const isTr = (typeof lang === 'undefined' || lang === 'tr') && !(typeof GOMULU !== 'undefined' && GOMULU);
      if (!isTr) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if ((e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        openSearch();
      }
    });
    window.syncTurkishAtlas();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindGlobalControls);
  else bindGlobalControls();
})();
