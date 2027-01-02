// Card media: optional open-licensed archival banners ("Sepanduk Atas") for Tokoh, Bangsa and Bahasa cards.
// Every image is reused from assets/kembara/ (open-licensed museum collections, no prophet depictions).
// Cards without an entry render cleanly with no empty placeholder.
window.CardMedia = (() => {
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  // Key format: "<entity_type>:<id>" where entity_type is node | lang | people
  const DATA = {
    'people:lydia': {
      src: '/assets/card-media/img/people-lydia.webp',
      alt: 'Kerongsang kecil berbentuk singa baring',
      cap: 'Kerongsang berbentuk singa buatan Lydia, sekitar abad ke-6 hingga ke-5 SM.',
      by: 'Lydia, abad ke-6–5 SM',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/327411',
      pos: '50% 55%',
      kind: 'Artifak muzium'
    },
    'people:minoa': {
      src: '/assets/card-media/img/people-minoa.webp',
      alt: 'Larnax tanah liat berkaki dengan corak berpetak dan lingkaran',
      cap: 'Larnax, iaitu keranda tanah liat Minoa, dari pertengahan abad ke-13 SM.',
      by: 'Minoa, abad ke-13 SM',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/256844',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:etruska': {
      src: '/assets/card-media/img/people-etruska.webp',
      alt: 'Bekas minyak wangi tanah liat dengan tulisan pada bibirnya',
      cap: 'Bekas minyak wangi (alabastron) Etruska yang bertulis, sekitar 600 SM.',
      by: 'Etruska, sekitar 600 SM',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/252558',
      pos: '50% 30%',
      kind: 'Artifak muzium'
    },
    'people:jepun': {
      src: '/assets/card-media/img/people-jepun.webp',
      alt: 'Patung tanah liat seekor kuda berpelana',
      cap: 'Haniwa berbentuk kuda dari zaman Kofun, abad ke-5 hingga ke-6 M. Haniwa diletakkan pada makam besar.',
      by: 'Zaman Kofun, abad ke-5–6 M',
      from: 'Cleveland Museum of Art',
      url: 'https://www.clevelandart.org/art/1957.27',
      pos: '50% 30%',
      kind: 'Artifak muzium'
    },
    'people:goth': {
      src: '/assets/card-media/img/people-goth.webp',
      alt: 'Kepala tali pinggang perak dengan hujung berbentuk kepala helang',
      cap: 'Kepala tali pinggang Ostrogoth berbentuk helang, abad ke-6 hingga ke-7 M.',
      by: 'Ostrogoth, abad ke-6–7 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/468991',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:magyar': {
      src: '/assets/card-media/img/people-magyar.webp',
      alt: 'Sanggurdi besi yang sudah lama',
      cap: 'Sanggurdi Hungary dari abad ke-15 M.',
      by: 'Hungary, abad ke-15 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/29296',
      pos: '50% 60%',
      kind: 'Artifak muzium'
    },
    'people:tibet': {
      src: '/assets/card-media/img/people-tibet.webp',
      alt: 'Istana Potala di atas bukit di Lhasa',
      cap: 'Istana Potala di Lhasa, Tibet. Bangunan yang ada hari ini dibina mulai abad ke-17 M.',
      by: 'René Heise, 2010 (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Lhasa_Potala.jpg',
      pos: '50% 45%',
      kind: 'Monumen sejarah'
    },
    'people:khmer': {
      src: '/assets/card-media/img/people-khmer.webp',
      alt: 'Foto lama menara dan bumbung batu di Angkor',
      cap: 'Runtuhan Angkor di Kemboja, antara foto terawal tapak ini.',
      by: 'Émile Gsell, 1866',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/286880',
      pos: '50% 45%',
      kind: 'Foto arkib · 1866'
    },
    'people:thai': {
      src: '/assets/card-media/img/people-thai.webp',
      alt: 'Foto lama tangga berjubin bunga dan dinding berukir di Bangkok',
      cap: 'Tangga berjubin bunga dan dinding berukir di Bangkok, Siam, 1866.',
      by: 'John Thomson, 1866',
      from: 'Wellcome Collection',
      url: 'https://wellcomecollection.org/works/eq9atujp',
      pos: '50% 40%',
      kind: 'Foto arkib · 1866'
    },
    'lang:georgia': {
      src: '/assets/card-media/img/lang-georgia.webp',
      alt: 'Cetakan berwarna kota Tbilisi dengan kubu di atas bukit',
      cap: 'Kota Tbilisi (Tiflis) dan kubunya, sekitar 1890.',
      by: 'Cetakan fotokrom, sekitar 1890',
      from: 'Library of Congress',
      url: 'https://www.loc.gov/item/2001697511/',
      pos: '50% 45%',
      kind: 'Cetakan sejarah'
    },
    'people:romania': {
      src: '/assets/card-media/img/people-romania.webp',
      alt: 'Surat lama bertulisan Cyrillic',
      cap: 'Surat Neacșu (1521), dokumen tertua bertarikh dalam bahasa Romania.',
      by: 'Neacșu Lupu, 1521 (Domain awam)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Neac%C5%9Fu%27s_letter.jpg',
      pos: '50% 30%',
      kind: 'Manuskrip arkib'
    },
    'people:aceh': {
      src: '/assets/card-media/img/people-aceh.webp',
      alt: 'Sebilah pedang Aceh bersama sarungnya',
      cap: 'Pedang Aceh dengan sarungnya, antara abad ke-16 hingga ke-19 M.',
      by: 'Aceh, abad ke-16–19 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/31055',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:romani': {
      src: '/assets/card-media/img/people-romani.webp',
      alt: 'Ukiran lama rombongan berjalan kaki, berkuda dan berkereta',
      cap: 'Rombongan Romani dalam perjalanan, menurut bayangan seorang pengukir Perancis pada abad ke-17.',
      by: 'Jacques Callot, abad ke-17',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/397642',
      pos: '45% 50%',
      kind: 'Ukiran sejarah'
    },
    'people:mongol': {
      src: '/assets/card-media/img/people-mongol.webp',
      alt: 'Foto lama khemah bulat di kaki bukit',
      cap: 'Khemah bulat (ger) masyarakat Chahar di Mongolia Dalam, 1874.',
      by: 'Adolf-Nikolay Boiarskii, 1874',
      from: 'Library of Congress',
      url: 'https://www.loc.gov/item/2021669588/',
      pos: '70% 70%',
      kind: 'Foto arkib · 1874'
    },
    'people:ainu': {
      src: '/assets/card-media/img/people-ainu.webp',
      alt: 'Jubah Ainu berwarna perang dengan corak sulaman gelap',
      cap: 'Jubah tradisional Ainu dari abad ke-19 M.',
      by: 'Ainu, abad ke-19 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/53902',
      pos: '50% 35%',
      kind: 'Artifak muzium'
    },
    'lang:uthmaniyah': {
      src: '/assets/card-media/img/lang-uthmaniyah.webp',
      alt: 'Tughra berwarna biru dan emas',
      cap: 'Tughra, iaitu lambang diraja, Sultan Sulaiman al-Qanuni, sekitar 1555–1560.',
      by: 'Istanbul, sekitar 1555–1560',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/449533',
      pos: '50% 50%',
      kind: 'Kaligrafi diraja'
    },
    'lang:chagatai': {
      src: '/assets/card-media/img/lang-chagatai.webp',
      alt: 'Lukisan sebatang pokok berbuah dengan tulisan di atasnya',
      cap: 'Helaian Baburnama, memoir Babur, dari akhir abad ke-16. Naskhah ini terjemahan Parsi; karya asalnya dalam bahasa Chagatai.',
      by: 'India, akhir abad ke-16',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/458378',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'lang:ainucina': {
      src: '/assets/card-media/img/lang-ainucina.webp',
      alt: 'Permaidani lama bercorak buah delima',
      cap: 'Permaidani dari Kashgar, antara akhir abad ke-18 hingga awal abad ke-19 M.',
      by: 'Kashgar, sekitar 1800',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/447494',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:bugis': {
      src: '/assets/card-media/img/people-bugis.webp',
      alt: 'Hulu dan sarung sebilah keris Bugis',
      cap: 'Keris Bugis dari Sulawesi Selatan, abad ke-18 hingga ke-19 M.',
      by: 'Bugis, abad ke-18–19 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/31382',
      pos: '50% 25%',
      kind: 'Artifak muzium'
    },
    'people:iban': {
      src: '/assets/card-media/img/people-iban.webp',
      alt: 'Kain tenun merah bercorak rapat',
      cap: 'Pua kumbu, kain upacara tenunan Iban, mungkin dari abad ke-18 M.',
      by: 'Iban, mungkin abad ke-18 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/317626',
      pos: '50% 50%',
      kind: 'Tekstil tradisi'
    },
    'people:basque': {
      src: '/assets/card-media/img/people-basque.webp',
      alt: 'Poskad lama sebuah kampung dengan gereja dan pokok tinggi',
      cap: 'Kampung Itxassou di Tanah Basque, Perancis, 1919.',
      by: 'Poskad, 1919',
      from: 'Library of Congress',
      url: 'https://www.loc.gov/item/2025707008/',
      pos: '50% 45%',
      kind: 'Foto arkib · 1919'
    },
    'people:nabataea': {
      src: '/assets/card-media/img/people-nabataea.webp',
      alt: 'Patung kecil dua penunggang di atas unta',
      cap: 'Patung kecil unta dan penunggangnya, karya Nabataea sekitar abad pertama SM hingga abad pertama M.',
      by: 'Nabataea, sekitar abad ke-1 SM–1 M',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/322592',
      pos: '50% 40%',
      kind: 'Artifak muzium'
    },
    'people:saka': {
      src: '/assets/card-media/img/people-saka.webp',
      alt: 'Hiasan emas berbentuk rusa jantan',
      cap: 'Hiasan berbentuk rusa jantan, seni Scythia sekitar 400–300 SM.',
      by: 'Scythia, sekitar 400–300 SM',
      from: 'Cleveland Museum of Art',
      url: 'https://www.clevelandart.org/art/1985.77',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:hyksos': {
      src: '/assets/card-media/img/people-hyksos.webp',
      alt: 'Skarab hijau berbingkai emas dengan tulisan hieroglif',
      cap: 'Skarab dengan nama Raja Khayan, pemerintah Hyksos, sekitar 1620–1581 SM.',
      by: 'Mesir, sekitar 1620–1581 SM',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/544426',
      pos: '50% 45%',
      kind: 'Artifak muzium'
    },
    'lang:malagasi': {
      src: '/assets/card-media/img/lang-malagasi.webp',
      alt: 'Foto lama rumah kayu berbumbung curam di atas bukit',
      cap: 'Rumah-rumah di Antsahatsiroa, Madagascar.',
      by: 'William Ellis, 1862–65',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/513805',
      pos: '50% 50%',
      kind: 'Foto arkib · 1860-an'
    },
    'lang:hitti': {
      src: '/assets/card-media/img/people-hitti.webp',
      alt: 'Pintu Gerbang Singa di kota purba Hattusa, Turki',
      cap: 'Pintu Gerbang Singa di Hattusa (abad ke-13 SM), ibu kota Empayar Hitti di Anatolia tengah.',
      by: 'Murat Özsoy (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Lion_Gate,_Hattusa,_Bo%C4%9Fazkale,_%C3%87orum,_Turkey_01.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'people:ebla': {
      src: '/assets/card-media/img/people-ebla.webp',
      alt: 'Runtuhan dinding dan tangga istana purba di Ebla',
      cap: 'Runtuhan Istana G di Ebla (Tell Mardikh), Syria.',
      by: 'Gianfranco Gazzetti / GAR (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Ebla_Palazzo_G_-_GAR_-_9-01.JPG',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'people:bulgaria': {
      src: '/assets/card-media/img/people-bulgaria.webp',
      alt: 'Ukiran seorang penunggang kuda pada tebing batu',
      cap: 'Penunggang Madara, ukiran tebing dari awal abad ke-8 M berhampiran Shumen, Bulgaria.',
      by: 'Feradz (CC BY 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Madara_Rider.jpg',
      pos: '50% 45%',
      kind: 'Monumen sejarah'
    },
    'people:tagalog': {
      src: '/assets/card-media/img/people-tagalog.webp',
      alt: 'Plat tembaga gelap dengan barisan tulisan lama',
      cap: 'Plat Tembaga Laguna (900 M), dokumen tempatan bertulis tertua di Filipina.',
      by: 'Gary Todd (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Laguna_Copper-Plate_Inscription,_c._10th_Century_AD_(32154702683).jpg',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'lang:halh': {
      src: '/assets/card-media/img/lang-halh.webp',
      alt: 'Surat lama bertulisan menegak dengan cap merah',
      cap: 'Surat Arghun Khan kepada Paus Nicholas IV (1290), dalam bahasa Mongol Pertengahan dan tulisan Uighur-Mongol.',
      by: 'Arkib Vatican, 1290 (Domain awam)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:LetterArghunToNicholasIV1290VaticanArchives.jpg',
      pos: '50% 50%',
      kind: 'Manuskrip arkib'
    },
    'lang:germanik': {
      src: '/assets/card-media/img/lang-germanik.webp',
      alt: 'Batu tinggi penuh ukiran rune',
      cap: 'Batu Rök di Östergötland, Sweden, dengan inskripsi rune dari abad ke-9 M.',
      by: 'L’imaginaire (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:R%C3%B6k_runestone_(R%C3%B6k,_%C3%96desh%C3%B6g_Municipality,_%C3%96sterg%C3%B6tland,_Sweden).jpg',
      pos: '50% 45%',
      kind: 'Monumen sejarah'
    },
    'lang:ugaritic': {
      src: '/assets/card-media/img/lang-ugaritic.webp',
      alt: 'Tablet tanah liat bertulisan paku yang telah pecah',
      cap: 'Tablet Kitaran Baal dari Ugarit (Ras Shamra), kini di Louvre.',
      by: 'Rama (CeCILL)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Tablet_Baal_death_Louvre_AO16641-AO16642.jpg',
      pos: '50% 45%',
      kind: 'Artifak muzium'
    },
    'node:adam': {
      src: '/assets/kembara/peak.webp',
      alt: 'Lukisan gunung tinggi berkabus di sebalik hutan',
      cap: 'Puncak Adam di Sri Lanka, yang dikaitkan dengan riwayat turunnya Adam a.s.',
      by: 'Nicholas Chevalier, 1870',
      from: 'Te Papa Tongarewa',
      url: 'https://collections.tepapa.govt.nz/object/40744',
      pos: '50% 45%',
      kind: 'Lukisan arkib · Lokasi'
    },
    'node:nuh': {
      src: '/assets/kembara/ark.webp',
      alt: 'Ukiran sebuah bahtera di tengah laut bergelora',
      cap: 'Bahtera dalam bayangan seorang pelukis Eropah. Rupa sebenarnya tidak diketahui.',
      by: 'Jacques Callot, 1628',
      from: 'National Gallery of Art',
      url: 'https://www.nga.gov/artworks/36913-noahs-ark',
      pos: '50% 50%',
      kind: 'Ukiran sejarah'
    },
    'node:ibrahim': {
      src: '/assets/kembara/hebron.webp',
      alt: 'Lukisan kota di lembah berbukit, dengan Masjid al-Ibrahimi',
      cap: 'Kota al-Khalil di Palestin. Masjid al-Ibrahimi kelihatan dengan dua menaranya.',
      by: 'David Roberts, 1839',
      from: 'Cleveland Museum of Art',
      url: 'https://www.clevelandart.org/art/1927.140',
      pos: '50% 48%',
      kind: 'Monumen / lokasi'
    },
    'node:musa': {
      src: '/assets/kembara/sinai.webp',
      alt: 'Litograf lembah dan biara di kaki Gunung Sinai',
      cap: 'Kawasan Gunung Sinai dan Biara St. Catherine yang dikaitkan dengan tradisi tempat penerimaan wahyu.',
      by: 'David Roberts, 1839',
      from: 'Cleveland Museum of Art',
      url: 'https://www.clevelandart.org/art/1927.116',
      pos: '50% 45%',
      kind: 'Litograf arkib · Lokasi'
    },
    'node:ismail': {
      src: '/assets/kembara/haram.webp',
      alt: 'Lukisan manuskrip lama pelan Masjidil Haram dengan Kaabah di tengahnya',
      cap: 'Masjidil Haram dalam Futuh al-Haramain, sebuah panduan haji.',
      by: 'Muhyi al-Din Lari, pertengahan abad ke-16',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/448692',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'node:ishaq': {
      src: '/assets/kembara/tab-pokok.webp',
      alt: 'Lukisan pohon tua di al-Khalil, Palestin',
      cap: 'Pohon Ibrahim di al-Khalil, Palestin.',
      by: 'Henry O. Tanner, 1905',
      from: 'Smithsonian American Art Museum',
      url: 'https://americanart.si.edu/artwork/abrahams-oak-23636',
      pos: '50% 45%',
      kind: 'Lukisan arkib · Lokasi'
    },
    'node:yaakub': {
      src: '/assets/kembara/aamu.webp',
      alt: 'Lukisan makam Mesir purba: dua lelaki berjanggut membawa haiwan',
      cap: 'Rombongan dari Asia Barat tiba di Mesir, daripada makam Khnumhotep II, abad ke-19 SM. Ini bukan gambar keluarga Yaakub a.s.',
      by: 'Salinan Norman de Garis Davies, 1931',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/544548',
      pos: '50% 35%',
      kind: 'Artifak makam purba'
    },
    'node:yusuf': {
      src: '/assets/kembara/nile.webp',
      alt: 'Foto lama Sungai Nil yang tenang dengan sebaris pokok di kejauhan',
      cap: 'Sungai Nil di Thebes, Mesir.',
      by: 'John Beasley Greene, 1853–54',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/283148',
      pos: '50% 55%',
      kind: 'Foto arkib · Lokasi'
    },
    'node:harun': {
      src: '/assets/kembara/tuwa.webp',
      alt: 'Foto lama gurun berbatu dengan banjaran gunung di Sinai',
      cap: '“The Written Valley”, sebuah lembah di Sinai. Lokasi sebenar lembah Tuwa tidak diketahui dengan pasti.',
      by: 'Francis Frith, sekitar 1857',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/260957',
      pos: '50% 50%',
      kind: 'Foto arkib · Lokasi'
    },
    'node:sulaiman': {
      src: '/assets/kembara/dome.webp',
      alt: 'Foto lama Qubbat as-Sakhrah di Baitulmaqdis',
      cap: 'Qubbat as-Sakhrah di perkarangan Masjid al-Aqsa. Bangunan ini didirikan pada abad ke-7 M, bukan pada zaman Sulaiman a.s.',
      by: 'Maxime Du Camp, 1850',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/263232',
      pos: '50% 45%',
      kind: 'Foto arkib · Monumen'
    },
    'node:yunus': {
      src: '/assets/kembara/yunus.webp',
      alt: 'Foto lama bukit dengan sebuah masjid bermenara di Mosul',
      cap: 'Bukit Nabi Yunus di Mosul, di tapak Ninawa purba.',
      by: 'American Colony, 1932',
      from: 'Library of Congress',
      url: 'https://www.loc.gov/item/2019707004/',
      pos: '50% 45%',
      kind: 'Foto arkib · Lokasi'
    },
    'node:maryam': {
      src: '/assets/kembara/court.webp',
      alt: 'Foto lama perkarangan Masjid al-Aqsa dengan pokok, gerbang batu dan menara',
      cap: 'Perkarangan Masjid al-Aqsa, Baitulmaqdis, berabad-abad selepas zaman Maryam.',
      by: 'John Anthony, 1857',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/270443',
      pos: '50% 50%',
      kind: 'Foto arkib · Monumen'
    },
    'node:isa': {
      src: '/assets/kembara/nazareth.webp',
      alt: 'Litograf pekan Nazaret di lereng bukit pada abad ke-19',
      cap: 'Nazaret pada abad ke-19.',
      by: 'Louis Haghe berdasarkan David Roberts, 1842',
      from: 'Wellcome Collection',
      url: 'https://wellcomecollection.org/works/um6w2a7s',
      pos: '50% 45%',
      kind: 'Litograf arkib · Lokasi'
    },
    'node:muhammad': {
      src: '/assets/kembara/makkah.webp',
      alt: 'Lukisan Kaabah dan Masjidil Haram dengan kota Makkah di sekelilingnya',
      cap: 'Masjidil Haram dan kota Makkah, daripada sepasang pemandangan Makkah dan Madinah.',
      by: 'Pelukis India, sekitar 1840',
      from: 'Princeton University Art Museum',
      url: 'https://artmuseum.princeton.edu/art/collections/objects/141652',
      pos: '50% 42%',
      kind: 'Lukisan arkib · Lokasi'
    },
    'node:lut': {
      src: '/assets/card-media/img/lut-dead-sea.webp',
      alt: 'Litograf Laut Mati menghadap tanah Moab pada abad ke-19',
      cap: 'Laut Mati menghadap Moab. Kawasan ini sering dikaitkan dengan kisah kaum Nabi Lut a.s.',
      by: 'David Roberts & Louis Haghe, 1843',
      from: 'Library of Congress (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:The_Dead_Sea_looking_towards_Moab_April_4th_1839_-_David_Roberts,_R.A._LCCN2002717497.jpg',
      pos: '50% 50%',
      kind: 'Litograf arkib · Lokasi'
    },
    'lang:sumeria': {
      src: '/assets/kembara/tablet.webp',
      alt: 'Loh tanah liat Sumeria dengan tulisan paku awal',
      cap: 'Loh tanah liat Sumer dari sekitar 3100–2900 SM, bukti awal pentadbiran dan tulisan paku (cuneiform).',
      by: 'Sekitar 3100–2900 SM',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/329081',
      pos: '50% 35%',
      kind: 'Artifak muzium'
    },
    'lang:arabklasik': {
      src: '/assets/card-media/img/lang-arabklasik.webp',
      alt: 'Helaian manuskrip al-Quran bertulisan Kufi',
      cap: 'Helaian manuskrip al-Quran bertulisan Kufi sekitar tahun 1180 M.',
      by: 'Manuskrip Kufi, c. 1180 M',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Folio_from_a_q_manuscript_1180.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip al-Quran'
    },
    'lang:akkadian': {
      src: '/assets/card-media/img/lang-akkadian.webp',
      alt: 'Loh tanah liat senarai sinonim bahasa Akkadia',
      cap: 'Loh tanah liat tulisan paku berisi senarai sinonim bahasa Akkadia (Malku = šarru), sekitar 311–281 SM.',
      by: 'Sekitar 311–281 SM',
      from: 'The Metropolitan Museum of Art (CC0)',
      url: 'https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_Akkadian_synonym_list,_Malku%3Dsharru,_tablet_3_MET_ME86_11_371.jpg',
      pos: '50% 45%',
      kind: 'Artifak tulisan paku'
    },
    'lang:melayukuno': {
      src: '/assets/card-media/img/lang-melayukuno.webp',
      alt: 'Batu Bersurat Kedukan Bukit bertulisan Pallava',
      cap: 'Prasasti Kedukan Bukit (683 M), bukti bertulis terawal bahasa Melayu Kuno dalam tulisan Pallava.',
      by: 'Gunawan Kartapranata (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Prasasti_Kedukan_Bukit_1.jpg',
      pos: '50% 45%',
      kind: 'Batu bersurat'
    },
    'lang:yunanikuno': {
      src: '/assets/card-media/img/lang-yunanikuno.webp',
      alt: 'Batu Rosetta di Muzium British',
      cap: 'Batu Rosetta yang memaparkan tiga skrip termasuk bahasa Yunani Kuno, kunci pentafsiran hieroglif Mesir.',
      by: 'RickDikeman, 1985 (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Rosetta-stone-display-in-1985.jpg',
      pos: '50% 40%',
      kind: 'Batu bersurat'
    },
    'lang:latinsastera': {
      src: '/assets/card-media/img/lang-latinsastera.webp',
      alt: 'Inskripsi bahasa Latin pada loh batu di Pompeii',
      cap: 'Inskripsi Latin di Pompeii, contoh penggunaan tulisan dan bahasa Latin zaman Rom.',
      by: 'Mball93, 2012 (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Latin_tablet_in_pompeii.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi Latin'
    },
    'people:arab': {
      src: '/assets/kembara/kaaba.webp',
      alt: 'Cetakan lama Kaabah dan Masjidil Haram, dengan kota Makkah di belakangnya',
      cap: 'Cetakan lama Kaabah dan Masjidil Haram, pusat sejarah dan ibadah di jantung Semenanjung Arab.',
      by: 'Cetakan batu, sekitar 1820',
      from: 'Wellcome Collection',
      url: 'https://wellcomecollection.org/works/s3a2wk69',
      pos: '50% 45%',
      kind: 'Cetakan sejarah'
    },
    'people:mesir': {
      src: '/assets/kembara/tab-garismasa.webp',
      alt: 'Foto arkib Piramid Besar dan Sphinx di Giza, 1858',
      cap: 'Piramid Besar dan Sphinx di Giza yang dirakam pada tahun 1858.',
      by: 'Francis Frith, 1858',
      from: 'The Metropolitan Museum of Art',
      url: 'https://www.metmuseum.org/art/collection/search/286141',
      pos: '50% 55%',
      kind: 'Foto arkib · 1858'
    },
    'people:parsi': {
      src: '/assets/card-media/img/people-parsi.webp',
      alt: 'Ukiran dinding istana Apadana di Persepolis',
      cap: 'Ukiran timbul di istana Apadana, Persepolis, pusat Empayar Parsi Akhamenia.',
      by: 'Pentocelo, 2007',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Persepolis_Apadana_ES_NP.jpg',
      pos: '50% 45%',
      kind: 'Seni bina purba'
    },
    'people:rom': {
      src: '/assets/card-media/img/people-rom.webp',
      alt: 'Foto arkib Colosseum di Rom pada tahun 1955',
      cap: 'Colosseum di Rom, salah satu monumen utama peninggalan Empayar Rom.',
      by: 'snelson951, 1955 (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:The_Colosseum_-_Flickr_-_snelson951.jpg',
      pos: '50% 45%',
      kind: 'Foto arkib · Monumen'
    },
    'people:kanaan': {
      src: '/assets/card-media/img/people-kanaan.webp',
      alt: 'Manik kaca Fenisia purba dari abad ke-6 hingga ke-4 SM',
      cap: 'Manik kaca perdagangan Fenisia (abad ke-6–4 SM), bukti kepakaran kraf dan pelayaran mereka di Laut Mediterranean.',
      by: 'Abad ke-6–4 SM',
      from: 'The Metropolitan Museum of Art (CC0)',
      url: 'https://commons.wikimedia.org/wiki/File:Glass_beads_MET_DP108751.jpg',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'people:melayu': {
      src: '/assets/card-media/img/people-melayu-masjid.webp',
      alt: 'Masjid Kampung Laut di Kelantan dengan bumbung tiga tingkat tradisional Melayu',
      cap: 'Masjid Kampung Laut, antara masjid kayu tradisional Melayu tertua yang masih wujud, menampilkan seni bina bumbung tiga tingkat Alam Melayu.',
      by: 'Wen Yin-Ping, 2011 (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Masjid_Kampung_Laut.JPG',
      pos: '50% 20%',
      kind: 'Seni bina Melayu'
    },
    'node:idris': {
      src: '/assets/card-media/img/idris-giza.webp',
      alt: 'Foto arkib pintu masuk Piramid Besar di Giza ketika matahari terbit',
      cap: 'Pemandangan arkib kawasan Piramid Besar di Mesir. Sesetengah tradisi sejarah mengaitkan zaman Idris a.s. dengan tamadun purba di Lembah Nil.',
      by: 'Imprimerie impériale',
      from: 'New York Public Library (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Pyramides_de_Memphis._Vue_de_l%27entr%C3%A9e_de_la_Grande_Pyramide,_prise_au_soleil_levant_(NYPL_b14212718-1268177).jpg',
      pos: '50% 50%',
      kind: 'Foto arkib · Lokasi'
    },
    'node:hud': {
      src: '/assets/card-media/img/hud-hadhramaut.webp',
      alt: 'Kota bertingkat tanah liat Shibam di Wadi Hadhramaut, Yaman',
      cap: 'Wadi Hadhramaut di Yaman. Wilayah al-Ahqaf di selatan Semenanjung Arab sering dikaitkan dengan kisah kaum ‘Ad dan Nabi Hud a.s.',
      by: 'Jialiang Gao (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Shibam_Wadi_Hadhramaut_Yemen.jpg',
      pos: '50% 50%',
      kind: 'Foto lokasi'
    },
    'node:salih': {
      src: '/assets/card-media/img/salih-hegra.webp',
      alt: 'Monumen batu Qasr al-Farid di al-Hijr (Mada’in Salih)',
      cap: 'Al-Hijr (Mada’in Salih / Hegra) di barat laut Semenanjung Arab. Kawasan ini dikaitkan dengan kaum Tsamud; monumen batu yang ada berasal daripada zaman Nabatea abad ke-1 M.',
      by: 'Richard Mortel (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Qasr_al-Farid,_Hegra_(Madain_Salih),_1st_cent._CE,_Saudi_Arabia_(8).jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'node:syuaib': {
      src: '/assets/card-media/img/syuaib-wadirum.webp',
      alt: 'Lembah gurun berbatu di Wadi Rum',
      cap: 'Landskap gurun berbatu berhampiran wilayah Madyan di utara Laut Merah, kawasan yang dikaitkan dengan dakwah Nabi Syuaib a.s.',
      by: 'Peter Chisholm (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Wadi_rum_desert.jpg',
      pos: '50% 50%',
      kind: 'Foto lokasi'
    },
    'node:ayyub': {
      src: '/assets/card-media/img/ayyub-dhofar.webp',
      alt: 'Banjaran pergunungan Dhofar di Salalah, Oman',
      cap: 'Pergunungan Dhofar di Salalah, Oman — salah satu wilayah yang dalam tradisi tempatan dikaitkan dengan kisah Nabi Ayyub a.s. (di samping riwayat lain di Hawran, Syria).',
      by: 'Juozas Šalna (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Ittin_Mountain_Road_in_Salalah,_Dhofar_Governorate,_Southern_Oman_(March_2014).jpg',
      pos: '50% 45%',
      kind: 'Foto lokasi'
    },
    'node:daud': {
      src: '/assets/card-media/img/daud-tower.webp',
      alt: 'Kubu dan Menara Daud di Kota Lama Baitulmaqdis, Palestin',
      cap: 'Kota Lama Baitulmaqdis dan Menara Daud di Palestin. Struktur kubu yang berdiri hari ini dibina pada era kemudian, bukan pada zaman Nabi Daud a.s.',
      by: 'Bukvoed (CC BY 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Jerusalem-Tower-of-David-V2-348.jpg',
      pos: '50% 45%',
      kind: 'Monumen / lokasi'
    },
    'node:ilyasa': {
      src: '/assets/card-media/img/ilyasa-jordan.webp',
      alt: 'Aliran Sungai Jordan di kawasan lembah yang menghijau',
      cap: 'Sungai Jordan di wilayah Syam, kawasan bersejarah yang dikaitkan dengan riwayat Nabi Ilyasa’ a.s.',
      by: 'Andrey Zharkikh (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Jordan_River_2015.08.22_-_andrey_zharkikh.jpg',
      pos: '50% 50%',
      kind: 'Foto lokasi'
    },
    'node:zakaria': {
      src: '/assets/card-media/img/zakaria-aleppo.webp',
      alt: 'Pemandangan halaman Masjid Agung Aleppo, Syria',
      cap: 'Masjid Agung Aleppo di Syria, yang dalam tradisi tempatan dikaitkan dengan makam Nabi Zakaria a.s. (bangunan masjid ini didirikan berabad-abad selepas zamannya).',
      by: 'Vyacheslav Argenberg (CC BY 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Aleppo,_Panoramic_view_2,_Aleppo,_Syria.jpg',
      pos: '50% 45%',
      kind: 'Monumen / lokasi'
    },
    'node:yahya': {
      src: '/assets/card-media/img/yahya-damascus.webp',
      alt: 'Halaman dan seni bina Masjid Umawi di Damsyik, Syria',
      cap: 'Masjid Umawi di Damsyik, Syria, yang menempatkan maqam yang dalam tradisi tempatan dikaitkan dengan Nabi Yahya a.s. (didirikan pada era Umawi).',
      by: 'Bernard Gagnon (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Umayyad_Mosque,_Damascus.jpg',
      pos: '50% 45%',
      kind: 'Monumen / lokasi'
    },
    'lang:hebrew': {
      src: '/assets/card-media/img/lang-hebrew.webp',
      alt: 'Helaian Skrol Yesaya Besar bertulisan Ibrani Klasik',
      cap: 'Skrol Yesaya Besar (Dead Sea Scrolls, sekitar abad ke-2 SM), antara manuskrip terawal bahasa Ibrani Klasik yang masih terpelihara.',
      by: 'Ardon Bar Hama (foto)',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll_Ch53.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip kuno'
    },
    'lang:mesirpurba': {
      src: '/assets/card-media/img/lang-mesirpurba.webp',
      alt: 'Inskripsi hieroglif bahasa Mesir Purba pada tiang dan dinding Kuil Karnak',
      cap: 'Ukiran hieroglif bahasa Mesir Purba di Kuil Karnak, Mesir, salah satu sistem tulisan terawal dalam sejarah manusia.',
      by: 'Silar (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:02010_05758_Karnak_temple_of_Amun-Ra.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi hieroglif'
    },
    'lang:cinakuno': {
      src: '/assets/card-media/img/lang-cinakuno.webp',
      alt: 'Tulang orakel Dinasti Shang dengan ukiran aksara Cina terawal',
      cap: 'Tulang orakel Dinasti Shang, bukti bertulis terawal bahasa Cina Kuno yang digunakan untuk catatan ramalan dan istana.',
      by: 'Gary Lee Todd (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Shang_Ox_Bone_Oracle_Bone_01.jpg',
      pos: '50% 45%',
      kind: 'Artifak tulisan kuno'
    },
    'lang:phoenician': {
      src: '/assets/card-media/img/lang-phoenician.webp',
      alt: 'Foto arkib Sarkofagus Ahiram dari Byblos',
      cap: 'Sarkofagus Ahiram dari Byblos (Lubnan), yang memuatkan antara inskripsi terawal bahasa dan abjad Funisia.',
      by: 'Matson Photo Service, 1936',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Ahiram_sarcophag_from_Biblos_XIII-XBC.jpg',
      pos: '50% 45%',
      kind: 'Artifak arkeologi'
    },
    'lang:syriac': {
      src: '/assets/card-media/img/lang-syriac.webp',
      alt: 'Helaian manuskrip liturgi bahasa Suryani abad ke-11',
      cap: 'Manuskrip liturgi bahasa Suryani dari abad ke-11 M, variasi bahasa Aram yang menjadi bahasa ilmu dan ibadat utama di Timur Tengah.',
      by: 'Manuskrip abad ke-11',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Syriac_manuscript_11_century_liturgy_-_1.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'people:sumeria': {
      src: '/assets/card-media/img/people-sumeria.webp',
      alt: 'Ziggurat Ur di Iraq selatan',
      cap: 'Ziggurat Ur di Iraq selatan, monumen batu bata utama peninggalan peradaban Sumeria (sekitar abad ke-21 SM).',
      by: 'Tla2006',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Ziggarat_of_Ur_001.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'people:assyria': {
      src: '/assets/card-media/img/people-assyria.webp',
      alt: 'Patung batu Lamassu berkepala manusia dan bersayap dari Assyria',
      cap: 'Lamassu (lembu bersayap berkepala manusia) dari istana raja Assyria di Nimrud, sekitar 883–859 SM.',
      by: 'The Metropolitan Museum of Art (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Human-headed_winged_bull_(lamassu)_MET_DT879.jpg',
      pos: '50% 35%',
      kind: 'Artifak muzium'
    },
    'people:yunani': {
      src: '/assets/card-media/img/people-yunani.webp',
      alt: 'Bahagian hadapan Parthenon di bukit Akropolis, Athens',
      cap: 'Parthenon di Akropolis, Athens, salah satu mercu tanda utama peninggalan peradaban Yunani purba.',
      by: 'Jebulon (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Restoration_work_Parthenon_facade_Acropolis_Athens_Greece.jpg',
      pos: '50% 45%',
      kind: 'Seni bina purba'
    },
    'people:jawa': {
      src: '/assets/card-media/img/people-jawa.webp',
      alt: 'Deretan stupa batu di Candi Borobudur, Jawa Tengah',
      cap: 'Candi Borobudur di Jawa Tengah, monumen bersejarah abad ke-8–9 M peninggalan tamadun awal masyarakat Jawa.',
      by: 'Uwe Aranas (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Borobudur-Temple-Park_Indonesia_Stupas-of-Borobudur-01.jpg',
      pos: '50% 45%',
      kind: 'Monumen sejarah'
    },
    'people:israel': {
      src: '/assets/card-media/img/people-israel.webp',
      alt: 'Foto arkib Tembok Barat di Baitulmaqdis, Palestin pada tahun 1870-an',
      cap: 'Foto arkib Tembok Barat di Kota Lama Baitulmaqdis, Palestin pada era 1870-an.',
      by: 'Félix Bonfils, 1870-an',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Jews_at_Western_Wall_by_Felix_Bonfils,_1870s.jpg',
      pos: '50% 45%',
      kind: 'Foto arkib · 1870-an'
    },
    'node:zulkifli': {
      src: '/assets/card-media/img/zulkifli-euphrates.webp',
      alt: 'Pemandangan Sungai Furat di Iraq',
      cap: 'Lembah Sungai Furat di Iraq. Pekan al-Kifl di tepi cabang sungai ini sering dikaitkan dalam tradisi tempatan dengan makam Nabi Zulkifli a.s.',
      by: 'Jayel Aheram (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:The_Euphrates_River-Iraq.jpg',
      pos: '50% 55%',
      kind: 'Foto lokasi'
    },
    'lang:parsikuno': {
      src: '/assets/card-media/img/lang-parsikuno.webp',
      alt: 'Ukiran timbul dan inskripsi Behistun di Iran',
      cap: 'Inskripsi Behistun peninggalan Darius I (sekitar 520 SM), kunci pentafsiran tulisan paku bahasa Parsi Kuno.',
      by: 'Domain awam',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Behistun_inscription_reliefs.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    },
    'lang:turkikuno': {
      src: '/assets/card-media/img/lang-turkikuno.webp',
      alt: 'Tugu batu bersurat Bilge Khagan di Lembah Orkhon, Mongolia',
      cap: 'Inskripsi Bilge Khagan di Lembah Orkhon (abad ke-8 M), antara bukti bertulis terawal bahasa Turki Kuno.',
      by: 'Betta27',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Bilge_Khagan_monument_Mongolia.JPG',
      pos: '50% 45%',
      kind: 'Batu bersurat'
    },
    'lang:kawi': {
      src: '/assets/card-media/img/lang-kawi.webp',
      alt: 'Helaian manuskrip Jawa Serat Rama Keling tahun 1814',
      cap: 'Manuskrip klasik Jawa Serat Rama Keling (1814 M), kesinambungan tradisi sastera Jawa Kuno (Kawi).',
      by: 'Ms Sarah Welch (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:1814_CE_Ramayana_manuscript,_Serat_Rama_Keling,_Javanese_version.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'lang:geez': {
      src: '/assets/card-media/img/lang-geez.webp',
      alt: 'Manuskrip kitab berbahasa Ge‘ez dari Habsyah',
      cap: 'Manuskrip kitab klasik dalam bahasa Ge‘ez, bahasa liturgi dan sastera purba Kerajaan Aksum dan Habsyah.',
      by: 'Maximilian775 (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Ethiopian_Coptic_Bible_Manuscript_at_the_Museum_of_Catholic_Art_and_History_(Columbus,_Ohio).jpg',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'people:han': {
      src: '/assets/card-media/img/people-han.webp',
      alt: 'Barisan patung Tentera Terracotta di Xi’an, China',
      cap: 'Tentera Terracotta di Xi’an (sekitar abad ke-3 SM), tinggalan era awal penyatuan peradaban Cina / Huaxia-Han.',
      by: 'xiquinhosilva (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Terracotta_Army_(54082561381).jpg',
      pos: '50% 40%',
      kind: 'Tapak arkeologi'
    },
    'people:turk': {
      src: '/assets/card-media/img/people-turk.webp',
      alt: 'Seni bina Masjid Selimiye di Edirne, Turki',
      cap: 'Masjid Selimiye di Edirne, karya puncak seni bina Turki Uthmaniyah yang disiapkan pada tahun 1575.',
      by: 'BuhaM (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Selimiye_Mosque_in_Edirne_01.jpg',
      pos: '50% 40%',
      kind: 'Monumen sejarah'
    },
    'people:aksum': {
      src: '/assets/card-media/img/people-aksum.webp',
      alt: 'Tugu batu tinggi (stelae) di Aksum, Habsyah',
      cap: 'Tugu batu (stelae) di Aksum, Habsyah — mercu tanda Kerajaan Aksum yang makmur di laluan perdagangan Laut Merah.',
      by: 'Katie Hunt (CC BY 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Axum_stelae_(5498491357).jpg',
      pos: '50% 40%',
      kind: 'Tapak arkeologi'
    },
    'people:kush': {
      src: '/assets/card-media/img/people-kush.webp',
      alt: 'Piramid purba Meroe di padang pasir Sudan',
      cap: 'Piramid Meroe di Sudan, peninggalan utama Kerajaan Kush (Nubia) di sepanjang Sungai Nil.',
      by: 'Fabrizio Demartis (CC BY-SA 2.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Sudan_Meroe_Pyramids_30sep2005.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'people:amazigh': {
      src: '/assets/card-media/img/people-amazigh.webp',
      alt: 'Kubu tanah liat Aït Benhaddou di pergunungan Maghribi',
      cap: 'Ksar Aït Benhaddou di Maghribi, contoh seni bina tanah liat tradisi masyarakat Amazigh (Berber) di laluan kafilah Sahara.',
      by: 'Petar Milošević (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Ksar_A%C3%AFt_Benhaddou,_Marocco_(%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8,_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93).jpg',
      pos: '50% 45%',
      kind: 'Seni bina tradisi'
    },
    'people:aram': {
      src: '/assets/card-media/img/people-aram.webp',
      alt: 'Deretan tiang purba di Tadmur (Palmyra), Syria',
      cap: 'Deretan tiang utama di Tadmur (Palmyra), Syria, kota perdagangan bersejarah di wilayah Aram purba.',
      by: 'Bernard Gagnon (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Palmyra_-_Decumanus_Maximus.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'node:ilyasnabi': {
      src: '/assets/card-media/img/ilyas-carmel.webp',
      alt: 'Foto arkib banjaran Gunung Karmel pada tahun 1894',
      cap: 'Gunung Karmel (foto arkib 1894), lokasi bersejarah yang dikaitkan dengan kisah Nabi Ilyas a.s. dalam tradisi samawi.',
      by: 'Foto arkib, 1894',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Mount-carmel-1894.jpg',
      pos: '50% 45%',
      kind: 'Foto arkib · 1894'
    },
    'lang:sanskritklasik': {
      src: '/assets/card-media/img/lang-sanskritklasik.webp',
      alt: 'Helaian manuskrip bahasa Sanskrit bertulisan Devanagari',
      cap: 'Folio manuskrip Sanskrit (Bhedhidikara Tika Vastusastra) dalam aksara Devanagari, salah satu bahasa ilmu dan sastera klasik Asia Selatan.',
      by: 'Ms Sarah Welch (CC0 / PD-Art)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:A_folio_from_Bhedhidikara_Tika_Vastusastra_manuscript,_Sanskrit_language,_Devanagari_script.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip arkib'
    },
    'lang:tamilkuno': {
      src: '/assets/card-media/img/lang-tamilkuno.webp',
      alt: 'Inskripsi Tamil-Brahmi di Muzium Ekskavasi Pattanam',
      cap: 'Inskripsi skrip Tamil-Brahmi dari tapak ekskavasi Pattanam, bukti awal tradisi bertulis bahasa Tamil Kuno.',
      by: 'Vinayaraj (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Tamil-Brahmi_Inscription,_Pattanam_excavation_museum,_Kottappuram,_Kodungallur_(cropped).jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    },
    'people:hitti': {
      src: '/assets/card-media/img/people-hitti.webp',
      alt: 'Pintu Gerbang Singa di kota purba Hattusa, Turki',
      cap: 'Pintu Gerbang Singa di Hattusa (abad ke-13 SM), ibu kota Empayar Hitti di Anatolia tengah.',
      by: 'Murat Özsoy (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Lion_Gate,_Hattusa,_Bo%C4%9Fazkale,_%C3%87orum,_Turkey_01.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'lang:arablama': {
      src: '/assets/card-media/img/lang-arablama.webp',
      alt: 'Epitaf an-Namara (328 M) dalam bahasa Arab bertulisan Nabati',
      cap: 'Epitaf an-Namara (328 M) — antara inskripsi bahasa Arab terawal yang ditulis dalam aksara Nabati, kini di Muzium Louvre (AO 4083).',
      by: 'Marie-Lan Nguyen · Muzium Louvre',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Epitaph_Imru-l-Qays_Louvre_AO4083.jpg',
      pos: '50% 48%',
      kind: 'Inskripsi kuno'
    },
    'lang:sayhadic': {
      src: '/assets/card-media/img/lang-sayhadic.webp',
      alt: 'Inskripsi batu Sabaean dalam aksara Musnad dari Arab Selatan',
      cap: 'Serpihan inskripsi Sabaean (Arab Selatan Lama) abad ke-1 M dalam aksara Musnad, kini di Muzium Louvre (AO 7359).',
      by: 'Muzium Louvre, AO 7359',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Inscription_Saadil_Louvre_AO7359.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi Musnad'
    },
    'lang:libyalama': {
      src: '/assets/card-media/img/lang-libyalama.webp',
      alt: 'Makam Libyco-Punic di Dougga, Tunisia',
      cap: 'Makam Libyco-Punic di Dougga, Tunisia — lokasi penemuan inskripsi dwibahasa yang menjadi kunci pentafsiran abjad Libya Purba.',
      by: 'IssamBarhoumi (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Libyco-Punic_Mausoleum-_Dougga.jpg',
      pos: '50% 45%',
      kind: 'Tapak arkeologi'
    },
    'lang:samaria': {
      src: '/assets/card-media/img/lang-samaria.webp',
      alt: 'Inskripsi batu Samaria sembilan baris dari Nablus, Palestin',
      cap: 'Inskripsi Samaria abad ke-13 M dari Nablus, Palestin, kini disimpan di Muzium British.',
      by: 'Osama Shukir Muhammed Amin (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Samaritan_Inscription_containing_portion_of_the_Bible_in_nine_lines_of_Hebrew_text,_currently_housed_in_the_British_Museum.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    },
    'lang:aramaic': {
      src: '/assets/card-media/img/lang-aramaic.webp',
      alt: 'Mangkuk tanah liat berinskripsi bahasa Aram',
      cap: 'Mangkuk tanah liat berinskripsi bahasa Aram dalam koleksi The Metropolitan Museum of Art.',
      by: 'The Metropolitan Museum of Art (CC0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Incantation_bowl_with_Aramaic_inscription_MET_ME86_11_259.jpg',
      pos: '50% 50%',
      kind: 'Artifak muzium'
    },
    'lang:modhebrew': {
      src: '/assets/card-media/img/lang-modhebrew.webp',
      alt: 'Helaian manuskrip Ibrani A.37',
      cap: 'Manuskrip Ibrani A.37 daripada koleksi Wellcome Collection yang memperlihatkan tradisi tulisan Ibrani segi empat.',
      by: 'Wellcome Collection (CC BY 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Hebrew_manuscript_A.37_Wellcome_L0063627.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip Ibrani'
    },
    'lang:amharic': {
      src: '/assets/card-media/img/lang-amharic.webp',
      alt: 'Kitab dalam tulisan Fidel Ge‘ez di Aksum, Ethiopia',
      cap: 'Tradisi manuskrip dalam tulisan Fidel Ge‘ez di Aksum, Ethiopia, aksara yang sama digunakan oleh bahasa Amhara.',
      by: 'Charliefleurene (CC BY 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Ethiopia_Aksum_MonksPresentingTheBible.JPG',
      pos: '50% 40%',
      kind: 'Manuskrip Ge‘ez'
    },
    'lang:turoyo': {
      src: '/assets/card-media/img/lang-turoyo.webp',
      alt: 'Batu berinskripsi Suryani di Arkah, Tur Abdin',
      cap: 'Batu berinskripsi Suryani di Arkah, wilayah Tur Abdin yang menjadi tanah asal komuniti penutur bahasa Turoyo.',
      by: 'Athra Kado (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Assyrian_slab_in_Arkah,_Tur_Abdin_(%DC%90%DC%9D%DC%A9%DC%AA%DC%AC%DC%90_%DC%95%DC%92%DC%9D%DC%AC_%DC%A1%DC%A0%DC%9F%DC%90_%DC%A2%DC%9D%DC%9A%DC%90).jpg',
      pos: '50% 45%',
      kind: 'Inskripsi Suryani'
    },
    'lang:bamum': {
      src: '/assets/card-media/img/lang-bamum.webp',
      alt: 'Contoh teks skrip Bamum a-ka-u-ku tahun 1910',
      cap: 'Teks skrip a-ka-u-ku (1910) yang diasaskan daripada sistem tulisan Bamum ciptaan Sultan Ibrahim Njoya.',
      by: 'Arkib 1910',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Shumom-text.jpg',
      pos: '50% 35%',
      kind: 'Arkib tulisan'
    },
    'lang:malta': {
      src: '/assets/card-media/img/lang-malta.webp',
      alt: 'Basilika San Jorge di Victoria, pulau Gozo, Malta',
      cap: 'Basilika San Jorge di Gozo, Malta — kawasan utama penutur bahasa Malta, satu-satunya bahasa Semitik yang ditulis dalam abjad Latin secara rasmi.',
      by: 'Diego Delso (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_San_Jorge,_Victoria,_isla_de_Gozo,_Malta,_2021-08-22,_DD_11-13_HDR.jpg',
      pos: '50% 45%',
      kind: 'Seni bina lokasi'
    },
    'lang:hausa': {
      src: '/assets/card-media/img/lang-hausa.webp',
      alt: 'Seni bina tradisional Hausa di Kano, Nigeria',
      cap: 'Seni bina tradisional Hausa di Kano, Nigeria — pusat bersejarah masyarakat penutur bahasa Hausa.',
      by: 'Anasskoko (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Hausa_Building_in_Kano_04.jpg',
      pos: '50% 45%',
      kind: 'Seni bina lokasi'
    },
    'lang:ana': {
      src: '/assets/card-media/img/lang-ana.webp',
      alt: 'Ukiran unta dan inskripsi Safaitik di atas batu basalt dari Jordan',
      cap: 'Ukiran padang pasir dan inskripsi Safaitik (abad ke-1 SM hingga ke-4 M) dari Jordan, kini disimpan di Muzium Jordan.',
      by: 'Osama Shukir Muhammed Amin (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Desert_Drawing_and_Safaitic_Inscription_from_Jordan,_1st_century_BCE_to_4th_century_CE._Jordan_Museum.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    },
    'lang:aramimperial': {
      src: '/assets/card-media/img/lang-aramimperial.webp',
      alt: 'Papirus bahasa Aram dari Elephantine bertarikh 402 SM',
      cap: 'Papirus Elephantine dalam bahasa Aram Imperial bertarikh 10 Mac 402 SM (dokumen Ananiah dan Yehoishema), koleksi Muzium Brooklyn.',
      by: 'Muzium Brooklyn · Charles Edwin Wilbour',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Ananiah_Gives_Yehoishema_a_House,_Marh_10,_402_B.C.E,_47.218.88.jpg',
      pos: '50% 45%',
      kind: 'Papirus kuno'
    },
    'lang:qibti': {
      src: '/assets/card-media/img/lang-qibti.webp',
      alt: 'Inskripsi liturgi bahasa Qibti dari Mesir Hulu',
      cap: 'Inskripsi liturgi bahasa Qibti abad ke-5 hingga ke-6 M dari Mesir Hulu, kini dalam koleksi Muzium Vatican.',
      by: 'Infinitebistromathics · Muzium Vatican',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Coptic_liturgic_inscription.JPG',
      pos: '50% 45%',
      kind: 'Inskripsi liturgi'
    },
    'lang:saba': {
      src: '/assets/card-media/img/lang-saba.webp',
      alt: 'Blok batu berinskripsi bahasa Saba dari Arab Selatan',
      cap: 'Blok batu berinskripsi bahasa Saba abad ke-5 M dari Arab Selatan dalam koleksi Louvre Abu Dhabi.',
      by: 'Francesco Bini (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Arabia_meridionale,_blocco_con_iscrizione_sabea,_V_secolo.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    },
    'lang:eblaite': {
      src: '/assets/card-media/img/lang-eblaite.webp',
      alt: 'Acuan tablet tanah liat bertulisan paku dari arkib Ebla',
      cap: 'Acuan tablet tanah liat bertulisan paku daripada arkib istana diraja Ebla (Tell Mardikh, Syria), dipamerkan di Museo d’Arte Orientale, Rom.',
      by: 'Davide Mauro (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Calco_di_tavoletta_in_terracotta_da_Ebla_-_Museo_d%27Arte_Orientale_Roma.jpg',
      pos: '50% 45%',
      kind: 'Tablet tulisan paku'
    },
    'lang:punik': {
      src: '/assets/card-media/img/lang-punik.webp',
      alt: 'Inskripsi dwibahasa Latin dan Neo-Punik di teater Leptis Magna, Libya',
      cap: 'Gerbang berinskripsi dwibahasa Latin dan Neo-Punik (sekitar 1–2 M) di teater purba Leptis Magna, Libya.',
      by: 'Papageizichta (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Inscription_Theatre_Leptis_Magna_Libya.JPG',
      pos: '50% 48%',
      kind: 'Inskripsi kuno'
    },
    'lang:aramlama': {
      src: '/assets/card-media/img/lang-aramlama.webp',
      alt: 'Plat inskripsi batu bersurat Sefire dalam bahasa Aram Lama',
      cap: 'Dokumentasi plat inskripsi batu bersurat Sefire dalam bahasa Aram Lama dari utara Syria (terbitan Sébastien Ronzevalle).',
      by: 'Sébastien Ronzevalle',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:Ronzevalle%27s_publication_of_the_Sefire_steles_-_Plate_XLI.jpg',
      pos: '50% 50%',
      kind: 'Arkib inskripsi'
    },
    'lang:elam': {
      src: '/assets/card-media/img/lang-elam.webp',
      alt: 'Tablet tulisan paku dalam bahasa Elam dari zaman Achaemenid',
      cap: 'Tablet berinskripsi tulisan paku dalam bahasa Elam daripada zaman Achaemenid (559–331 SM), koleksi MARQ.',
      by: 'Dorieo (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Tablilla_con_inscripci%C3%B3n_cuneiforme_en_lengua_elamita._Per%C3%ADodo_aquem%C3%A9nida_(559-331_a._C.)_-_MARQ.jpg',
      pos: '50% 50%',
      kind: 'Tablet tulisan paku'
    },
    'lang:nubialama': {
      src: '/assets/card-media/img/lang-nubialama.webp',
      alt: 'Helaian manuskrip perkamen dalam bahasa Nubia Lama dari Qasr Ibrim',
      cap: 'Helaian perkamen kitab abad ke-9 hingga ke-10 M dalam bahasa Nubia Lama dari Qasr Ibrim, kini di Muzium British (EA 71305).',
      by: 'Osama Shukir Muhammed Amin (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Parchment_page_of_a_book,_Liber_Institionis_Michaelis_Archangeli,_written_in_Old_Nubian._9th-10_century_CE._From_Qasr_Ibrahim,_Egypt._British_Museum._EA_71305.jpg',
      pos: '50% 45%',
      kind: 'Manuskrip kuno'
    },
    'lang:karakhanid': {
      src: '/assets/card-media/img/lang-karakhanid.webp',
      alt: 'Peta dunia Mahmud al-Kashgari dalam kitab Diwan Lughat al-Turk',
      cap: 'Peta dunia Mahmud al-Kashgari dalam manuskrip Diwan Lughat al-Turk (abad ke-11 M), antara karya agung zaman Turki Karakhanid.',
      by: 'Mahmud al-Kashgari (salinan abad ke-13 M)',
      from: 'Wikimedia Commons (Domain awam)',
      url: 'https://commons.wikimedia.org/wiki/File:D%C4%ABw%C4%81n_Lugh%C4%81t_al-Turk_(original).jpg',
      pos: '50% 48%',
      kind: 'Manuskrip sejarah'
    },
    'lang:melayuklasik': {
      src: '/assets/card-media/img/lang-melayuklasik.webp',
      alt: 'Batu Bersurat Terengganu sisi A bertulisan Jawi',
      cap: 'Batu Bersurat Terengganu (sisi A, bertarikh 702 H / 1303 M) — bukti terawal tulisan Jawi di Alam Melayu.',
      by: 'Meursault2004 (CC BY-SA 3.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Pr_Trengganu_A.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi Jawi'
    },
    'lang:georgiakuno': {
      src: '/assets/card-media/img/lang-georgiakuno.webp',
      alt: 'Inskripsi batu awal bahasa Georgia di basilika Bolnisi Sioni',
      cap: 'Inskripsi batu awal bahasa Georgia Kuno dalam aksara Asomtavruli di basilika Bolnisi Sioni (478–493 M), Georgia.',
      by: 'Oleg Moro (CC BY-SA 4.0)',
      from: 'Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Bolnisi.Georgian_Orthodox_basilica_(478%E2%80%93493).Early_inscription.jpg',
      pos: '50% 45%',
      kind: 'Inskripsi kuno'
    }
  };

  function get(type, id) {
    return DATA[type + ':' + id] || null;
  }

  function banner(type, id, opts) {
    const m = get(type, id);
    if (!m) return '';
    const key = type + ':' + id;
    const compact = !!(opts && opts.compact);
    const credit = `${m.by} · ${m.from}`;
    return `<div class="cm-wrap">
      <div class="cm-banner${compact ? ' cm-compact' : ''}" data-cm-key="${esc(key)}" role="button" tabindex="0" aria-label="Besarkan gambar: ${esc(m.alt)}">
        <img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async" style="object-position:${esc(m.pos || '50% 50%')}">
        <span class="cm-shade" aria-hidden="true"></span>
        ${m.kind && !compact ? `<span class="cm-kind">${esc(m.kind)}</span>` : ''}
        <a class="cm-credit" href="${esc(m.url)}" target="_blank" rel="noopener" title="Sumber asal: ${esc(credit)}">${esc(credit)}</a>
      </div>
      ${!compact && m.cap ? `<p class="cm-cap">${esc(m.cap)}</p>` : ''}
    </div>`;
  }

  function scriptBanner(native, label) {
    if (!native) return '';
    return `<div class="cm-script">
      <div class="cm-script-glyph" dir="auto">${esc(native)}</div>
      <div class="cm-script-lbl">${esc(label || 'Aksara asli')}</div>
    </div>`;
  }

  let lbEl = null;
  function ensureLightbox() {
    if (lbEl) return lbEl;
    lbEl = document.createElement('div');
    lbEl.className = 'cm-lb';
    lbEl.hidden = true;
    lbEl.setAttribute('role', 'dialog');
    lbEl.setAttribute('aria-modal', 'true');
    lbEl.setAttribute('aria-label', 'Paparan gambar penuh');
    lbEl.innerHTML = `<div class="cm-lb-in">
      <div class="cm-lb-top"><button type="button" class="cm-lb-close" id="cmLbClose">Tutup ✕</button></div>
      <div class="cm-lb-shot"><img id="cmLbImg" src="" alt=""></div>
      <div class="cm-lb-meta"><span id="cmLbCap"></span><a id="cmLbSrc" href="#" target="_blank" rel="noopener"></a></div>
    </div>`;
    document.body.appendChild(lbEl);
    const close = () => { lbEl.hidden = true; };
    lbEl.addEventListener('click', e => { if (e.target === lbEl) close(); });
    lbEl.querySelector('#cmLbClose').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lbEl && !lbEl.hidden) close(); });
    return lbEl;
  }

  function openLightbox(key) {
    const m = DATA[key];
    if (!m) return;
    const el = ensureLightbox();
    el.querySelector('#cmLbImg').src = m.src;
    el.querySelector('#cmLbImg').alt = m.alt;
    el.querySelector('#cmLbCap').textContent = m.cap || '';
    const srcA = el.querySelector('#cmLbSrc');
    srcA.textContent = `${m.by} · ${m.from} ↗`;
    srcA.href = m.url;
    el.hidden = false;
  }

  function wire(root) {
    if (!root) return;
    root.querySelectorAll('.cm-banner[data-cm-key]').forEach(el => {
      if (el.dataset.cmBound) return;
      el.dataset.cmBound = '1';
      el.addEventListener('click', e => {
        if (e.target.closest('a.cm-credit')) return;
        openLightbox(el.dataset.cmKey);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(el.dataset.cmKey);
        }
      });
    });
  }

  return { DATA, get, banner, scriptBanner, wire, openLightbox };
})();
