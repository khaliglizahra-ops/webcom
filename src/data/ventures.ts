// WebCom's own products, shown on /projects (separate from client work in projects.ts).
// Text for all three languages lives here so the page is self-contained.
import type { Lang } from '../i18n/lang';

export interface Venture {
    id: 'dersio' | 'arsin';
    name: string;
    image: string;
    /** where "visit" goes; absent while the product is not public yet */
    url?: string;
    live: boolean;
    tint: string;
}

export const ventures: Venture[] = [
    { id: 'dersio', name: 'Dersio', image: '/images/projects/dersio.webp', url: '/dersio/', live: true, tint: '#EAF5EE' },
    { id: 'arsin', name: 'Arşın', image: '/images/projects/arsin.webp', live: false, tint: '#0B7A43' },
];

type Copy = {
    nav: string;
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    sub: string;
    visit: string;
    soon: string;
    items: Record<Venture['id'], { type: string; status: string; desc: string; tags: string[] }>;
};

export const venturesCopy: Record<Lang, Copy> = {
    tr: {
        nav: 'Projeler',
        metaTitle: 'Projelerimiz: Dersio ve Arşın | WebCom',
        metaDesc: 'WebCom ekibinin geliştirdiği ürünler: Dersio eğitim platformu ve Arşın market fiyat karşılaştırma uygulaması.',
        eyebrow: 'WebCom · Kendi ürünlerimiz',
        title: 'Projelerimiz',
        sub: 'Müşteri projelerinin yanı sıra kendi ürünlerimizi de geliştiriyoruz. Bu platformların tasarımı, yazılımı ve içeriği WebCom ekibi tarafından hazırlanmıştır.',
        visit: 'Siteyi ziyaret edin',
        soon: 'Yakında',
        items: {
            dersio: {
                type: 'Eğitim platformu · Azerbaycan',
                status: 'Yayında',
                desc: 'DİM sınavı, okul dersleri, üniversite dersleri ve IELTS için öğrencileri doğrulanmış öğretmenlerle buluşturan bir platform. Öğrenci veya veli başvuru formunu doldurur; koordinatör aynı gün iletişime geçerek uygun öğretmeni belirler. İlk ders ücretsizdir.',
                tags: ['Web sitesi', 'Başvuru formu', 'Öğretmen ve öğrenci panelleri', 'Online deneme sınavı'],
            },
            arsin: {
                type: 'Mobil uygulama · Azerbaycan',
                status: 'Test aşamasında',
                desc: 'Azerbaycan’daki süpermarketlerin fiyatlarını tek ekranda karşılaştıran bir Android uygulaması. Kullanıcı ürün arar, indirimleri ve haftalık broşürleri takip eder, sepetinin hangi markette daha uygun olduğunu görür ve fiyat düştüğünde bildirim alır.',
                tags: ['Android', 'Fiyat karşılaştırma', 'Fiyat geçmişi', 'AZ, RU ve EN dil desteği'],
            },
        },
    },
    en: {
        nav: 'Projects',
        metaTitle: 'Our Projects: Dersio and Arşın | WebCom',
        metaDesc: 'Products built by the WebCom team: the Dersio tutoring platform and the Arşın supermarket price comparison app.',
        eyebrow: 'WebCom · Our own products',
        title: 'Projects',
        sub: 'Alongside client work, we build and run our own products. The design, software and content of these platforms are produced by the WebCom team.',
        visit: 'Visit the site',
        soon: 'Coming soon',
        items: {
            dersio: {
                type: 'Education platform · Azerbaijan',
                status: 'Live',
                desc: 'A platform that matches students with vetted tutors for the DİM entrance exam, school subjects, university courses and IELTS. A student or parent submits the application form, and a coordinator calls the same day to assign a suitable tutor. The first lesson is free.',
                tags: ['Website', 'Application form', 'Tutor and student accounts', 'Online practice exam'],
            },
            arsin: {
                type: 'Mobile app · Azerbaijan',
                status: 'In testing',
                desc: 'An Android app that compares supermarket prices across Azerbaijan on a single screen. Users search for products, follow discounts and weekly flyers, see which store offers the lowest total for their basket, and receive a notification when a price drops.',
                tags: ['Android', 'Price comparison', 'Price history', 'Azerbaijani, Russian and English'],
            },
        },
    },
    az: {
        nav: 'Layihələr',
        metaTitle: 'Layihələrimiz: Dersio və Arşın | WebCom',
        metaDesc: 'WebCom komandasının hazırladığı məhsullar: Dersio təhsil platforması və Arşın supermarket qiymət müqayisəsi tətbiqi.',
        eyebrow: 'WebCom · Öz məhsullarımız',
        title: 'Layihələrimiz',
        sub: 'Müştəri layihələri ilə yanaşı, öz məhsullarımızı da hazırlayırıq. Bu platformaların dizaynı, proqram təminatı və məzmunu WebCom komandası tərəfindən hazırlanıb.',
        visit: 'Sayta keçin',
        soon: 'Tezliklə',
        items: {
            dersio: {
                type: 'Təhsil platforması · Azərbaycan',
                status: 'Aktivdir',
                desc: 'DİM imtahanı, məktəb fənləri, universitet dərsləri və IELTS üçün tələbələri yoxlanılmış müəllimlərlə birləşdirən platforma. Tələbə və ya valideyn müraciət formunu doldurur, koordinator həmin gün əlaqə saxlayaraq uyğun müəllimi təyin edir. İlk dərs ödənişsizdir.',
                tags: ['Veb sayt', 'Müraciət forması', 'Müəllim və şagird kabinetləri', 'Onlayn sınaq imtahanı'],
            },
            arsin: {
                type: 'Mobil tətbiq · Azərbaycan',
                status: 'Test mərhələsindədir',
                desc: 'Azərbaycan supermarketlərindəki qiymətləri bir ekranda müqayisə edən Android tətbiqi. İstifadəçi məhsul axtarır, endirimləri və həftəlik broşürləri izləyir, səbətinin hansı mağazada daha sərfəli olduğunu görür və qiymət düşəndə bildiriş alır.',
                tags: ['Android', 'Qiymət müqayisəsi', 'Qiymət tarixçəsi', 'AZ, RU və EN dilləri'],
            },
        },
    },
};
