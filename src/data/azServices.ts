// Azerbaijani service landing pages, one per main service, each aimed at the
// search terms people in Azerbaijan use. Served at /az/services/<slug>.

export interface AzService {
    slug: string;
    /** matching servicesMenu.s<k> key, so cards and lists can link here */
    k: number;
    title: string;
    desc: string;
    h1: string;
    intro: string;
    forWho: string[];
    included: string[];
    steps: [string, string][];
    work: string[]; // project ids
    faq: { q: string; a: string }[];
    guides: string[]; // guide slugs
}

export const azServiceLabels = {
    eyebrow: 'Xidmət',
    forWho: 'Kimlər üçün nəzərdə tutulub',
    included: 'Xidmətə daxildir',
    steps: 'İş mərhələləri',
    work: 'Nümunə işlərimiz',
    faq: 'Tez-tez verilən suallar',
    guides: 'Faydalı bələdçilər',
    others: 'Digər xidmətlər',
    quote: 'Pulsuz təklif alın',
    whatsapp: 'WhatsApp ilə əlaqə',
    visit: 'Sayta keç',
};

export const azServices: AzService[] = [
    {
        slug: 'sayt-sifarisi',
        k: 1,
        title: 'Sayt sifarişi və hazırlanması | WebCom',
        desc: 'Sayt sifarişi: telefonda tez açılan, Google-da tapılan sayt. Dizaynı sıfırdan hazırlayır, qiyməti əvvəlcədən yazılı bildirir, açılışdan sonra dəstək veririk.',
        h1: 'Biznesiniz üçün sayt sifarişi',
        intro: 'Müştərilər biznesinizlə çox vaxt ilk dəfə telefon ekranında tanış olur. Sayt tez açılmalı, fəaliyyətinizi ilk baxışdan aydın göstərməli və zəng etməyi bir toxunuşla mümkün etməlidir. Hazır şablonlardan istifadə etmirik, hər saytı sıfırdan dizayn edirik.',
        forWho: [
            'Hələ saytı olmayan, yalnız Instagram üzərindən işləyən bizneslər',
            'Köhnəlmiş, telefonda düzgün görünməyən saytını yeniləmək istəyənlər',
            'Xidmət şirkətləri: ustalar, klinikalar, salonlar, hüquq büroları və digərləri',
            'Restoran, kafe və mağazalar: menyu, ünvan və iş saatları bir yerdə',
        ],
        included: [
            'Biznesinizə uyğun, sıfırdan hazırlanmış dizayn',
            'Telefon, planşet və kompüterdə düzgün görünüş',
            'Zəng, WhatsApp və xəritə düymələri',
            'Azərbaycan dilində, istəyə görə rus və ingilis dillərində',
            'Google üçün əsas SEO quruluşu: başlıqlar, təsvirlər, sürət',
            'Əlaqə forması: sorğular birbaşa e-poçtunuza gəlir',
            'Domen və hostinqin qurulmasında dəstək',
            'Açılışdan sonra dəstək və düzəlişlər',
        ],
        steps: [
            ['Tanışlıq', 'Biznesinizi, müştərilərinizi və saytdan gözləntilərinizi öyrənir, ardınca yazılı təklif göndəririk.'],
            ['Dizayn', 'Saytın dizaynını əvvəlcə sizə təqdim edir, dəyişiklikləri birlikdə razılaşdırırıq.'],
            ['Hazırlanma və yoxlama', 'Saytı qurur, telefonda və kompüterdə ətraflı yoxlayırıq.'],
            ['Açılış və dəstək', 'Saytı yayıma verir və Google-a təqdim edirik. Açılışdan sonra da dəstək veririk.'],
        ],
        work: ['blackinkart', 'bagizza', 'zet'],
        faq: [
            { q: 'Saytın qiyməti nə qədərdir?', a: 'Qiymət səhifələrin sayından, dizayndan, dillərin sayından və əlavə funksiyalardan asılıdır. Biznesiniz haqqında qısa məlumat göndərin, xidmətə nələrin daxil olduğunu göstərən aydın təklif hazırlayaq.' },
            { q: 'Sayt neçə günə hazır olur?', a: 'Sadə saytlar adətən bir neçə həftə ərzində hazır olur. Müddətə ən çox təsir edən amil mətn və şəkillərin vaxtında təqdim olunmasıdır.' },
            { q: 'Domen kimin adına olacaq?', a: 'Domen sizin adınıza qeydiyyatdan keçirilir və sayt tamamilə sizə məxsusdur.' },
            { q: 'Uzaqdan iş necə qurulur?', a: 'Komandamız Ankarada yerləşir, iş onlayn aparılır. Telefon, WhatsApp və ya video zəng vasitəsilə əlaqə saxlayır, ilkin variantları link ilə göndəririk ki, istənilən cihazdan baxa biləsiniz.' },
        ],
        guides: ['sayt-qiymeti', 'instagram-ve-sayt'],
    },
    {
        slug: 'onlayn-magaza',
        k: 5,
        title: 'Onlayn mağaza hazırlanması | WebCom',
        desc: 'Məhsullarınızı onlayn satın: kataloq, səbət, kartla və ya qapıda ödəniş, WhatsApp ilə sifariş. Telefona uyğun, Google-da tapılan onlayn mağaza.',
        h1: 'Onlayn mağaza hazırlanması',
        intro: 'Instagram-da hər müştəriyə qiyməti ayrıca yazmaq xeyli vaxt aparır. Onlayn mağazada müştəri məhsulu özü seçir, səbətə əlavə edir və sifarişi rəsmiləşdirir. Siz isə bütün sifarişləri bir paneldən izləyirsiniz.',
        forWho: [
            'Instagram və WhatsApp vasitəsilə satış edən, sifarişləri artan bizneslər',
            'Bakı daxilində və ya bütün Azərbaycana çatdırılma edən mağazalar',
            'Kataloqu böyük olan, məhsul axtarışı və filtr lazım olan satıcılar',
            'Şirniyyat, gül və hədiyyə mağazaları kimi onlayn sifariş qəbul edənlər',
        ],
        included: [
            'Məhsul kataloqu, kateqoriyalar və axtarış',
            'Səbət və sadə sifariş prosesi',
            'Kartla onlayn ödəniş və ya qapıda ödəniş',
            'Sifarişin WhatsApp ilə təsdiqlənməsi imkanı',
            'Çatdırılma qiymətləri və qaydaları',
            'Telefona uyğun, sürətli dizayn',
            'Məhsul səhifələri üçün SEO quruluşu',
            'Açılışdan sonra dəstək',
        ],
        steps: [
            ['Plan', 'Məhsullarınızı, ödəniş və çatdırılma qaydalarınızı birlikdə müəyyən edirik.'],
            ['Dizayn', 'Mağazanın dizaynını əvvəlcə sizə təqdim edirik.'],
            ['Qurulma', 'Məhsulları yükləyir, ödəniş və sifariş prosesini test edirik.'],
            ['Açılış', 'Mağazanı istifadəyə verir, idarəetməni sizə göstərir və açılışdan sonra dəstək veririk.'],
        ],
        work: ['petshop6', 'piercingland', 'balkabagi'],
        faq: [
            { q: 'Başlanğıc üçün kartla ödəniş vacibdirmi?', a: 'Xeyr. Bir çox mağaza sifarişləri WhatsApp vasitəsilə təsdiqləyərək qapıda ödənişlə başlayır. Kartla ödəniş sonradan əlavə edilə bilər.' },
            { q: 'Kartla onlayn ödəniş üçün nə lazımdır?', a: 'Adətən bankınızla internet-ekvayrinq müqaviləsi. Hansı ödəniş üsulunun sizə uyğun olduğunu birlikdə müəyyən edirik.' },
            { q: 'Məhsulları sonradan necə dəyişə bilərəm?', a: 'Mağazanın idarə olunma qaydasını əvvəlcədən razılaşdırırıq: dəyişiklikləri özünüz edə və ya bizə həvalə edə bilərsiniz.' },
        ],
        guides: ['onlayn-magaza-acmaq', 'sayt-qiymeti'],
    },
    {
        slug: 'seo',
        k: 2,
        title: 'SEO xidməti və Google-da görünürlük | WebCom',
        desc: 'Saytınız və Google Biznes profiliniz üçün SEO: texniki yoxlama, açar sözlər, məzmun, sürət, Xəritələrdə görünmə. Görülən işlər barədə müntəzəm hesabat.',
        h1: 'SEO xidməti və Google Xəritələrdə görünmə',
        intro: 'Xidmət axtaran insanlar ilk növbədə Google-a müraciət edir. SEO vasitəsilə saytınızın və biznes profilinizin bu axtarışlarda görünməsi üzərində işləyirik. “Bir həftədə birinci yer” vəd edən təkliflərə ehtiyatla yanaşın. Biz hər addımın səbəbini izah edir, nəticələri Search Console-da sizinlə birlikdə izləyirik.',
        forWho: [
            'Saytı olan, amma Google-da tapılmayan bizneslər',
            'Yaxınlıqdakı müştərilərə xidmət göstərənlər: salon, kafe, usta, klinika',
            'Yeni sayt açan və onu başdan düzgün qurmaq istəyənlər',
            'Azərbaycan, rus və ingilis dillərində axtarışlarda görünmək istəyənlər',
        ],
        included: [
            'Saytın texniki SEO yoxlaması və düzəlişlər',
            'Sürətin və mobil görünüşün yaxşılaşdırılması',
            'İnsanların axtardığı açar sözlərin araşdırılması',
            'Səhifə başlıqları və təsvirlərinin yazılması',
            'Google Biznes profilinin qurulması və doldurulması',
            'Google Search Console qurulması və izləmə',
            'Faydalı məzmun və bələdçi yazıları',
            'Görülən işlər barədə müntəzəm və aydın hesabat',
        ],
        steps: [
            ['Yoxlama', 'Saytınızı və rəqiblərinizi təhlil edir, əsas problemləri müəyyənləşdiririk.'],
            ['Plan', 'Hansı axtarışlarda görünmək istədiyinizi birlikdə müəyyən edirik.'],
            ['Tətbiq', 'Texniki düzəlişləri, mətnləri və Google profilini hazırlayırıq.'],
            ['İzləmə', 'Nəticələri Search Console-da izləyir və planı yeniləyirik.'],
        ],
        work: [],
        faq: [
            { q: 'SEO nə vaxt nəticə verir?', a: 'İlk dəyişikliklər adətən bir neçə həftə sonra görünür, rəqabətli açar sözlərdə isə bu proses bir neçə ay çəkir. SEO birdəfəlik iş deyil və davamlı fəaliyyət tələb edir.' },
            { q: 'Birinci yerə zəmanət verirsiniz?', a: 'Xeyr. Google sıralamasına heç kim zəmanət verə bilməz, belə vədlərə ehtiyatla yanaşmaq lazımdır. Biz görülən işləri şəffaf şəkildə göstəririk.' },
            { q: 'Saytımı başqa şirkət hazırlayıb. SEO xidməti göstərə bilərsiniz?', a: 'Bəli, əksər hallarda mövcud saytla işləyə bilirik. Əvvəlcə saytı yoxlayır, nələrin mümkün olduğunu bildiririk.' },
        ],
        guides: ['google-xeritelerde-biznes', 'sayt-qiymeti'],
    },
    {
        slug: 'reklam',
        k: 3,
        title: 'Instagram və Google reklamı idarəetməsi | WebCom',
        desc: 'Instagram, Facebook və Google reklamlarınızı büdcənizə uyğun qurur və idarə edirik: hədəf auditoriya, reklam mətni və nəticələrin sadə hesabatı.',
        h1: 'Instagram və Google reklamlarının idarə edilməsi',
        intro: 'Reklam büdcəsi tez xərclənir, buna görə hər manatın nə gətirdiyini bilmək vacibdir. Reklamları doğru auditoriyaya göstərir, hansının nəticə verdiyini ölçür və büdcəni səmərəsiz kampaniyalardan nəticə verənlərə yönəldirik.',
        forWho: [
            'Instagram-da “boost” edən, lakin nəticəsini ölçə bilməyənlər',
            'Yeni məhsul və ya kampaniya elan etmək istəyənlər',
            'Google-da “… sifarişi” kimi axtarışlarda dərhal görünmək istəyənlər',
            'Saytına və ya WhatsApp-a daha çox müraciət cəlb etmək istəyən bizneslər',
        ],
        included: [
            'Instagram və Facebook reklam kampaniyaları',
            'Google axtarış reklamları',
            'Hədəf auditoriya və büdcə planı',
            'Reklam mətnləri və vizual tövsiyələr',
            'Sorğuların və satışların ölçülməsi',
            'Müntəzəm və anlaşıqlı hesabat',
        ],
        steps: [
            ['Məqsəd', 'Reklamdan gözləntilərinizi və büdcənizi müəyyən edirik.'],
            ['Qurulma', 'Auditoriyanı, mətnləri və vizualları hazırlayıb kampaniyanı işə salırıq.'],
            ['Ölçmə', 'Hansı reklamın müraciət gətirdiyini izləyirik.'],
            ['Yaxşılaşdırma', 'Nəticə verməyən reklamları dayandırır, səmərəli olanları gücləndiririk.'],
        ],
        work: [],
        faq: [
            { q: 'Minimum reklam büdcəsi nə qədərdir?', a: 'Bu, fəaliyyət sahəsindən və məqsəddən asılıdır. Kiçik büdcə ilə başlayıb nəticələrə əsasən artırmağı tövsiyə edirik.' },
            { q: 'Reklam büdcəsi xidmət haqqına daxildir?', a: 'Adətən reklam büdcəsi birbaşa Meta və ya Google-a ödənilir, idarəetmə haqqı isə ayrıca razılaşdırılır.' },
        ],
        guides: ['instagram-ve-sayt'],
    },
];

export const azServiceSlugFor = (k: number) => azServices.find(s => s.k === k)?.slug;
