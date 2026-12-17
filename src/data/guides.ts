// Azerbaijani guides: practical articles aimed at what business owners in
// Azerbaijan search for. Served only under /az/guides.

export type Block = { h?: string; p?: string; ul?: string[] };

export interface Guide {
    slug: string;
    title: string;
    desc: string;
    tag: string;
    date: string; // ISO
    minutes: number;
    lead: string;
    blocks: Block[];
    faq?: { q: string; a: string }[];
}

export const guidesIntro = {
    title: 'Bələdçilər: sayt, onlayn mağaza və Google haqqında | WebCom',
    desc: 'Sayt sifarişi, onlayn mağaza açmaq, Google Xəritələrdə görünmək və Instagram ilə saytı birlikdə istifadə etmək haqqında aydın, praktik bələdçilər.',
    heading: 'Bələdçilər',
    sub: 'Sayt, onlayn mağaza və Google ilə bağlı ən çox verilən suallara aydın və praktik cavablar.',
    read: 'dəq oxu',
    back: 'Bütün bələdçilər',
    cta: 'Pulsuz təklif alın',
    faq: 'Tez-tez verilən suallar',
};

export const guides: Guide[] = [
    {
        slug: 'sayt-qiymeti',
        title: 'Sayt neçəyə başa gəlir? Qiymətə təsir edən 7 əsas amil',
        desc: 'Saytın qiyməti niyə fərqli olur? Səhifə sayı, dizayn, onlayn ödəniş və dil sayı qiyməti necə dəyişir. Sayt sifarişindən əvvəl oxuyun.',
        tag: 'Sayt sifarişi',
        date: '2026-11-23',
        minutes: 5,
        lead: '“Sayt neçəyə başa gəlir?” sualının cavabı ehtiyaclarınızdan asılıdır. Bir səhifəlik vizit kartı sayt ilə yüzlərlə məhsulu olan onlayn mağaza arasında böyük fərq var. Aşağıda qiymətə təsir edən əsas amilləri izah etmişik ki, təklif alarkən nəyə ödəniş etdiyinizi aydın biləsiniz.',
        blocks: [
            { h: '1. Səhifə sayı və məzmun' },
            { p: 'Ana səhifə, xidmətlər, haqqımızda və əlaqə: kiçik biznes üçün çox vaxt bu kifayətdir. Hər yeni səhifə əlavə dizayn, mətn və yoxlama tələb edir. Mətnləri və şəkilləri özünüz hazırlasanız, iş həm sürətlənir, həm də ucuzlaşır.' },
            { h: '2. Hazır şablon, yoxsa xüsusi dizayn' },
            { p: 'Hazır şablon tez və ucuz başa gəlir, lakin minlərlə digər sayta bənzəyir. Xüsusi dizayn isə sizin işinizə uyğun hazırlanır və rəqiblərin saytlarından fərqlənir. Biz saytları məhz bu yolla, sıfırdan hazırlayırıq. Aralıq variant da mövcuddur: sınanmış struktur əsasında sizin rəng və şəkillərinizlə hazırlanan sayt.' },
            { h: '3. Onlayn ödəniş və mağaza funksiyaları' },
            { p: 'Məhsul kataloqu, səbət, kartla ödəniş, stok izləmə və çatdırılma seçimləri saytı sadə “vitrin”dən tam onlayn mağazaya çevirir. Bu funksiyalar işin ən çox vaxt aparan hissəsidir. Bəzən başlanğıc üçün sifarişləri WhatsApp vasitəsilə qəbul etmək kifayət edir, kartla ödəniş isə sonradan əlavə olunur.' },
            { h: '4. Dil sayı' },
            { p: 'Hər əlavə dil ayrıca iş həcmi deməkdir. Rus və ingilis dillərinin əlavə edilməsi hər səhifənin tərcüməsini, yoxlanmasını və Google üçün ayrıca qurulmasını tələb edir. Müştərilərinizin hansı dildə axtarış etdiyini əvvəlcədən müəyyənləşdirin.' },
            { h: '5. SEO və Google-da görünmə' },
            { p: 'Sayt hazır olduqdan sonra Google onu avtomatik olaraq ilk sıraya çıxarmır. Bunun üçün düzgün başlıqlar, sürətli yüklənmə, Google Biznes profili və müntəzəm faydalı məzmun lazımdır. Bəzi studiyalar bu işləri qiymətə daxil edir, bəziləri isə ayrıca təklif edir. Təklif alarkən bunu mütləq dəqiqləşdirin.' },
            { h: '6. Domen, hostinq və illik xərclər' },
            { p: 'Saytın hazırlanması birdəfəlik iş olsa da, domen (məsələn, sizinbiznes.az) və hostinq hər il yenilənir. Təklif alarkən bu xərclərin illik məbləğini və kimin adına qeydiyyatdan keçdiyini öyrənin. Domen mütləq sizin adınıza olmalıdır.' },
            { h: '7. Açılışdan sonrakı dəstək' },
            { p: 'Qiymətlər dəyişir, yeni məhsullar əlavə olunur, kampaniyalar başlayır. Buna görə sayt açılışdan sonra da yenilənməyə ehtiyac duyur. Kiçik düzəlişlərin necə həyata keçiriləcəyini və onların pulsuz və ya ödənişli olduğunu əvvəlcədən razılaşdırın.' },
            { h: 'Təklif alarkən verilməli suallar' },
            { ul: [
                'Qiymətə hansı səhifələr və funksiyalar daxildir?',
                'Saytın telefonda necə görünəcəyini əvvəlcədən görə biləcəyəm?',
                'Domen və hostinq kimin adına olacaq və illik nə qədərdir?',
                'Google-da görünmə üçün konkret olaraq nə edəcəksiniz?',
                'Açılışdan sonra düzəlişlər necə olacaq?',
            ] },
            { p: 'Biz əvvəlcə biznesinizlə tanış olur, sonra qiymətə nələrin daxil olduğunu yazılı şəkildə göndəririk. Saytınızın qiymətini öyrənmək üçün fəaliyyətiniz barədə bir neçə cümlə yazmağınız kifayətdir. Bu, heç bir öhdəlik yaratmır.' },
        ],
        faq: [
            { q: 'Ən sadə sayt hansıdır?', a: 'Bir səhifəlik vizit kartı sayt: kim olduğunuz, nə ilə məşğul olduğunuz, ünvanınız, zəng və WhatsApp düymələri. Bir çox kiçik biznes üçün yaxşı başlanğıcdır və sonradan genişləndirilə bilər.' },
            { q: 'Sayt neçə günə hazır olur?', a: 'Sadə sayt adətən bir neçə həftə ərzində, onlayn mağaza isə məhsul sayından asılı olaraq daha uzun müddətdə hazır olur. Müddətə ən çox təsir edən amil mətn və şəkillərin vaxtında təqdim olunmasıdır.' },
        ],
    },
    {
        slug: 'onlayn-magaza-acmaq',
        title: 'Onlayn mağaza necə açılır? Addım-addım bələdçi',
        desc: 'Instagram-dan satırsınız və öz onlayn mağazanızı istəyirsiniz? Məhsul hazırlığından ödənişə və çatdırılmaya qədər onlayn mağaza açmağın addımları.',
        tag: 'Onlayn mağaza',
        date: '2026-11-23',
        minutes: 6,
        lead: 'Bir çox biznes satışa Instagram və WhatsApp üzərindən başlayır. Bu, yaxşı başlanğıcdır, lakin sifarişlər artdıqca hər müştəriyə qiyməti ayrıca yazmaq, stoku izləmək və ödənişlərə nəzarət etmək çətinləşir. Onlayn mağaza bu işlərin böyük hissəsini avtomatlaşdırır.',
        blocks: [
            { h: '1. Nə satdığınızı və kimə satdığınızı müəyyənləşdirin' },
            { p: 'Məhsul siyahınızı, qiymətlərinizi və əsas müştərinizi yazın. Satışın yalnız Bakı daxilində, yoxsa bütün Azərbaycan üzrə aparılacağını müəyyənləşdirin. Çatdırılma və ödəniş seçimləri bu qərardan asılıdır.' },
            { h: '2. Məhsul şəkilləri və təsvirləri' },
            { p: 'Müştəri məhsula toxuna bilmir, buna görə qərarı şəkil və təsvirə əsasən verir. Hər məhsul üçün aydın, yaxşı işıqlandırılmış şəkillər, ölçü, material və qiymət məlumatı hazırlayın. Telefonla çəkilmiş, lakin səliqəli şəkillər də yaxşı nəticə verir.' },
            { h: '3. Domen və mağaza platforması' },
            { p: 'Mağazanın adı (domen) qısa və yadda qalan olmalıdır. Platforma seçimi məhsul sayından və büdcədən asılıdır: hazır platformalar tez başlamağa imkan verir, xüsusi hazırlanmış mağaza isə dizayn və funksionallıq baxımından daha çevikdir.' },
            { h: '4. Ödəniş üsulları' },
            { p: 'Azərbaycanda müştərilər həm kartla, həm də qapıda nağd ödənişə vərdiş edib. Başlanğıcda qapıda ödəniş və ya sifarişin WhatsApp vasitəsilə təsdiqi kifayət edə bilər. Satışlar artdıqca bank kartı ilə onlayn ödəniş əlavə olunur. Bunun üçün bankınızla internet-ekvayrinq müqaviləsi bağlamalı olacaqsınız.' },
            { h: '5. Çatdırılma' },
            { p: 'Çatdırılmanın qiymətini və müddətini saytda açıq göstərin ki, müştəri bu məlumatla ilk dəfə ödəniş səhifəsində qarşılaşmasın. Müəyyən məbləğdən yuxarı sifarişlərə pulsuz çatdırılma orta sifariş məbləğini artırmağın sadə üsuludur.' },
            { h: '6. Mobil görünüş' },
            { p: 'Müştərilərinizin böyük hissəsi mağazaya telefondan daxil olacaq. Səbət, ödəniş və əlaqə düymələri rahat basılmalı, səhifələr tez açılmalıdır. Mağazanı istifadəyə verməzdən əvvəl bir neçə tanışınızdan telefonla sınaq sifarişi verməyi xahiş edin.' },
            { h: '7. Açılışdan sonra: mağazanın tanıdılması' },
            { p: 'Mağazanın linkini Instagram profilinizə, WhatsApp statusuna və vizit kartlarına əlavə edin. Google-da tapılmaq üçün məhsul səhifələrinin başlıqlarını insanların axtardığı ifadələrlə yazın və Google Biznes profili yaradın.' },
            { h: 'Açılışdan əvvəl yoxlama siyahısı' },
            { ul: [
                'Məhsul siyahısı və qiymətlər hazırdır',
                'Hər məhsul üçün şəkil və təsvir var',
                'Ödəniş və çatdırılma qaydaları saytda yazılıb',
                'Domen seçilib və sizin adınıza qeydiyyatdadır',
                'Qaytarma qaydaları və əlaqə məlumatları görünən yerdədir',
            ] },
            { p: 'Ankarada Pet Shop 6 üçün hazırladığımız mağaza bu prinsiplə işləyir: müştəri səbəti doldurur, sifarişi WhatsApp vasitəsilə təsdiqləyir. Bu, kartla ödəniş qoşmadan tez başlamaq üçün əlverişli yoldur. Sizə hansı modelin uyğun olduğunu birlikdə müəyyən edə bilərik.' },
        ],
        faq: [
            { q: 'Neçə məhsulla başlamaq olar?', a: 'Bir neçə məhsulla da başlamaq mümkündür. Əsas odur ki, hər məhsulun şəkli, qiyməti və təsviri tam olsun. Yeni məhsulları sonradan əlavə etmək asandır.' },
            { q: 'Instagram-dan satışı dayandırmalıyammı?', a: 'Xeyr. Instagram müştəri cəlb etmək üçün istifadə olunmağa davam edir, onlayn mağaza isə sifariş prosesini asanlaşdırır. Profildəki link müştərini birbaşa mağazaya yönləndirir.' },
        ],
    },
    {
        slug: 'google-xeritelerde-biznes',
        title: 'Biznesi Google Xəritələrə necə əlavə etmək olar?',
        desc: 'Yaxınlıqda axtaran müştərilər sizi tapsın: Google Biznes profilini yaratmaq, təsdiqləmək və düzgün doldurmaq üçün addım-addım bələdçi.',
        tag: 'Google və Xəritələr',
        date: '2026-11-23',
        minutes: 5,
        lead: '“Yaxınlıqda kafe”, “Nərimanovda bərbər”, “Bakıda çiçək mağazası”: insanlar belə axtarışlarda ilk növbədə xəritədəki nəticələrə baxır. Orada görünmək üçün pulsuz Google Biznes profili lazımdır. Aşağıda profilin yaradılması və doldurulması mərhələlərini izah etmişik.',
        blocks: [
            { h: '1. Profili yaradın' },
            { p: 'google.com/business ünvanına daxil olun, Google hesabınızla giriş edin və biznesinizin adını yazın. Adı lövhədə və rəsmi sənədlərdə olduğu kimi qeyd edin. Ada açar sözlər əlavə etmək Google qaydalarına ziddir və profilin dayandırılmasına səbəb ola bilər.' },
            { h: '2. Kateqoriya seçin' },
            { p: 'Əsas kateqoriya ən vacib seçimdir: “Restoran”, “Gözəllik salonu”, “Elektrik ustası” və s. Fəaliyyətinizə ən dəqiq uyğun gələni seçin, sonra əlavə kateqoriyalar da qeyd edə bilərsiniz.' },
            { h: '3. Ünvan və ya xidmət ərazisi' },
            { p: 'Müştərilər sizə gəlirsə, dəqiq ünvanı daxil edin və xəritədə nöqtəni düzgün yerləşdirin. Xidməti müştərinin ünvanında göstərirsinizsə (usta, çatdırılma, səyyar xidmət), ünvanı gizlədib xidmət göstərdiyiniz şəhər və rayonları seçə bilərsiniz.' },
            { h: '4. Təsdiqləmə' },
            { p: 'Google biznesin həqiqətən mövcud olduğunu yoxlayır. Təsdiq telefon, e-poçt, video və ya poçt kartı vasitəsilə aparıla bilər. Hansı üsulun təklif olunacağını Google özü müəyyən edir. Təsdiqdən sonra profil axtarışda və xəritədə görünməyə başlayır.' },
            { h: '5. Profili tam doldurun' },
            { ul: [
                'İş saatları (bayram günləri daxil)',
                'Telefon nömrəsi və WhatsApp',
                'Saytınızın linki',
                'Mağazanın içindən və çölündən real şəkillər',
                'Xidmətlər, qiymətlər və ya menyu',
                'Biznesinizi aydın izah edən qısa təsvir',
            ] },
            { h: '6. Rəylər toplayın və cavab verin' },
            { p: 'Rəylər xəritədə yuxarı sıralarda görünməyə ən çox təsir edən amillərdəndir. Razı qalan müştərilərdən rəy yazmalarını xahiş edin və hər rəyə, o cümlədən mənfi rəylərə nəzakətlə cavab verin. Saxta rəy almayın: Google bunu aşkar edir və profilə sanksiya tətbiq edə bilər.' },
            { h: '7. Profili saytla birləşdirin' },
            { p: 'Google həm profilinizi, həm də saytınızı nəzərə alır. Saytdakı ünvan, telefon və iş saatları profildəki məlumatlarla eyni olmalıdır. Sayt tez açılır və fəaliyyətinizi aydın təqdim edirsə, profilin mövqeyi də güclənir.' },
            { p: 'Bu addımları özünüz də yerinə yetirə bilərsiniz. Vaxtınız məhduddursa, profilin yaradılması, doldurulması və saytla uyğunlaşdırılması “Google və Xəritələr” xidmətimizə daxildir. Bizimlə WhatsApp vasitəsilə əlaqə saxlaya bilərsiniz.' },
        ],
        faq: [
            { q: 'Google Biznes profili pulludur?', a: 'Xeyr, profil tamamilə pulsuzdur. Ödəniş yalnız Google reklamlarından istifadə etdikdə tələb olunur.' },
            { q: 'Ünvanım yoxdursa, profil aça bilərəm?', a: 'Bəli. Xidməti müştərilərin ünvanında göstərirsinizsə, ünvanı gizlədib yalnız xidmət ərazisini qeyd edə bilərsiniz.' },
        ],
    },
    {
        slug: 'instagram-ve-sayt',
        title: 'Instagram səhifəm var, sayta ehtiyacım varmı?',
        desc: 'Instagram satış gətirir, bəs bu kifayətdirmi? Sayt ilə Instagram arasındakı fərq, saytın üstünlükləri və onları birlikdə necə istifadə etmək olar.',
        tag: 'Sayt sifarişi',
        date: '2026-11-23',
        minutes: 4,
        lead: 'Azərbaycanda bir çox biznes Instagram üzərindən böyüyür və bu, təbiidir: müştərilər oradadır. Lakin hər “qiymət?” sualına direktdə ayrıca cavab vermək, Google-da tapılmamaq və hesab bloklandıqda hər şeyi itirmək riski də mövcuddur.',
        blocks: [
            { h: 'Instagram-ın güclü tərəfləri' },
            { p: 'Hesab bir gündə açılır, şəkil və videolar effektiv təqdim olunur, izləyicilərlə birbaşa yazışmaq mümkündür. Yeni məhsulu göstərmək və kampaniya elan etmək üçün çox əlverişlidir.' },
            { h: 'Instagram-ın məhdudiyyətləri' },
            { ul: [
                'Google axtarışında demək olar ki, görünmür',
                'Məhsulları axtarmaq, filtrləmək və müqayisə etmək çətindir',
                'Hər qiymət sualına ayrıca cavab vermək lazımdır',
                'Hesab bloklansa və ya sındırılsa, müştəri bazanıza çıxışı itirə bilərsiniz',
                'Alqoritm dəyişəndə postlarınız daha az insana çatır',
            ] },
            { h: 'Saytın verdikləri' },
            { p: 'Sayt sizə məxsusdur və heç bir platforma onu bağlaya bilməz. İnsanlar “Bakıda tort sifarişi” kimi sorğularla Google-da axtarış edəndə sizi tapır. Qiymətlər, menyu, ünvan və iş saatları bir yerdə toplanır, eyni suala gündə dəfələrlə cavab vermək ehtiyacı aradan qalxır.' },
            { h: 'İkisini birlikdə istifadə edin' },
            { p: 'Müştərilər sizi Instagram-da kəşf edir, saytda isə qiymətlərə baxıb sifariş verirlər. Profilin bio bölməsinə saytın linkini, sayta isə Instagram və WhatsApp düymələrini əlavə edin. Müştəri hansı kanaldan gəlsə də, sifarişə tez çatır.' },
            { h: 'Haradan başlamaq lazımdır' },
            { p: 'Böyük onlayn mağaza ilə başlamaq vacib deyil. Bir səhifəlik sayt (kim olduğunuz, nə satdığınız, qiymətlər və WhatsApp düyməsi) çox vaxt ilk addım üçün kifayət edir. Ehtiyac artdıqca kataloq və onlayn ödəniş əlavə olunur.' },
        ],
        faq: [
            { q: 'Saytım olsa, Instagram-dan imtina etməliyəm?', a: 'Xeyr. Instagram yeni müştəri gətirir, sayt isə sifariş verməyi asanlaşdırır. Bu iki kanal bir-birini tamamlayır.' },
        ],
    },
];
