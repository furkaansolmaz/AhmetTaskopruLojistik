export const brand = {
  name: 'Ahmet Taşköprü Lojistik',
  logo: '/logo.png',
  logoAlt: 'Ahmet Taşköprü Lojistik — Elazığ nakliye ve yurtiçi taşımacılık',
}

/**
 * Google İşletme Profili (Google Business) ile uyumlu merkezi veri.
 * İşletme adı, adres, kategori ve anahtar kelimeler buradan yönetilir;
 * yarın GMB'ye eklenecek kelimeler `keywords` dizisine eklenmelidir.
 */
export const googleBusiness = {
  name: 'Ahmet Taşköprü Lojistik',
  primaryCategory: 'Nakliye şirketi',
  additionalCategories: ['Lojistik hizmeti', 'Kamyon taşımacılığı hizmeti'],
  shortDescription:
    'Elazığ merkezli Ahmet Taşköprü Lojistik; yurtiçi nakliye, kuru yük, sıvı yük, ağır yük ve hammadde taşımacılığı ile melas ve yem satışı hizmeti sunar. Türkiye geneline güvenli teslimat.',
  description:
    'Ahmet Taşköprü Lojistik, Elazığ Akçakiraz\'da faaliyet gösteren yurtiçi nakliye ve taşımacılık firmasıdır. Kuru yük, sıvı yük, ağır yük ve hammadde taşımacılığının yanı sıra melas ve yem satışı ile tarım, hayvancılık ve sanayi sektörlerine hizmet verir. Özmal araç filosu ve 7/24 operasyon desteğiyle 81 ile teslimat yapılmaktadır.',
  streetAddress:
    'Merkez, Elazığ Bingöl Yolu Küçük Sanayi Sitesi Karşısı, 2. Kat, Akçakiraz',
  city: 'Elazığ',
  region: 'Elazığ',
  postalCode: '23100',
  country: 'TR',
  geo: { lat: 38.6742, lng: 39.2228 },
  serviceAreas: ['Elazığ', 'Akçakiraz', 'Türkiye geneli'],
  keywords: [
    'Elazığ nakliye',
    'Elazığ lojistik',
    'Elazığ tır taşımacılığı',
    'nakliye firması Elazığ',
    'yurtiçi nakliye',
    'karayolu taşımacılığı',
    'kuru yük taşımacılığı',
    'sıvı yük taşımacılığı',
    'tanker taşımacılığı',
    'ağır yük taşımacılığı',
    'hammadde taşımacılığı',
    'melas satışı',
    'melas satışı Elazığ',
    'yem satışı',
    'yem satışı Elazığ',
    'Ahmet Taşköprü Lojistik',
  ],
  heroTag: 'Elazığ Nakliye & Yurtiçi Taşımacılık',
  heroTitle: ['Güvenilir Nakliye', 've Tedarik Ortağınız'],
  heroText:
    'Elazığ merkezli Ahmet Taşköprü Lojistik olarak yurtiçi nakliye, kuru yük, sıvı yük, ağır yük taşımacılığı ile melas ve yem satışında yanınızdayız. Modern filomuz ve deneyimli ekibimizle Türkiye genelinde güvenli teslimat sağlıyoruz.',
  pageMeta: {
    home: {
      title: 'Elazığ Nakliye | Yurtiçi Taşımacılık',
      get description() {
        return googleBusiness.shortDescription
      },
      get keywords() {
        return googleBusiness.keywords
      },
    },
    about: {
      title: 'Hakkımızda',
      description:
        'Elazığ\'da faaliyet gösteren Ahmet Taşköprü Lojistik; yurtiçi nakliye, taşımacılık, melas ve yem satışında güvenilir lojistik çözüm ortağınızdır.',
      keywords: ['Ahmet Taşköprü Lojistik', 'Elazığ nakliye firması', 'yurtiçi taşımacılık'],
    },
    mission: {
      title: 'Misyon & Vizyon',
      description: 'Ahmet Taşköprü Lojistik misyon, vizyon ve değerleri.',
      keywords: ['lojistik misyon', 'nakliye vizyon', 'Elazığ lojistik'],
    },
    team: {
      title: 'Yönetim Ekibimiz',
      description: 'Ahmet Taşköprü Lojistik yönetim kadrosu ve kurucu Ahmet Taşköprü.',
      keywords: ['Ahmet Taşköprü', 'lojistik yönetim', 'Elazığ nakliye'],
    },
    sustainability: {
      title: 'Sürdürülebilirlik',
      description: 'Ahmet Taşköprü Lojistik sürdürülebilir taşımacılık ve çevre politikaları.',
      keywords: ['sürdürülebilir lojistik', 'çevre dostu nakliye'],
    },
    certificates: {
      title: 'Belgelerimiz',
      description: 'ISO, ADR ve K belgesi dahil Ahmet Taşköprü Lojistik kalite belgeleri.',
      keywords: ['nakliye belgeleri', 'K belgesi', 'ADR belgesi', 'ISO lojistik'],
    },
    services: {
      title: 'Hizmetlerimiz',
      description:
        'Yurtiçi nakliye, kuru yük, sıvı yük, ağır yük, hammadde taşımacılığı, melas ve yem satışı hizmetleri.',
      keywords: ['yurtiçi nakliye', 'kuru yük', 'sıvı yük', 'melas satışı', 'yem satışı'],
    },
    sectors: {
      title: 'Sektörler',
      description:
        'Tarım, hayvancılık, yem üretimi, şeker sanayi ve sanayi sektörlerine özel nakliye çözümleri.',
      keywords: ['tarım lojistiği', 'hayvancılık nakliye', 'sanayi taşımacılığı'],
    },
    contact: {
      title: 'İletişim',
      description:
        'Ahmet Taşköprü Lojistik iletişim: Elazığ Akçakiraz adres, telefon ve WhatsApp ile teklif alın.',
      keywords: ['Elazığ nakliye iletişim', 'nakliye teklif', 'WhatsApp teklif'],
    },
  },
}

export const images = {
  about: '/about.jpg',
  aboutAlt: 'Ahmet Taşköprü Lojistik — karayolu nakliye filosu ve yurtiçi taşımacılık',
}

export const contact = {
  phone: '+90 532 481 34 94',
  whatsapp: '905324813494',
  whatsappMessage:
    'Merhaba, Ahmet Taşköprü Lojistik — Elazığ yurtiçi nakliye hizmetleriniz hakkında teklif almak istiyorum.',
  email: 'info@ahmettaskoprulojistik.com',
  address:
    'Merkez, Elazığ Bingöl Yolu Küçük Sanayi Sitesi Karşısı, 2. Kat, 23100 Akçakiraz/Elazığ Merkez/Elazığ',
  mapsUrl: 'https://maps.app.goo.gl/2LPpaFmjg5F2dwh57?g_st=iw',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Merkez%2C+Elaz%C4%B1%C4%9F+Bing%C3%B6l+Yolu+K%C3%BC%C3%A7%C3%BCk+Sanayi+Sitesi+Kar%C5%9F%C4%B1s%C4%B1%2C+23100+Ak%C3%A7akiraz%2C+Elaz%C4%B1%C4%9F&ftid=0x4076bfba46423d77:0x17f34eb95476896&hl=tr&z=16&output=embed',
}

export const getWhatsAppUrl = (message = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`

export const openWhatsApp = (message) => {
  window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}

export const navItems = [
  {
    label: 'Kurumsal',
    children: [
      { label: 'Hakkımızda', to: '/kurumsal/hakkimizda' },
      { label: 'Misyon & Vizyon', to: '/kurumsal/misyon-vizyon' },
      { label: 'Yönetim Ekibimiz', to: '/kurumsal/yonetim-ekibi' },
      { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
      { label: 'Belgelerimiz', to: '/kurumsal/belgelerimiz' },
    ],
  },
  {
    label: 'Hizmetlerimiz',
    children: [
      { label: 'Tüm Hizmetler', to: '/hizmetler' },
      { label: 'Yurtiçi Nakliye', to: '/hizmetler/yurtici-nakliye' },
      { label: 'Kuru Yük Taşımacılığı', to: '/hizmetler/kuru-yuk' },
      { label: 'Sıvı Yük Taşımacılığı', to: '/hizmetler/sivi-yuk' },
      { label: 'Ağır Yük Taşımacılığı', to: '/hizmetler/agir-yuk' },
      { label: 'Hammadde Taşımacılığı', to: '/hizmetler/hammadde-tasimaciligi' },
      { label: 'Melas Satışı', to: '/hizmetler/melas-satisi' },
      { label: 'Yem Satışı', to: '/hizmetler/yem-satisi' },
    ],
  },
  {
    label: 'Sektörler',
    to: '/sektorler',
  },
  { label: 'İletişim', to: '/iletisim' },
]

export const kurumsalNav = [
  { label: 'Hakkımızda', to: '/kurumsal/hakkimizda' },
  { label: 'Misyon & Vizyon', to: '/kurumsal/misyon-vizyon' },
  { label: 'Yönetim Ekibimiz', to: '/kurumsal/yonetim-ekibi' },
  { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
  { label: 'Belgelerimiz', to: '/kurumsal/belgelerimiz' },
]

export const stats = [
  { value: '25+', label: 'Yıllık Deneyim' },
  { value: '150+', label: 'Özmal Araç' },
  { value: '81', label: 'İle Teslimat' },
  { value: '7', label: 'Hizmet Alanı' },
]

export const services = [
  {
    slug: 'yurtici-nakliye',
    gmbName: 'Yurtiçi Nakliye',
    title: 'Yurtiçi Nakliye',
    description:
      'Elazığ çıkışlı Türkiye genelinde komple yük taşımacılığı. Deneyimli sürücü kadromuz ve modern filomuzla güvenli teslimat.',
    metaDescription:
      'Elazığ yurtiçi nakliye hizmeti. Ahmet Taşköprü Lojistik ile 81 ile güvenli karayolu taşımacılığı ve komple yük teslimatı.',
    keywords: ['Elazığ nakliye', 'yurtiçi nakliye', 'karayolu taşımacılığı', 'tır taşımacılığı'],
    icon: 'Van',
    content: [
      'Ahmet Taşköprü Lojistik olarak Türkiye\'nin 81 iline yurtiçi nakliye hizmeti sunuyoruz. Özmal araç filomuz ve deneyimli operasyon ekibimizle yüklerinizi zamanında ve güvenle teslim ediyoruz.',
      'Kuru yük, sıvı yük, ağır yük ve hammadde taşımacılığında sektöre özel çözümler üretiyor; yükleme, taşıma ve boşaltma süreçlerini uçtan uca yönetiyoruz.',
    ],
    features: ['81 ile teslimat', 'Komple yük taşıma', 'GPS araç takibi', '7/24 operasyon desteği'],
  },
  {
    slug: 'kuru-yuk',
    gmbName: 'Kuru Yük Taşımacılığı',
    title: 'Kuru Yük Taşımacılığı',
    description:
      'Tahıl, un, maden, inşaat malzemesi ve benzeri kuru yükleriniz için kapalı ve açık kasa taşımacılık.',
    metaDescription:
      'Elazığ kuru yük taşımacılığı. Kapalı kasa, damperli ve tır filosu ile güvenli kuru yük nakliyesi.',
    keywords: ['kuru yük taşımacılığı', 'Elazığ kuru yük', 'damperli nakliye', 'tır taşımacılığı'],
    icon: 'Box',
    content: [
      'Kuru yük taşımacılığında tır, damperli ve kapalı kasa araçlarımızla hizmet veriyoruz. Yükünüzün türüne ve hacmine uygun araç planlaması yaparak güvenli taşıma sağlıyoruz.',
      'Tarımsal ürünler, sanayi hammaddeleri ve inşaat malzemeleri taşımacılığında geniş tecrübemiz bulunmaktadır.',
    ],
    features: ['Kapalı & açık kasa', 'Damperli araç filosu', 'Yük güvenliği', 'Esnek sefer planlaması'],
  },
  {
    slug: 'sivi-yuk',
    gmbName: 'Sıvı Yük Taşımacılığı',
    title: 'Sıvı Yük Taşımacılığı',
    description:
      'Tanker filomuzla sıvı hammadde ve endüstriyel sıvı ürünlerin güvenli karayolu taşımacılığı.',
    metaDescription:
      'Elazığ sıvı yük ve tanker taşımacılığı. Melas, bitkisel yağ ve endüstriyel sıvı ürünlerde güvenli nakliye.',
    keywords: ['sıvı yük taşımacılığı', 'tanker taşımacılığı', 'Elazığ tanker', 'melas taşımacılığı'],
    icon: 'GobletFull',
    content: [
      'Özel tanker araçlarımızla sıvı yük taşımacılığı gerçekleştiriyoruz. Melas, bitkisel yağ, kimyasal ve endüstriyel sıvı ürünlerde güvenli yükleme, taşıma ve boşaltma operasyonları yürütüyoruz.',
      'Sıvı yük taşımacılığında deneyimli sürücü kadromuz ve düzenli bakımlı tanker filomuzla hizmetinizdeyiz.',
    ],
    features: ['Tanker filosu', 'Sıvı yük uzmanlığı', 'Güvenli boşaltma', 'Uygun araç seçimi'],
  },
  {
    slug: 'agir-yuk',
    gmbName: 'Ağır Yük Taşımacılığı',
    title: 'Ağır Yük Taşımacılığı',
    description:
      'Gabari dışı ve yüksek tonajlı yükleriniz için özel ekipman ve profesyonel planlama ile güvenli taşıma.',
    metaDescription:
      'Elazığ ağır yük taşımacılığı. Lowbed, modüler treyler ve gabari dışı yük nakliyesi.',
    keywords: ['ağır yük taşımacılığı', 'lowbed nakliye', 'gabari dışı yük', 'Elazığ ağır yük'],
    icon: 'SetUp',
    content: [
      'Ağır ve gabari dışı yükleriniz için lowbed, modüler treyler ve özel çekici ekipmanlarımızla taşımacılık hizmeti sunuyoruz. Rota izinleri, güzergâh planlaması ve saha koordinasyonunu profesyonel ekibimizle yönetiyoruz.',
    ],
    features: ['Lowbed & modüler treyler', 'Gabari dışı yük taşıma', 'Rota & izin planlaması', 'Saha koordinasyonu'],
  },
  {
    slug: 'hammadde-tasimaciligi',
    gmbName: 'Hammadde Taşımacılığı',
    title: 'Hammadde Taşımacılığı',
    description:
      'Sanayi ve üretim tesislerine kuru ve sıvı hammadde taşımacılığında güvenilir lojistik partneri.',
    metaDescription:
      'Elazığ hammadde taşımacılığı. Sanayi tesislerine kuru ve sıvı hammadde nakliyesi.',
    keywords: ['hammadde taşımacılığı', 'sanayi nakliyesi', 'Elazığ hammadde', 'üretim tesisi lojistik'],
    icon: 'Grid',
    content: [
      'Üretim tesislerinin ihtiyaç duyduğu hammaddelerin karayolu ile taşınmasında uzmanız. Düzenli sefer programları ve esnek kapasite planlamasıyla tedarik sürekliliğinizi destekliyoruz.',
      'Kuru ve sıvı hammadde taşımacılığında yükleme noktasından teslim adresine kadar tüm süreci takip ediyoruz.',
    ],
    features: ['Düzenli sefer programı', 'Kuru & sıvı hammadde', 'Tesis bazlı teslimat', 'Stok sürekliliği desteği'],
  },
  {
    slug: 'melas-satisi',
    gmbName: 'Melas Satışı',
    title: 'Melas Satışı',
    description:
      'Hayvancılık ve yem sanayinin ihtiyaç duyduğu kaliteli melas tedariki ve teslimat hizmeti.',
    metaDescription:
      'Elazığ melas satışı ve dağıtımı. Tanker ile melas tedariki, hayvancılık ve yem sanayine teslimat.',
    keywords: ['melas satışı', 'melas satışı Elazığ', 'melas tedarik', 'melas nakliyesi'],
    icon: 'Goods',
    content: [
      'Melas satışı ve dağıtımında güvenilir tedarikçi olarak hizmet veriyoruz. Tanker filomuzla melas ürünlerinin güvenli taşınması ve zamanında teslimatını sağlıyoruz.',
      'Çiftçi, besi işletmeleri ve yem üreticileri için uygun fiyatlı ve kaliteli melas tedariki sunuyoruz.',
    ],
    features: ['Kaliteli melas tedariki', 'Tanker ile teslimat', 'Esnek sipariş miktarı', 'Yurtiçi dağıtım'],
  },
  {
    slug: 'yem-satisi',
    gmbName: 'Yem Satışı',
    title: 'Yem Satışı',
    description:
      'Büyükbaş ve küçükbaş hayvancılık için yem satışı ve nakliye hizmeti bir arada.',
    metaDescription:
      'Elazığ yem satışı ve nakliyesi. Büyükbaş ve küçükbaş hayvancılık için yem tedariki ve teslimat.',
    keywords: ['yem satışı', 'yem satışı Elazığ', 'hayvan yemi', 'yem nakliyesi'],
    icon: 'ShoppingBag',
    content: [
      'Yem satışında kaliteli ürün gamı ve güvenilir teslimat ile müşterilerimize hizmet veriyoruz. Siparişinizin alınmasından teslim noktasına ulaşmasına kadar tüm süreci yönetiyoruz.',
      'Yem ürünlerinin nakliyesinde kuru yük araç filomuzla Türkiye genelinde dağıtım yapıyoruz.',
    ],
    features: ['Geniş yem ürün yelpazesi', 'Nakliye dahil teslimat', 'Toplu sipariş avantajı', '81 ile ulaşım'],
  },
]

export const sectors = [
  { name: 'Tarım & Hayvancılık', desc: 'Melas ve yem satışında çiftçi ve besi işletmelerine hizmet.', icon: 'Sunny' },
  { name: 'Yem Üretimi', desc: 'Hammadde ve mamul yem taşımacılığı.', icon: 'Goods' },
  { name: 'Şeker Sanayi', desc: 'Melas tedarik ve dağıtım çözümleri.', icon: 'Sugar' },
  { name: 'Sanayi', desc: 'Kuru ve sıvı hammadde taşımacılığı.', icon: 'OfficeBuilding' },
  { name: 'İnşaat', desc: 'Ağır yük ve inşaat malzemesi taşımacılığı.', icon: 'Tools' },
  { name: 'Enerji', desc: 'Endüstriyel sıvı ve hammadde nakliyesi.', icon: 'Lightning' },
]

export const team = [
  { name: 'Ahmet Taşköprü', role: 'Kurucu & Genel Müdür', bio: '25 yılı aşkın lojistik ve nakliye sektör deneyimi.' },
]

export const certificates = [
  { name: 'ISO 9001:2015', desc: 'Kalite Yönetim Sistemi' },
  { name: 'ISO 14001:2015', desc: 'Çevre Yönetim Sistemi' },
  { name: 'ISO 45001:2018', desc: 'İş Sağlığı ve Güvenliği' },
  { name: 'ADR Belgesi', desc: 'Tehlikeli Madde Taşımacılığı' },
  { name: 'K Belgesi', desc: 'Yurtiçi Eşya Taşımacılığı Yetki Belgesi' },
]

export const footerLinks = {
  kurumsal: [
    { label: 'Hakkımızda', to: '/kurumsal/hakkimizda' },
    { label: 'Misyon & Vizyon', to: '/kurumsal/misyon-vizyon' },
    { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
    { label: 'Kariyer', to: '/iletisim' },
  ],
  hizmetler: [
    { label: 'Yurtiçi Nakliye', to: '/hizmetler/yurtici-nakliye' },
    { label: 'Kuru Yük', to: '/hizmetler/kuru-yuk' },
    { label: 'Sıvı Yük', to: '/hizmetler/sivi-yuk' },
    { label: 'Ağır Yük', to: '/hizmetler/agir-yuk' },
    { label: 'Melas Satışı', to: '/hizmetler/melas-satisi' },
    { label: 'Yem Satışı', to: '/hizmetler/yem-satisi' },
  ],
}
