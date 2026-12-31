// Kembara: guided journeys told in chapters, step by step. Used by index.html (home page card and the #bab-… addresses).
// Order in this file: chapter 1 and shared data, the five journeys, the menu of doors, chapters 2 to 7, then the code that draws and moves.
// To add a chapter: push it to JOURNEYS, mark it ready in SERIES, and check every fact first (_rulebook/).
window.Kembara=(()=>{
// The story, separate from the code, so that another journey can be added as another object like this one.
// Source kinds: q = Quran, h = hadith or history, t = narration, genealogy books or the Bible.
const PLACES={
  sripada:{n:'Puncak Adam',sub:'Sri Lanka',iso:'144',lat:6.809,lon:80.499,side:'l',info:'Riwayat menyebut Adam a.s. diturunkan di sebuah gunung di Hind. Al-Qurtubi menamakan tempat itu Sarandib, dan tradisi mengaitkannya dengan Puncak Adam.'},
  jeddah:{n:'Jeddah',sub:'Arab Saudi',iso:'682',lat:21.543,lon:39.173,side:'l',info:'Hawa diturunkan di Jeddah, menurut riwayat Hisyam ibn al-Kalbi daripada Ibn ‘Abbas.'},
  arafah:{n:'Arafah',sub:'dekat Makkah',iso:'682',lat:21.355,lon:39.984,side:'r',info:'Adam a.s. dan Hawa bertemu di Arafah, menurut riwayat.'},
  judi:{n:'Gunung Judi',sub:'Cudi Dağı, Turki',iso:'792',lat:37.37,lon:42.34,side:'l',info:'Al-Quran menyebut bahtera berhenti di atas Judi (QS Hud 11:44). Tradisi Suryani, Armenia dan Islam mengaitkannya dengan gunung berhampiran Cizre ini.'},
  ararat:{n:'Gunung Ararat',sub:'Ağrı Dağı, Turki',iso:'792',lat:39.7,lon:44.3,side:'r',info:'Kitab Kejadian 8:4 menyebut “pergunungan Ararat”. Tradisi Kristian kemudian mengaitkannya dengan gunung ini.'}
};

const FIGS={
  adam:{n:'Adam',ar:'آدم',sub:'Nabi',src:'q',info:'Manusia pertama dan khalifah di bumi.'},
  hawa:{n:'Hawa',ar:'حواء',sub:'Isteri Adam',src:'h',info:'Al-Quran menyebutnya sebagai isteri Adam a.s. tanpa nama. Nama Hawa disebut dalam hadis.'},
  qabil:{n:'Qabil',ar:'قابيل',sub:'Anak Adam',src:'t',dash:1,info:'Nama ini daripada riwayat dan Kitab Kejadian, bukan daripada al-Quran.'},
  habil:{n:'Habil',ar:'هابيل',sub:'Anak Adam',src:'t',dash:1,info:'Korbannya diterima. Nama ini daripada riwayat dan Kitab Kejadian; tiada keturunannya direkodkan.'},
  syith:{n:'Syith',ar:'شيث',sub:'Generasi 2',src:'t',info:'Lahir selepas kematian Habil. Ramai sejarawan menganggapnya nabi, tetapi sanad riwayat tentang suhufnya dipertikaikan.'},
  anusy:{n:'Anusy',ar:'أنوش',sub:'Generasi 3',src:'t',info:'Kitab Kejadian mencatat bahawa pada zamannya manusia mula menyeru nama Tuhan (4:26).'},
  qinan:{n:'Qinan',ar:'قينان',sub:'Generasi 4',src:'t',info:'Dikenali terutamanya melalui salasilah.'},
  mahlail:{n:'Mahlail',ar:'مهلائيل',sub:'Generasi 5',src:'t',info:'Dikenali terutamanya melalui salasilah. At-Tabari menukil dakwaan ahli nasab Parsi yang menyamakannya dengan raja Oshahanj.'},
  yarid:{n:'Yarid',ar:'يارد',sub:'Generasi 6',src:'t',info:'Bapa kepada tokoh yang disebut Henokh dalam Kitab Kejadian.'},
  idris:{n:'Idris',ar:'إدريس',sub:'Nabi',src:'q'},
  mattusyalakh:{n:'Mattusyalakh',ar:'متوشلخ',sub:'Generasi 8',src:'t'},
  lamik:{n:'Lamik',ar:'لمك',sub:'Generasi 9',src:'t'},
  nuh:{n:'Nuh',ar:'نوح',sub:'Nabi',src:'q',info:'Rasul Ulul Azmi. Surah ke-71 dinamakan sempena baginda.'},
  sam:{n:'Sam',ar:'سام',sub:'Anak Nuh',src:'t',info:'Leluhur bangsa Arab, Ibrani, Aram dan Asyur menurut Kitab Kejadian 10, yang turut dinukil sejarawan Muslim. Salasilah Ibrahim a.s. bersambung melalui cabang ini.'},
  ham:{n:'Ham',ar:'حام',sub:'Anak Nuh',src:'t',info:'Kitab Kejadian 10:6 menyenaraikan anak-anaknya: Kusy, Misraim, Put dan Kan‘an.'},
  yafith:{n:'Yafith',ar:'يافث',sub:'Anak Nuh',src:'t',info:'Sejarawan Muslim menukil tradisi bahawa Yafith leluhur bangsa-bangsa di utara dan timur.'},
  kanan:{n:'Kan‘an',ar:'كنعان',sub:'Tenggelam dalam banjir',src:'t',dash:1,info:'Al-Quran menceritakan anak Nuh a.s. yang enggan menaiki bahtera tanpa menyebut namanya. Nama Kan‘an, atau Yam, daripada riwayat. Berbeza daripada Kan‘an, anak Ham.'}
};

// The whole series. Chapters 3 and 7 both start at Ibrahim, because the line of descent forks there.
const SERIES={
  title:'Dari Adam ke Muhammad\u00a0ﷺ',
  lede:'Tujuh bab pendek tentang sebahagian para nabi, melalui kad, peta dan pokok. Anda boleh berhenti dan menyambungnya pada bila-bila masa.',
  chapters:[
    {t:'Dari Adam ke Nuh',d:'Manusia pertama, dua saudara, dan sebuah bahtera.',ready:true},
    {t:'Dari Nuh ke Ibrahim',d:'Selepas banjir, hingga nasab bercabang kepada Ismail dan Ishaq.',ready:true},
    {t:'Ishaq, Yaakub dan Yusuf',d:'Sebuah keluarga yang akhirnya berpindah ke Mesir.',ready:true},
    {t:'Musa dan Harun',d:'Keluar dari Mesir, dan Taurat diturunkan.',ready:true},
    {t:'Daud dan Sulaiman',d:'Kitab Zabur, dan kerajaan di Baitulmaqdis.',ready:true},
    {t:'Zakaria, Yahya dan Isa',d:'Para nabi terakhir daripada Bani Israil.',ready:true},
    {t:'Dari Ismail ke Muhammad\u00a0ﷺ',d:'Makkah, Quraisy, dan nabi penutup.',ready:true}
  ]
};

// One entry for each chapter that is ready, in order. Later chapters add themselves further down in this file.
const JOURNEYS=[{
  title:'Dari Adam ke Nuh',
  chapter:0, // index in SERIES.chapters
  line:['adam','syith','anusy','qinan','mahlail','yarid','idris','mattusyalakh','lamik','nuh'],
  end:{t:'Anda sudah menyusuri sepuluh generasi',p:'Dari Adam ke Nuh, menurut urutan Kitab Kejadian 5. Tekan mana-mana nama untuk membuka kadnya, atau teruskan sendiri dari Nuh a.s. dalam pokok.',go:'nuh'},
  stops:[
    {short:'Adam',stage:{k:'card',id:'adam',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Manusia bermula dengan Adam a.s.',
      p:['Allah memberitahu para malaikat bahawa seorang khalifah akan dijadikan di bumi. Adam a.s. diajar nama segala benda, sesuatu yang tidak diketahui oleh para malaikat.',
         'Syaitan menyebabkan baginda dan isterinya dikeluarkan dari syurga. Baginda menerima beberapa kalimah daripada Tuhannya, lalu taubatnya diterima. Dari sinilah salasilah manusia bermula.'],
      ay:{ar:'إِنِّي جَاعِلٌ فِي ٱلْأَرْضِ خَلِيفَةً',ms:'Sesungguhnya Aku hendak menjadikan seorang khalifah di bumi',ref:'QS al-Baqarah 2:30'},
      src:[['q','QS al-Baqarah 2:30–37']],
      views:[['Islam','Taubat Adam a.s. diterima, jadi tiada konsep dosa warisan.'],['Yahudi','Manusia pertama, dicipta menurut gambar Tuhan (Kejadian 1:27).'],['Kristian','Dalam tradisi Kristian Barat, dosanya diwarisi semua manusia (dosa asal). Isa a.s. disebut “Adam yang terakhir” (1 Korintus 15:45).']]},
    {short:'Turun ke bumi',card:'adam',stage:{k:'map',places:['sripada','jeddah','arafah'],arcs:[['sripada','arafah'],['jeddah','arafah']]},
      t:'Di manakah mereka turun?',
      p:['Al-Quran tidak menamakan tempatnya. Riwayat para sejarawan pula berbeza: Adam a.s. dikatakan turun di sebuah gunung di Hind, dan Hawa di Jeddah.',
         'Mereka dikatakan bertemu semula di Arafah.'],
      pic:{src:'peak',w:646,h:453,alt:'Lukisan gunung tinggi berkabus di sebalik hutan',
        cap:'Puncak Adam di Sri Lanka, yang dikaitkan dengan riwayat turunnya Adam a.s.',by:'Nicholas Chevalier, 1870',from:'Te Papa Tongarewa',url:'https://collections.tepapa.govt.nz/object/40744'},
      warn:'Semua lokasi ini datang daripada riwayat, bukan nas yang sahih. Riwayat lain menyebut Dahna, antara Makkah dan Taif.',
      src:[['t','Ibn Sa‘d, at-Tabaqat al-Kubra (riwayat Hisyam ibn al-Kalbi daripada Ibn ‘Abbas)'],['t','al-Qurtubi, al-Jami‘ li-Ahkam al-Qur’an, tafsir QS al-Baqarah 2:36'],['t','Ibn Kathir, Tafsir al-Qur’an al-‘Azim, tafsir QS al-Baqarah 2:36']]},
    {short:'Dua saudara',card:'habil',stage:{k:'tree',rows:[['adam','hawa'],['qabil','habil','?']]},
      t:'Dua saudara, satu korban diterima',
      p:['Dua anak Adam a.s. mempersembahkan korban. Satu diterima, satu lagi tidak. Yang ditolak mengancam mahu membunuh saudaranya.',
         'Ancaman itu dilaksanakan. Kemudian seekor gagak mengorek tanah, menunjukkan kepadanya cara menimbus mayat saudaranya.'],
      ay:{ms:'Jika engkau hulurkan tanganmu kepadaku untuk membunuhku, aku tidak sekali-kali akan menghulurkan tanganku kepadamu untuk membunuhmu.',ref:'QS al-Ma’idah 5:28'},
      warn:'Al-Quran tidak menyebut nama mereka. Nama Habil dan Qabil datang daripada riwayat dan Kitab Kejadian 4.',
      src:[['q','QS al-Ma’idah 5:27–31'],['t','Kejadian 4:2–8']]},
    {short:'Syith',card:'syith',stage:{k:'tree',chain:['adam','syith','anusy','qinan','mahlail','yarid']},
      t:'Syith menyambung salasilah ke Nuh a.s.',
      p:['Kitab Kejadian menceritakan kelahiran seorang lagi anak Adam a.s. sebagai pengganti Habil. Namanya Syith, dan seluruh salasilah ke Nuh a.s. bersambung melaluinya.',
         'Selepasnya datang Anusy, Qinan, Mahlail dan Yarid. Kitab Kejadian hampir tidak menceritakan kisah mereka, hanya nama dan umur. Tekan setiap nama untuk melihat apa yang direkodkan.'],
      warn:'Urutan nama ini daripada Kitab Kejadian 5, bukan daripada al-Quran.',
      src:[['t','Kejadian 4:25, 5:3–20'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 1, hlm. 230']]},
    {short:'Idris',stage:{k:'card',id:'idris',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Seorang nabi yang diangkat ke tempat tinggi',
      p:['Al-Quran memperkenalkan Idris a.s. dengan ringkas: seorang yang amat benar, seorang nabi, dan antara orang yang sabar.',
         'Kitab Kejadian pula menceritakan Henokh, generasi ketujuh dari Adam a.s., yang “berjalan dengan Tuhan, lalu tiada lagi”. Ramai menyamakan kedua-duanya.'],
      ay:{ar:'وَرَفَعْنَٰهُ مَكَانًا عَلِيًّا',ms:'Dan Kami telah mengangkatnya ke tempat yang tinggi darjatnya.',ref:'QS Maryam 19:57'},
      warn:'Penyamaan Idris a.s. dengan Henokh ialah pendapat masyhur, bukan muktamad, dan kedudukan baginda dalam rantai ini bergantung pada pendapat itu. Ada yang berpendapat baginda hidup pada zaman Bani Israil.',
      src:[['q','QS Maryam 19:56–57'],['q','QS al-Anbiya’ 21:85'],['t','Kejadian 5:18–24']],
      views:[['Islam','Nabi yang diangkat ke tempat tinggi; kerap disamakan dengan Henokh (Akhnukh).'],['Yahudi','Henokh “berjalan dengan Tuhan, lalu tiada lagi”; tradisi kemudian menjadikannya tokoh mistik.'],['Kristian','Diangkat tanpa mengalami kematian (Ibrani 11:5).']]},
    {short:'Nuh',card:'nuh',stage:{k:'years',id:'nuh',n:950},
      t:'950 tahun bersama kaumnya. Yang beriman? Sedikit sahaja.',
      p:['Dua nama lagi, Mattusyalakh dan Lamik, lalu tibalah Nuh a.s. Baginda menyeru kaumnya siang dan malam. Mereka menyumbat telinga dengan jari dan berselubung dengan pakaian.',
         'Ketika baginda membina bahtera, setiap kumpulan yang lalu di situ mengejeknya.'],
      ay:{ar:'فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا',ms:'maka tinggalah ia dalam kalangan mereka selama sembilan ratus lima puluh tahun',ref:'QS al-‘Ankabut 29:14'},
      warn:'Dalam al-Quran, 950 tahun ialah tempoh bersama kaumnya. Dalam Kitab Kejadian 9:29, 950 tahun ialah umur penuhnya.',
      src:[['q','QS al-‘Ankabut 29:14'],['q','QS Nuh 71:5–7'],['q','QS Hud 11:38, 11:40'],['t','Kejadian 5:25–31, 9:29']]},
    {short:'Banjir',card:'nuh',stage:{k:'map',places:['judi','ararat'],arcs:[]},
      t:'“Wahai anakku, naiklah bersama-sama kami”',
      p:['Bahtera bergerak dalam ombak seperti gunung. Nuh a.s. memanggil anaknya, tetapi anak itu memilih untuk berlindung di sebuah gunung. Ombak memisahkan mereka berdua.',
         'Apabila air surut, bahtera berhenti di atas Judi.'],
      pic:{src:'ark',w:594,h:450,alt:'Ukiran sebuah bahtera di tengah laut bergelora',
        cap:'Bahtera dalam bayangan seorang pelukis Eropah. Rupa sebenarnya tidak diketahui.',by:'Jacques Callot, 1628',from:'National Gallery of Art',url:'https://www.nga.gov/artworks/36913-noahs-ark'},
      ay:{ar:'يَٰبُنَىَّ ٱرْكَب مَّعَنَا',ms:'Wahai anakku, naiklah bersama-sama kami',ref:'QS Hud 11:42'},
      warn:'Al-Quran tidak menyatakan di mana letaknya Judi. Kedua-dua pin mengikut tradisi, dan tiada bukti arkeologi bagi tapak bahtera.',
      src:[['q','QS Hud 11:42–44'],['t','Kejadian 8:4, 9:12–17'],['h','MacDonald, D., “The Flood: Mesopotamian Archaeological Evidence”, Creation/Evolution Journal 8(2), hlm. 15–20']],
      views:[['Islam','Banjir ialah hukuman ke atas kaum yang ingkar; anak baginda sendiri tenggelam.'],['Yahudi','Selepas banjir, Tuhan mengikat perjanjian yang ditandai pelangi.'],['Kristian','Bahtera menjadi lambang keselamatan dan pembaptisan (1 Petrus 3:20–21).'],['Akademik','Kisah banjir juga wujud dalam Epik Atrahasis dan Gilgamesh dari Mesopotamia; lapisan banjir yang ditemui di sana menunjukkan banjir setempat, bukan sejagat.']]},
    {short:'Cabang baharu',card:'nuh',stage:{k:'tree',rows:[['nuh'],['sam','ham','yafith','kanan']]},
      t:'Satu nasab bercabang semula',
      p:['Al-Quran menyebut zuriat Nuh a.s. sebagai mereka yang tinggal hidup. Kitab Kejadian dan sejarawan Muslim menamakan tiga anaknya: Sam, Ham dan Yafith.',
         'Melalui cabang Sam, salasilah ini bersambung kepada Ibrahim a.s. Tekan mana-mana nama untuk mengenalinya.'],
      ay:{ar:'وَجَعَلْنَا ذُرِّيَّتَهُۥ هُمُ ٱلْبَاقِينَ',ms:'Dan Kami jadikan zuriat keturunannya sahaja orang-orang yang tinggal hidup',ref:'QS as-Saffat 37:77'},
      warn:'Pembahagian bangsa kepada keturunan Sam, Ham dan Yafith ialah tradisi. Kajian genetik moden tidak menyokongnya secara literal.',
      src:[['q','QS as-Saffat 37:77'],['t','Kejadian 10–11'],['t','at-Tabari, Tarikh al-Rusul wa al-Muluk, jil. 1, hlm. 201–209']]}
  ]
}];

// The five journeys a visitor can choose from. The first is complete; the others are outlines for now.
// next = the journey that carries the story on (index in TRAILS).
const TRAILS=[
  {name:'Rantai Para Nabi',from:'Adam',to:'Muhammad\u00a0ﷺ',kind:'Kisah para nabi',lede:SERIES.lede,chapters:SERIES.chapters,next:1},
  {name:'Cahaya dari Hira’',from:'Makkah',to:'Zaman Kini',kind:'Kisah Islam',lede:'Bagaimana wahyu yang bermula di Makkah sampai ke seluruh dunia, termasuk pelabuhan-pelabuhan Melayu.',chapters:[
    {t:'Makkah dan Madinah',d:'Wahyu pertama, hijrah, dan sebuah masyarakat baharu.'},
    {t:'Empat khalifah',d:'Khulafa Rasyidin dan wilayah yang meluas.'},
    {t:'Damsyik, Baghdad, Kordoba',d:'Kota-kota khalifah dan zaman ilmu.'},
    {t:'Sampai ke Nusantara',d:'Pedagang, ulama dan kesultanan Melayu.'},
    {t:'Tiga empayar besar',d:'Uthmaniyah, Safawiyah dan Mughal.'},
    {t:'Zaman penjajahan',d:'Kuasa Eropah meluas, dan institusi khalifah dimansuhkan oleh parlimen Turki pada 1924.'},
    {t:'Umat hari ini',d:'Negara-negara merdeka, dan kira-kira satu perempat penduduk dunia.'}]},
  {name:'Penjaga Kitab',from:'Sinai',to:'Zaman Kini',kind:'Kisah Yahudi',lede:'Bagaimana satu kaum menjaga kitab dan ingatannya, walaupun hidup di merata negeri.',chapters:[
    {t:'Musa dan Bani Israil',d:'Keluar dari Mesir, hingga Taurat diturunkan.'},
    {t:'Daud dan Sulaiman',d:'Sebuah kerajaan di Baitulmaqdis.'},
    {t:'Pembuangan ke Babylon',d:'Rumah ibadat di Baitulmaqdis dimusnahkan oleh Babylon, dan kitab menjadi pegangan.'},
    {t:'Rumah ibadat kedua',d:'Dibina semula, kemudian dimusnahkan oleh Rom pada 70 M.'},
    {t:'Hidup di merata negeri',d:'Komuniti Yahudi dari Yaman hingga Andalus.'},
    {t:'Diusir, dikurung, dibebaskan',d:'Sepanyol 1492, ghetto Venice 1516, dan hak sama rata di Perancis 1791.'},
    {t:'Abad yang mengubah segalanya',d:'Zionisme, Holocaust, dan Nakbah yang menimpa rakyat Palestin pada 1948.'}]},
  {name:'Khabar dari Nazaret',from:'Nazaret',to:'Seluruh Dunia',kind:'Kisah Kristian',lede:'Bagaimana ajaran yang dipegang sekumpulan kecil pengikut Isa a.s. berkembang menjadi agama yang tersebar ke seluruh dunia.',chapters:[
    {t:'Isa a.s. dan pengikutnya',d:'Satu tokoh, dua pandangan: Islam dan Kristian.'},
    {t:'Paulus dan gereja awal',d:'Perjalanan, surat dan penganiayaan.'},
    {t:'Rom menerima Kristian',d:'Konstantin, Majlis Nicaea pada 325, kemudian agama rasmi empayar di bawah Theodosius pada 380.'},
    {t:'Timur dan Barat berpisah',d:'Rom dan Konstantinopel berpisah sedikit demi sedikit; 1054 tarikh yang paling diingati.'},
    {t:'Reformasi',d:'Martin Luther, 1517, dan lahirnya gereja-gereja Protestan.'},
    {t:'Merentas lautan',d:'Mubaligh dan empayar Eropah membawa agama Kristian ke Amerika, dan memperluasnya di Afrika dan Asia.'},
    {t:'Gereja hari ini',d:'Penganut Kristian di Afrika sub-Sahara kini lebih ramai daripada di Eropah.'}]},
  {name:'Tulisan di Tanah Liat',from:'Sumer',to:'Zaman Moden',kind:'Kisah tamadun dunia',lede:'Bagaimana kota, tulisan dan jalan dagang membentuk dunia hari ini.',chapters:[
    {t:'Kota-kota terawal',d:'Antaranya di Mesopotamia, Mesir, lembah Indus dan China.'},
    {t:'Empayar dan falsafah',d:'Parsi, Yunani, India, Han dan Rom.'},
    {t:'Jalan yang menghubungkan',d:'Jalan Sutera, Lautan Hindi, dunia Islam dan Mongol.'},
    {t:'Kapal merentas lautan',d:'Benua Amerika, rempah, dan perdagangan hamba.'},
    {t:'Zaman kilang',d:'Wap, kereta api, dan empayar penjajah.'},
    {t:'Dua perang dunia',d:'Perang, kemudian lahirnya negara-negara baharu.'},
    {t:'Dari tanah liat ke skrin',d:'Komputer, internet, dan dunia yang bersambung.'}]}
];

// The journey menu: five doors, each with one colour, one old picture and one word in a script from its own story.
const LOOK=[
  {c:'#DCEB94',tint:'#2A3130',word:'آدم',lang:'ar',f:'Amiri',size:1.15,
   art:'ark',full:{x:-28,w:128,y:62},at:'55% 50%',of:'Bahtera Nuh',by:'Jacques Callot, 1628',from:'National Gallery of Art',url:'https://www.nga.gov/artworks/36913-noahs-ark'},
  {c:'#A5DDAF',tint:'#243233',word:'حراء',lang:'ar',f:'Amiri',size:1.15,
   art:'mecca',full:{x:-25,w:125,y:96},at:'50% 40%',of:'Pemandangan Makkah',by:'Pelukis India, sekitar 1840',from:'Princeton University Art Museum',url:'https://artmuseum.princeton.edu/art/collections/objects/141652'},
  {c:'#C9B8F5',tint:'#282D3C',word:'תורה',lang:'he',f:'Noto Serif Hebrew',size:.86,
   art:'sinai',full:{x:0,w:100,y:60},at:'42% 50%',of:'Biara St. Catherine di Gunung Sinai',by:'David Roberts, 1839',from:'Cleveland Museum of Art',url:'https://www.clevelandart.org/art/1927.116'},
  {c:'#9CC8FF',tint:'#232F3D',word:'Ναζαρέτ',lang:'grc',f:'Noto Serif',size:.53,
   art:'nazareth',full:{x:0,w:100,y:42},at:'38% 50%',of:'Nazaret',by:'Louis Haghe, berdasarkan karya David Roberts, 1842',from:'Wellcome Collection',url:'https://wellcomecollection.org/works/um6w2a7s'},
  {c:'#F1BC62',tint:'#2C2B2A',word:'𒆠𒂗𒄀',lang:'sux',f:'Noto Sans Cuneiform',size:.52,
   art:'tablet',full:{x:0,w:100,y:8},at:'50% 0%',of:'Loh tanah liat Sumer',by:'Sekitar 3100–2900 SM',from:'The Metropolitan Museum of Art',url:'https://www.metmuseum.org/art/collection/search/329081'}
];
// One picture for each chapter card, in the order of TRAILS and their chapters. No prophets or Companions shown.
// f = file in bab/, of = what it shows, by = credit, url = source, pos = which part shows when the card crops it.
const PICS=[[{"f": "1-1.webp", "of": "Puncak Adam, Sri Lanka", "by": "Nicholas Chevalier, 1870 · Te Papa Tongarewa", "url": "https://collections.tepapa.govt.nz/object/40744"},
  {"f": "1-2.webp", "of": "Kota al-Khalil, Palestin", "by": "David Roberts, 1839 · Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1927.140"},
  {"f": "1-3.webp", "of": "Sungai Nil di Thebes, Mesir", "by": "John Beasley Greene, 1853–54 · The Met", "url": "https://www.metmuseum.org/art/collection/search/283148"},
  {"f": "1-4.webp", "of": "Sebuah lembah di Sinai", "by": "Francis Frith, sekitar 1857 · The Met", "url": "https://www.metmuseum.org/art/collection/search/260957"},
  {"f": "1-5.webp", "of": "Qubbat as-Sakhrah, Baitulmaqdis (dibina abad ke-7 M)", "by": "Maxime Du Camp, 1850 · The Met", "url": "https://www.metmuseum.org/art/collection/search/263232", "pos": "50% 12%"},
  {"f": "1-6.webp", "of": "Nazaret pada abad ke-19", "by": "Louis Haghe, berdasarkan karya David Roberts, 1842 · Wellcome Collection", "url": "https://wellcomecollection.org/works/um6w2a7s"},
  {"f": "1-7.webp", "of": "Pelan Masjidil Haram dalam Futuh al-Haramain", "by": "Naskhah pertengahan abad ke-16 · The Met", "url": "https://www.metmuseum.org/art/collection/search/448692"}],
 [{"f": "2-1.webp", "of": "Halaman Masjid Nabawi, Madinah", "by": "B. Moritz, terbit 1916 · Library of Congress", "url": "https://commons.wikimedia.org/wiki/File:Medina_Hoff_(S%C3%BCdostecke)_der_heiligen_Moschee_mit_dem_Garten_der_F%C3%A2%E1%B9%ADme._LCCN2002715729.jpg", "pos": "50% 25%"},
  {"f": "2-2.webp", "of": "Helaian al-Quran bertulisan Kufi, abad ke-9 M", "by": "Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1993.39.2.a"},
  {"f": "2-3.webp", "of": "Baghdad di tepi Sungai Tigris", "by": "Manuskrip Shirvan, 1468", "url": "https://commons.wikimedia.org/wiki/File:River_Tigris_in_Baghdad._Image_taken_from_anthology_of_poems_by_various_authors,_created_in_Shirvan_(Samakha),_North_Iran,_dated_1468.jpg"},
  {"f": "2-4.webp", "of": "Masjid Kampung Laut, Kelantan", "by": "asrol affandi, 2011 (CC BY 2.0) · Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:Masjid_Kampung_Laut,_Nilampuri,_Kelantan,_Malaysia.jpg", "pos": "50% 25%"},
  {"f": "2-5.webp", "of": "Konstantinopel dan Bosphorus", "by": "Ivan Aivazovsky", "url": "https://commons.wikimedia.org/wiki/File:Aivazovsky_-_View_of_Constantinople_and_the_Bosphorus.jpg"},
  {"f": "2-6.webp", "of": "Melaka pada zaman jajahan British", "by": "John Thomson, 1865 · The Met", "url": "https://www.metmuseum.org/art/collection/search/728330"},
  {"f": "2-7.webp", "of": "Barat daya Arab Saudi pada waktu malam, dari angkasa", "by": "NASA", "url": "https://images.nasa.gov/details/GSFC_20171208_Archive_e001413"}],
 [{"f": "3-1.webp", "of": "Gunung Horeb di Sinai", "by": "American Colony, awal abad ke-20 · Library of Congress", "url": "https://commons.wikimedia.org/wiki/File:Shepherd_w(ith)_flocks_in_front_of_Mt._Horeb_(Mt._Sinai)_LOC_matpc.09677.jpg"},
  {"f": "3-2.webp", "of": "Kubu Menara Daud, Baitulmaqdis (dibina pada zaman kemudian)", "by": "Bukvoed (CC BY 4.0) · Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:Jerusalem-Tower-of-David-V2-348.jpg", "pos": "50% 25%"},
  {"f": "3-3.webp", "of": "Singa berjubin dari Babylon", "by": "Sekitar 604–562 SM · The Met", "url": "https://commons.wikimedia.org/wiki/File:Panel_with_striding_lion_MET_DT892.jpg"},
  {"f": "3-4.webp", "of": "Kandil Rumah Suci pada Gerbang Titus, Rom", "by": "Foto Gunnar Bach Pedersen, CC0", "url": "https://commons.wikimedia.org/wiki/File:Menorah_(Arc_de_Titus,_Rome).jpg"},
  {"f": "3-5.webp", "of": "Santa Maria la Blanca, bekas rumah ibadat Yahudi di Toledo, Sepanyol", "by": "J. Laurent, antara 1860 dan 1880 · Library of Congress", "url": "https://www.loc.gov/item/94511847/", "pos": "50% 20%"},
  {"f": "3-6.webp", "of": "Kota Venice", "by": "Jacopo de’ Barbari, 1500 · Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1949.565"},
  {"f": "3-7.webp", "of": "Kota Yafa (Jaffa), Palestin, dari laut", "by": "Fotokrom, sekitar 1890–1900 · Library of Congress", "url": "https://www.loc.gov/item/2002724990/", "pos": "50% 20%"}],
 [{"f": "4-1.webp", "of": "Tiberias di tepi Tasik Galilea", "by": "David Roberts, 1839 · Cleveland Museum of Art", "url": "https://commons.wikimedia.org/wiki/File:David_Roberts_-_Town_of_Tiberias_Looking_Towards_Lebanon_-_1927.91_-_Cleveland_Museum_of_Art.jpg", "pos": "50% 35%"},
  {"f": "4-2.webp", "of": "Kuil Apollo di Korintus lama, Yunani", "by": "Matson Photo Service, 1950-an · Library of Congress", "url": "https://commons.wikimedia.org/wiki/File:Old_Corinth._Ruins_of_old_Corinth._The_Temple_of_Apollo._Agora_Corinth_in_background._Temples_on_distant_hilltop_LOC_matpc.00671.jpg"},
  {"f": "4-3.webp", "of": "Gerbang Konstantin, Rom", "by": "James Anderson, sekitar 1858 · Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1987.133"},
  {"f": "4-4.webp", "of": "Hagia Sophia di Konstantinopel", "by": "Fotokrom, sekitar 1890–1900 · Library of Congress", "url": "https://www.loc.gov/item/2003653107/", "pos": "50% 30%"},
  {"f": "4-5.webp", "of": "Tesis Luther ditampal di Wittenberg, bayangan pelukis abad ke-19", "by": "Litograf, 1830 · Library of Congress", "url": "https://www.loc.gov/item/2001695713/", "pos": "50% 60%"},
  {"f": "4-6.webp", "of": "Katedral Mexico City", "by": "William Henry Jackson, 1899 · Library of Congress", "url": "https://www.loc.gov/item/2016802639/", "pos": "50% 30%"},
  {"f": "4-7.webp", "of": "Katedral di Mombasa, Kenya", "by": "Antara 1900 dan 1925 · Library of Congress", "url": "https://www.loc.gov/item/95519853/", "pos": "50% 35%"}],
 [{"f": "5-1.webp", "of": "Ziggurat Ur di Iraq", "by": "Tla2006 · Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:Ziggarat_of_Ur_001.jpg"},
  {"f": "5-2.webp", "of": "Tinggalan Parthenon, Athens", "by": "Sanford R. Gifford, 1880 · National Gallery of Art", "url": "https://commons.wikimedia.org/wiki/File:Sanford_Robinson_Gifford,_Ruins_of_the_Parthenon,_1880,_NGA_121547.jpg"},
  {"f": "5-3.webp", "of": "Madrasah Shir-Dor di Registan, Samarkand", "by": "Vasily Vereshchagin, 1869–1870", "url": "https://commons.wikimedia.org/wiki/File:%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D0%B8%D0%B9_%D0%92%D0%B5%D1%80%D0%B5%D1%89%D0%B0%D0%B3%D0%B8%D0%BD_%D0%A1%D0%B0%D0%BC%D0%B0%D1%80%D0%BA%D0%B0%D0%BD%D0%B4.jpg"},
  {"f": "5-4.webp", "of": "Kapal perang Inggeris melepaskan tembakan hormat", "by": "Belanda, 1690 · Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1975.80"},
  {"f": "5-5.webp", "of": "Kilang besi di Reschitza (kini Reșița, Romania)", "by": "Andreas Groll, sekitar 1860 · Cleveland Museum of Art", "url": "https://www.clevelandart.org/art/1992.222", "pos": "50% 60%"},
  {"f": "5-6.webp", "of": "Runtuhan kota Ypres, Belgium, Perang Dunia Pertama", "by": "Poskad, 1918 atau 1919 · Library of Congress", "url": "https://www.loc.gov/item/2018647563/"},
  {"f": "5-7.webp", "of": "Lembah Sungai Nil pada waktu malam, dari angkasa", "by": "NASA, 2010", "url": "https://images.nasa.gov/details/iss025e009858"}]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Every picture carries the same small credit in its bottom right corner; the full title shows on hover.
const creditHtml=(p,cls='')=>`<a class="kb-credit${cls}" href="${p.url}" target="_blank" rel="noopener"${p.of?` title="${esc(p.of)}"`:''}>${esc(p.by)} · ${esc(p.from)}</a>`;
const readyCount=t=>t.chapters.filter(c=>c.ready).length;
const stateOf=t=>readyCount(t)?`${readyCount(t)} bab sedia`:'Akan datang';
const word=i=>{ const l=LOOK[i]; return `<span class="kb-word" lang="${l.lang}" aria-hidden="true" style="font-family:'${l.f}',serif;--s:${l.size}">${l.word}</span>`; };
const vars=i=>`--c:${LOOK[i].c};--d:${LOOK[i].tint}`;
const picture=i=>`<img src="/assets/kembara/${LOOK[i].art}.webp" alt="" loading="lazy" style="object-position:${LOOK[i].at}"><span class="kb-veil"></span>`;
// The same picture across the whole journey card. x, w = left edge and width in percent, y = which part shows (phones set their own).
const wide=i=>{ const f=LOOK[i].full; return `<img class="kb-wide" src="/assets/kembara/wide-${LOOK[i].art}.webp" alt="" loading="lazy" style="--x0:${f.x}%;--w0:${f.w}%;--y0:${f.y}%"><span class="kb-wveil"></span>`; };
const gatesHtml=T=>`<div class="kb-gates">${T.map((t,i)=>`<button type="button" class="kb-gate" data-trail="${i+1}" style="${vars(i)}">${picture(i)}<span class="kb-txt">${word(i)}<b>${esc(t.name)}</b><small>Dari ${esc(t.from)} ke ${esc(t.to)}</small><em>${stateOf(t)}</em></span></button>`).join('')}</div>
  <details class="kb-credits"><summary>Sumber gambar</summary><ul>${LOOK.map(l=>`<li>${esc(l.of)}: <a href="${l.url}" target="_blank" rel="noopener">${esc(l.by)} · ${esc(l.from)}</a></li>`).join('')}</ul></details>`;

// Every journey lists its chapters the same way: plain boxes, one under the other (side by side on phones), then the journey that carries on.
const chaptersHtml=(items,sequel)=>`<ol class="kb-chaps" aria-label="${items.length} bab">${[...items,...(sequel?[sequel]:[])].map(html=>`<li>${html}</li>`).join('')}</ol>`;

// Chapter 2: from Nuh to Ibrahim.
Object.assign(PLACES,{
  hijr:{n:'al-Hijr',sub:'dekat al-‘Ula, Arab Saudi',iso:'682',lat:26.78361,lon:37.955,side:'r',info:'Al-Quran menyebut “penduduk al-Hijr” (QS al-Hijr 15:80–84), yang ditafsirkan sebagai kaum Thamud. Makam berpahat yang berdiri di sini hari ini dibina oleh orang Nabataean, lebih lewat daripada Thamud.'},
  ur:{n:'Ur',sub:'selatan Iraq',iso:'368',lat:30.963,lon:46.103,side:'r',info:'Tempat asal keluarga Ibrahim a.s. menurut Kitab Kejadian 11. Sebahagian sarjana meletakkan Ur Kasdim di utara, berhampiran Harran.'},
  harran:{n:'Harran',sub:'tenggara Turki',iso:'792',lat:36.865,lon:39.031,side:'r',info:'Keluarga ini menetap di Harran selepas meninggalkan Ur, menurut Kitab Kejadian 11:31.'},
  khalil:{n:'al-Khalil',sub:'Palestin',iso:'275',lat:31.5246,lon:35.1107,side:'l',info:'Kitab Kejadian 23 menyebut Ibrahim a.s. membeli Gua Makhpela di sini. Makam baginda di Masjid al-Ibrahimi ialah tradisi tiga agama.'},
  makkah:{n:'Makkah',sub:'Arab Saudi',iso:'682',lat:21.4225,lon:39.8262,side:'r',info:'Ibrahim a.s. menempatkan sebahagian zuriatnya di lembah ini (QS Ibrahim 14:37), dan membina Kaabah bersama Ismail a.s. (QS al-Baqarah 2:127).'}
});

Object.assign(FIGS,{
  arfakhsyad:{n:'Arfakhsyad',ar:'أرفخشذ',sub:'Generasi 12',src:'t',info:'Lahir dua tahun selepas banjir, menurut Kitab Kejadian 11:10.'},
  iram:{n:'Iram',ar:'إرم',sub:'Anak Sam',src:'t',info:'Leluhur kaum ‘Ad dan Thamud menurut ahli nasab Arab. “Iram” dalam QS al-Fajr 89:7 ditafsirkan sebagai kaum ‘Ad atau kota mereka.'},
  hud:{n:'Hud',ar:'هود',sub:'Nabi',src:'q'},
  salih:{n:'Salih',ar:'صالح',sub:'Nabi',src:'q'},
  syalikh:{n:'Syalikh',ar:'شالخ',sub:'Generasi 13',src:'t',info:'Teks Yunani dan Injil Lukas 3:36 menyelitkan seorang lagi, Kainan, sebelum beliau. Teks Ibrani tidak.'},
  abir:{n:'Abir',ar:'عابر',sub:'Generasi 14',src:'t',info:'Tradisi Yahudi mengaitkan nama “Ibrani” dengannya. Sebahagian riwayat Islam menyamakannya dengan Nabi Hud a.s., tetapi ini tidak pasti.'},
  faligh:{n:'Faligh',ar:'فالغ',sub:'Generasi 15',src:'t',info:'Kitab Kejadian 10:25 menyebut bahawa pada zamannya bumi “terbahagi”. Maksudnya diperselisihkan.'},
  rau:{n:'Ra‘u',ar:'رعو',sub:'Generasi 16',src:'t',info:'Dikenali terutamanya melalui salasilah.'},
  saruj:{n:'Saruj',ar:'ساروغ',sub:'Generasi 17',src:'t',info:'Namanya sepadan dengan Sarugi, nama tempat purba berhampiran Harran.'},
  nahur:{n:'Nahur',ar:'ناحور',sub:'Generasi 18',src:'t',info:'Datuk Ibrahim a.s. Seorang saudara baginda juga bernama Nahur.'},
  azar:{n:'Azar',ar:'آزر',sub:'Bapa Ibrahim',src:'q',info:'Kitab Kejadian menamakannya Terah. Ulama berbeza pendapat: nama lain, gelaran, bapa saudara Ibrahim a.s., atau nama berhala.'},
  ibrahim:{n:'Ibrahim',ar:'إبراهيم',sub:'Nabi',src:'q',info:'Khalilullah dan antara Ulul Azmi. Al-Quran menyebut baginda dijadikan imam bagi manusia (QS al-Baqarah 2:124).'},
  nahur2:{n:'Nahur',ar:'ناحور',sub:'Saudara Ibrahim',src:'t',info:'Saudara Ibrahim a.s. menurut Kitab Kejadian 11:26, senama dengan datuknya.'},
  haran:{n:'Haran',ar:'هاران',sub:'Bapa Lut',src:'t',info:'Saudara Ibrahim a.s. dan bapa Nabi Lut a.s. Wafat di Ur semasa hayat bapanya, menurut Kitab Kejadian 11:28.'},
  sarah:{n:'Sarah',ar:'سارة',sub:'Ibu Ishaq',src:'h',info:'Isteri Ibrahim a.s. Al-Quran menceritakan beliau menerima khabar gembira tentang Ishaq a.s. pada usia tua (QS Hud 11:71–73). Namanya daripada hadis.'},
  hajar:{n:'Hajar',ar:'هاجر',sub:'Ibu Ismail',src:'h',info:'Sahih al-Bukhari menceritakan beliau berlari antara Safa dan Marwah mencari air untuk bayinya, lalu Zamzam terpancar.'},
  ismail:{n:'Ismail',ar:'إسماعيل',sub:'Nabi',src:'q',info:'Membina Kaabah bersama Ibrahim a.s. (QS al-Baqarah 2:127). Bab 7 mengikuti cabangnya.'},
  ishaq:{n:'Ishaq',ar:'إسحاق',sub:'Nabi',src:'q',info:'Dikhabarkan kepada isteri Ibrahim a.s. bersama khabar tentang Yaakub a.s. (QS Hud 11:71). Bab 3 mengikuti cabangnya.'}
});

JOURNEYS.push({
  chapter:1,
  title:'Dari Nuh ke Ibrahim',
  line:['sam','arfakhsyad','syalikh','abir','faligh','rau','saruj','nahur','azar','ibrahim'],
  end:{t:'Sepuluh generasi lagi, hingga Ibrahim a.s.',p:'Dari Sam ke Ibrahim a.s., menurut urutan Kitab Kejadian 11. Tekan mana-mana nama untuk membuka kadnya, atau teruskan sendiri dari Ibrahim a.s. dalam pokok.',go:'ibrahim'},
  stops:[
    {short:'Selepas banjir',card:'sam',stage:{k:'tree',rows:[['sam'],['arfakhsyad','iram']]},
      t:'Selepas banjir, dua cabang bermula',
      p:['Nuh a.s. turun dari bahtera dengan selamat dan berkat. Daripada anaknya Sam, para ahli nasab menyusuri banyak cabang, dan dua daripadanya penting dalam bab ini.',
         'Cabang Arfakhsyad membawa kepada Ibrahim a.s. Cabang Iram pula dikaitkan dengan dua kaum Arab purba, ‘Ad dan Thamud.'],
      ay:{ar:'يَٰنُوحُ ٱهْبِطْ بِسَلَٰمٍ مِّنَّا وَبَرَكَٰتٍ عَلَيْكَ',ms:'Wahai Nuh! Turunlah (dari bahtera itu) dengan selamat dan berkat dari Kami kepadamu',ref:'QS Hud 11:48'},
      warn:'Al-Quran tidak menyebut nama Sam atau salasilah ini. Susunannya daripada Kitab Kejadian dan ahli nasab Arab.',
      src:[['q','QS Hud 11:48'],['t','Kejadian 10:22–23, 11:10'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 1, hlm. 282, “Qissat Hud”'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 1, hlm. 304, “Qissat Salih”']]},
    {short:'Hud dan ‘Ad',card:'hud',stage:{k:'days',id:'hud',nights:7,days:8},
      t:'“Siapakah yang lebih kuat dari kami?”',
      p:['Kaum ‘Ad datang selepas kaum Nuh. Mereka bertubuh kuat, mendirikan bangunan tersergam di tempat-tempat tinggi, dan bangga dengan kekuatan itu. Hud a.s. diutus kepada mereka, tetapi kebanyakan mereka menolaknya.',
         'Azab yang datang bukan bala tentera, tetapi angin, selama tujuh malam dan lapan hari.'],
      ay:{ar:'مَنْ أَشَدُّ مِنَّا قُوَّةً',ms:'Siapakah yang lebih kuat dari kami?',ref:'QS Fussilat 41:15'},
      warn:'Al-Quran menyebut negeri mereka al-Ahqaf (QS 46:21). Lokasi tepatnya masih dibincangkan, begitu juga nasab Hud a.s.',
      src:[['q','QS al-A‘raf 7:65–72'],['q','QS Fussilat 41:15–16'],['q','QS al-Haqqah 69:6–8'],['q','QS asy-Syu‘ara’ 26:128–139'],['q','QS al-Ahqaf 46:21']]},
    {short:'Salih dan Thamud',card:'salih',stage:{k:'map',places:['hijr'],span:44},
      t:'Kaum yang memahat rumah di gunung',
      p:['Selepas ‘Ad, tibalah Thamud. Mereka mendirikan istana di tanah rata dan memahat gunung menjadi rumah. Kepada mereka diutus Salih a.s.',
         'Seekor unta betina menjadi tanda buat mereka, dengan pesan supaya ia dibiarkan mencari makan dan tidak disakiti. Mereka menyembelihnya, lalu dibinasakan oleh gempa bumi (QS 7:78). Ayat lain menyebut letusan suara yang menggempakan bumi (QS 11:67, 15:83).'],
      ay:{ms:'biarkanlah unta itu mencari makan di bumi Allah',ref:'QS al-A‘raf 7:73'},
      warn:'Makam berpahat yang terkenal di Hegra bukan binaan Thamud. Ia dibina oleh orang Nabataean, dari abad ke-1 SM hingga ke-1 M.',
      src:[['q','QS al-A‘raf 7:73–79'],['q','QS Hud 11:67'],['q','QS al-Hijr 15:80–84'],['h','UNESCO World Heritage Centre, “Hegra Archaeological Site (al-Hijr / Madā’in Ṣāliḥ)” (no. 1293)']]},
    {short:'Tujuh nama',card:'abir',stage:{k:'tree',chain:['arfakhsyad','syalikh','abir','faligh','rau','saruj','nahur']},
      t:'Tujuh nama yang jarang disebut',
      p:['Kembali ke cabang Arfakhsyad. Kitab Kejadian menyenaraikan tujuh nama berturut-turut sebelum sampai kepada bapa Ibrahim a.s.',
         'Kebanyakannya tinggal nama dan umur sahaja. Tekan setiap nama untuk melihat apa yang direkodkan.'],
      warn:'Urutan ini daripada Kitab Kejadian 11, bukan daripada al-Quran.',
      src:[['t','Kejadian 10:25, 11:10–25'],['t','Lukas 3:35–36'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 1, hlm. 282, “Qissat Hud”'],['h','Encyclopaedia Judaica, “Haran”']]},
    {short:'Seorang anak bertanya',card:'azar',stage:{k:'tree',rows:[['azar'],['ibrahim','nahur2','haran']]},
      t:'Seorang anak bertanya kepada bapanya',
      p:['Ibrahim a.s. membesar dalam kaum yang menyembah berhala, dan bapanya sendiri antara mereka. Baginda bertanya dengan lembut: mengapa menyembah sesuatu yang tidak mendengar dan tidak melihat?',
         'Bapanya mengancam akan merejamnya jika baginda tidak berhenti. Ibrahim a.s. membalas dengan ucapan selamat tinggal, dan berjanji memohon ampun untuknya. Kemudian, apabila nyata bahawa bapanya musuh Allah, baginda berlepas diri daripadanya.'],
      ay:{ar:'أَتَتَّخِذُ أَصْنَامًا ءَالِهَةً',ms:'Patutkah ayah menjadikan berhala-berhala sebagai tuhan-tuhan?',ref:'QS al-An‘am 6:74'},
      warn:'Al-Quran menyebut nama Azar, manakala Kitab Kejadian menyebut Terah. Ulama berbeza pendapat tentang hubungan kedua-dua nama ini.',
      src:[['q','QS al-An‘am 6:74'],['q','QS Maryam 19:41–48'],['q','QS at-Taubah 9:114'],['t','Ibn Kathir, Qasas al-Anbiya’, kisah Ibrahim'],['t','Kejadian 11:24–32']]},
    {short:'Api yang sejuk',stage:{k:'card',id:'ibrahim',tags:['Nabi','Ulul Azmi','Disebut dalam al-Quran']},
      t:'Api diperintahkan supaya menjadi sejuk',
      p:['Ibrahim a.s. memecahkan berhala kaumnya, kecuali yang paling besar, lalu menyuruh mereka bertanya kepada berhala-berhala itu. Mereka tahu berhala itu tidak boleh berkata-kata.',
         'Tanpa jawapan, mereka memilih untuk membakar baginda. Allah memerintahkan api itu menjadi sejuk.'],
      ay:{ar:'يَٰنَارُ كُونِى بَرْدًا وَسَلَٰمًا عَلَىٰٓ إِبْرَٰهِيمَ',ms:'Hai api, jadilah engkau sejuk serta selamat sejahtera kepada Ibrahim!',ref:'QS al-Anbiya’ 21:69'},
      src:[['q','QS al-Anbiya’ 21:51–70']],
      views:[['Islam','Hanif dan Muslim, bukan Yahudi dan bukan Nasrani (QS Ali ‘Imran 3:67).'],['Yahudi','Midrash Bereshit Rabbah 38:13 juga menceritakan Abraham memecahkan berhala buatan bapanya.'],['Kristian','Bapa semua orang yang beriman (Roma 4:16).']]},
    {short:'Hijrah',card:'ibrahim',stage:{k:'map',places:['ur','harran','khalil','makkah'],arcs:[['ur','harran'],['harran','khalil'],['khalil','makkah']]},
      t:'“Aku hendak berhijrah kepada Tuhanku”',
      p:['Ibrahim a.s. meninggalkan kaumnya bersama Lut a.s., menuju negeri yang diberkati. Kitab Kejadian menyebut laluan keluarga ini dari Ur ke Harran, kemudian ke Kan‘an.',
         'Baginda juga menempatkan sebahagian zuriatnya di sebuah lembah tanpa tanaman, di Makkah.'],
      pic:{src:'hebron',w:960,h:568,alt:'Lukisan kota di lembah berbukit, dengan sebuah masjid bermenara dua',
        cap:'Kota al-Khalil di Palestin. Masjid al-Ibrahimi kelihatan dengan dua menaranya.',by:'David Roberts, 1839',from:'Cleveland Museum of Art',url:'https://www.clevelandart.org/art/1927.140'},
      warn:'Ur dan Harran disebut dalam Kitab Kejadian, bukan dalam al-Quran. Garisan menunjukkan urutan tempat, bukan jalan sebenar.',
      ay:{ms:'Aku hendak berhijrah kepada TuhanKu',ref:'QS al-‘Ankabut 29:26'},
      src:[['q','QS al-‘Ankabut 29:26'],['q','QS al-Anbiya’ 21:71'],['q','QS Ibrahim 14:37'],['t','Kejadian 11:31, 12:4–5, 23:17–20']]},
    {short:'Dua anak',card:'ibrahim',stage:{k:'tree',rows:[['sarah','ibrahim','hajar'],['ishaq','ismail']]},
      t:'Dua anak, dua cabang besar',
      p:['Pada usia tua, Ibrahim a.s. dikurniakan Ismail a.s. dan Ishaq a.s. Daripada Ishaq a.s. lahir para nabi Bani Israil. Daripada Ismail a.s. bersambung nasab hingga Muhammad ﷺ.',
         'Yahudi, Kristian dan Islam semuanya menisbahkan diri kepada Ibrahim a.s. Dari sini, kembara ini bercabang dua.'],
      pic:{src:'kaaba',w:930,h:545,alt:'Cetakan lama Kaabah dan Masjidil Haram, dengan kota Makkah di belakangnya',
        cap:'Kaabah, yang dibina Ibrahim a.s. bersama Ismail a.s. (QS al-Baqarah 2:127).',by:'Cetakan batu, sekitar 1820',from:'Wellcome Collection',url:'https://wellcomecollection.org/works/s3a2wk69'},
      ay:{ar:'ٱلْحَمْدُ لِلَّهِ ٱلَّذِى وَهَبَ لِى عَلَى ٱلْكِبَرِ إِسْمَٰعِيلَ وَإِسْحَٰقَ',ms:'Segala puji tertentu bagi Allah Yang telah mengurniakan kepadaku semasa aku tua: Ismail dan Ishak.',ref:'QS Ibrahim 14:39'},
      warn:'Tradisi Islam umumnya berpandangan anak yang hendak dikorbankan ialah Ismail a.s. Tradisi Yahudi dan Kristian berpandangan Ishaq a.s., begitu juga sebahagian ulama awal Islam. Kitab Kejadian 25:1–6 turut menyebut enam anak Ibrahim a.s. daripada Qanturah.',
      src:[['q','QS Ibrahim 14:39'],['q','QS as-Saffat 37:99–113'],['h','Sahih al-Bukhari, Ahadith al-Anbiya’, no. 3364'],['h','Sahih Muslim, no. 2276'],['t','Kejadian 16, 21, 25:1–6']]}
  ]
});

// Chapter 3: Ishaq, Yaakub and Yusuf.
Object.assign(PLACES,{
  mesir:{n:'Mesir',sub:'Memphis',iso:'818',lat:29.8555,lon:31.2611,side:'l',info:'Al-Quran menyebut Mesir tanpa menamakan kotanya. Pin ini di Memphis, kota purba di selatan Kaherah, sebagai titik rujukan sahaja.'}
});

Object.assign(FIGS,{
  ribka:{n:'Ribka',ar:'رفقة',sub:'Isteri Ishaq',src:'t',info:'Ibu si kembar ‘Is dan Yaakub a.s. Kitab Kejadian 24 menyebutnya cucu Nahur, saudara Ibrahim a.s.'},
  eis:{n:'‘Is',ar:'عيص',sub:'Anak Ishaq',src:'t',info:'Kembar Yaakub a.s., dan leluhur bangsa Edom menurut Kitab Kejadian 36. Al-Quran tidak menyebutnya.'},
  yaakub:{n:'Yaakub',ar:'يعقوب',sub:'Nabi',src:'q',info:'Juga bernama Israil (QS Ali ‘Imran 3:93). Sebab itu keturunannya dipanggil Bani Israil.'},
  lea:{n:'Lea',ar:'ليئة',sub:'Isteri Yaakub',src:'t',info:'Isteri pertama Yaakub a.s. dan ibu kepada enam daripada dua belas anaknya, menurut Kitab Kejadian.'},
  rahel:{n:'Rahel',ar:'راحيل',sub:'Isteri Yaakub',src:'t',info:'Ibu Yusuf a.s. dan Bunyamin, menurut Kitab Kejadian 35:24.'},
  ruben:{n:'Ruben',ar:'روبيل',sub:'Ibu: Lea',src:'t',info:'Anak sulung Yaakub a.s. menurut Kitab Kejadian 35:23.'},
  simeon:{n:'Syam‘un',ar:'شمعون',sub:'Ibu: Lea',src:'t',info:'Anak kedua Yaakub a.s. menurut Kitab Kejadian 29:33.'},
  lewi:{n:'Lawi',ar:'لاوي',sub:'Ibu: Lea',src:'t',info:'Leluhur Musa a.s. dan Harun a.s. Bab 4 mengikuti cabangnya.'},
  yehuda:{n:'Yahuza',ar:'يهوذا',sub:'Ibu: Lea',src:'t',info:'Leluhur Daud a.s. dan Sulaiman a.s. Bab 5 mengikuti cabangnya.'},
  isakhar:{n:'Isakhar',ar:'يساكر',sub:'Ibu: Lea',src:'t',info:'Anak kelima Lea menurut Kitab Kejadian 30:18.'},
  zebulun:{n:'Zebulun',ar:'زبولون',sub:'Ibu: Lea',src:'t',info:'Anak keenam Lea menurut Kitab Kejadian 30:20.'},
  yusuf:{n:'Yusuf',ar:'يوسف',sub:'Ibu: Rahel',src:'q',info:'Seorang nabi. Kisahnya diceritakan dalam satu surah penuh, yang menggelarnya “seindah-indah kisah” (QS Yusuf 12:3).'},
  bunyamin:{n:'Bunyamin',ar:'بنيامين',sub:'Ibu: Rahel',src:'t',info:'Adik Yusuf a.s. Al-Quran menyebutnya sebagai saudara Yusuf a.s. tanpa nama (QS Yusuf 12:8, 12:69).'},
  dan:{n:'Dan',ar:'دان',sub:'Ibu: Bilhah',src:'t',info:'Anak Bilhah menurut Kitab Kejadian 35:25.'},
  naftali:{n:'Naftali',ar:'نفتالي',sub:'Ibu: Bilhah',src:'t',info:'Anak Bilhah menurut Kitab Kejadian 35:25.'},
  gad:{n:'Jad',ar:'جاد',sub:'Ibu: Zilpa',src:'t',info:'Anak Zilpa menurut Kitab Kejadian 35:26.'},
  asyer:{n:'Asyir',ar:'أشير',sub:'Ibu: Zilpa',src:'t',info:'Anak Zilpa menurut Kitab Kejadian 35:26.'}
});

JOURNEYS.push({
  chapter:2,
  title:'Ishaq, Yaakub dan Yusuf',
  line:['ibrahim','ishaq','ribka','yaakub','lea','rahel','yusuf','bunyamin','lewi','yehuda'],
  end:{t:'Sebuah keluarga kini menetap di Mesir',p:'Tiga generasi, dari Ishaq a.s. hingga anak-anak Yaakub a.s. Cabang Lawi membawa kepada Musa a.s., dan cabang Yahuza membawa kepada Daud a.s. Tekan mana-mana nama untuk membuka kadnya.',go:'yaakub'},
  stops:[
    {short:'Khabar gembira',stage:{k:'card',id:'ishaq',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Khabar gembira buat pasangan tua',
      p:['Para malaikat singgah di rumah Ibrahim a.s. dalam perjalanan kepada kaum Lut a.s. Mereka membawa khabar bahawa isteri baginda akan melahirkan Ishaq a.s., dan selepasnya akan ada Yaakub a.s.',
         'Isterinya kehairanan. Dia sudah tua, dan suaminya juga sudah tua. Khabar itu tetap menjadi nyata.'],
      ay:{ms:'Sungguh ajaib keadaanku! Adakah aku akan melahirkan anak padahal aku sudah tua dan suamiku ini juga sudah tua?',ref:'QS Hud 11:72'},
      src:[['q','QS Hud 11:69–73'],['q','QS as-Saffat 37:112–113'],['t','Kejadian 18:9–15, 21:1–7']],
      views:[['Islam','Nabi dan kurniaan kepada Ibrahim a.s.; leluhur para nabi Bani Israil.'],['Yahudi','Anak perjanjian; kisah Akedah (pengikatan Ishaq a.s.) dibaca sebagai ujian iman Abraham.'],['Kristian','Pengikatan Ishaq a.s. dibaca sebagai gambaran awal pengorbanan Isa a.s.'],['Akademik','Seperti Ibrahim a.s., kesejarahannya tidak dapat disahkan oleh arkeologi.']]},
    {short:'Si kembar',card:'eis',stage:{k:'tree',rows:[['ishaq','ribka'],['eis','yaakub']]},
      t:'Si kembar, ‘Is dan Yaakub a.s.',
      p:['Kitab Kejadian menceritakan Ishaq a.s. dan Ribka dikurniakan anak kembar. ‘Is lahir dahulu, kemudian Yaakub a.s.',
         'Menurut kitab itu, hak anak sulung berpindah kepada Yaakub a.s., dan ‘Is menjadi leluhur bangsa Edom. Al-Quran pula menyebut Yaakub a.s. sebagai nabi, tanpa menyebut saudara kembarnya.'],
      warn:'Kisah si kembar ini daripada Kitab Kejadian, bukan daripada al-Quran.',
      src:[['q','QS Maryam 19:49'],['t','Kejadian 25:19–34, 27, 36']]},
    {short:'Dua belas anak',card:'yaakub',stage:{k:'grid',ids:['ruben','simeon','lewi','yehuda','isakhar','zebulun','yusuf','bunyamin','dan','naftali','gad','asyer']},
      t:'Dua belas anak, dua belas suku',
      p:['Yaakub a.s. juga bernama Israil. Sebab itulah keturunannya dipanggil Bani Israil, iaitu anak-anak Israil. Kitab Kejadian menyenaraikan dua belas orang anak lelakinya.',
         'Dua nama perlu diingat untuk bab seterusnya. Lawi ialah leluhur Musa a.s., dan Yahuza ialah leluhur Daud a.s.'],
      warn:'Al-Quran menyebut keturunan Yaakub a.s. sebagai dua belas suku (QS 7:160), tetapi hanya Yusuf a.s. yang disebut namanya. Nama-nama lain di sini daripada Kitab Kejadian.',
      src:[['q','QS Ali ‘Imran 3:93'],['q','QS al-A‘raf 7:160'],['t','Kejadian 32:28, 35:22–26']]},
    {short:'Mimpi Yusuf',card:'yusuf',stage:{k:'signs',big:'Sebelas bintang',ar:'يوسف',rows:[['star',11],['sun',1,'matahari'],['moon',1,'bulan']],cap:'Semuanya tunduk kepada Yusuf a.s. dalam mimpinya.'},
      t:'Seorang anak menceritakan mimpinya',
      p:['Yusuf a.s. memberitahu bapanya tentang mimpi yang pelik: sebelas bintang, matahari dan bulan tunduk kepadanya.',
         'Yaakub a.s. menyuruhnya merahsiakan mimpi itu daripada saudara-saudaranya, kerana bimbang mereka akan merancang sesuatu yang jahat terhadapnya.'],
      ay:{ms:'Sesungguhnya aku mimpi melihat sebelas bintang dan matahari serta bulan; aku melihat mereka tunduk memberi hormat kepadaku',ref:'QS Yusuf 12:4'},
      src:[['q','QS Yusuf 12:3–6'],['t','Kejadian 37:5–11']]},
    {short:'Perigi',card:'yusuf',stage:{k:'map',places:['khalil','mesir'],arcs:[['khalil','mesir']],span:22},
      t:'Dari dasar perigi ke negeri Mesir',
      p:['Saudara-saudaranya mencampakkan Yusuf a.s. ke dalam perigi. Kepada bapa mereka dibawa pulang baju dengan darah palsu, bersama cerita bahawa dia dimakan serigala.',
         'Sebuah kafilah menemuinya ketika mengambil air, lalu Yusuf a.s. dijual dengan harga yang murah. Orang Mesir yang membelinya menyuruh isterinya melayan Yusuf a.s. dengan baik.'],
      ay:{ms:'Kalau demikian, bersabarlah aku dengan sebaik-baiknya',ref:'QS Yusuf 12:18'},
      warn:'Al-Quran tidak menamakan tempat asal keluarga ini. Kitab Kejadian 37:14 menyebut Hebron, iaitu al-Khalil. Garisan menunjukkan arah, bukan jalan sebenar.',
      src:[['q','QS Yusuf 12:8–21'],['t','Kejadian 37:12–36']]},
    {short:'Mimpi raja',card:'yusuf',stage:{k:'signs',big:'7 + 7 + 1 tahun',ar:'يوسف',rows:[['ear',7,'tahun menanam'],['dry',7,'tahun kemarau'],['rain',1,'tahun hujan']],cap:'Setiap gambar mewakili satu tahun dalam takwil mimpi raja (QS Yusuf 12:47–49).'},
      t:'Dari penjara ke perbendaharaan negeri',
      p:['Yusuf a.s. menolak godaan isteri tuannya, tetapi tetap dipenjarakan. Dari situlah baginda mentakwilkan mimpi raja: tujuh tahun menanam, tujuh tahun kemarau, kemudian setahun yang penuh hujan.',
         'Baginda menasihatkan supaya hasil tanaman disimpan dalam tangkainya. Setelah namanya dibersihkan, baginda diberi amanah menjaga perbendaharaan negeri itu.'],
      ay:{ms:'Hendaklah kamu menanam bersungguh-sungguh tujuh tahun berturut-turut, kemudian apa yang kamu ketam biarkanlah dia pada tangkai-tangkainya',ref:'QS Yusuf 12:47'},
      src:[['q','QS Yusuf 12:23–35'],['q','QS Yusuf 12:43–56'],['t','Kejadian 39–41']]},
    {short:'Memaafkan',stage:{k:'card',id:'yusuf',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Yang dizalimi memilih untuk memaafkan',
      p:['Kemarau membawa saudara-saudaranya ke Mesir untuk mendapatkan makanan. Yusuf a.s. mengenali mereka, tetapi mereka tidak mengenalinya.',
         'Apabila baginda akhirnya memperkenalkan diri, mereka mengaku bersalah. Baginda tidak membalas dendam, malah mendoakan keampunan untuk mereka.'],
      ay:{ar:'لَا تَثْرِيبَ عَلَيْكُمُ ٱلْيَوْمَ',ms:'Kamu pada hari ini tidak akan ditempelak atau disalahkan (tentang perbuatan kamu yang telah terlanjur itu)',ref:'QS Yusuf 12:92'},
      src:[['q','QS Yusuf 12:58–93'],['t','Kejadian 42–45']],
      views:[['Islam','Nabi; lambang kesabaran, kesucian dan kemaafan.'],['Yahudi','Penyelamat keluarga Yaakub a.s.; keturunannya menjadi suku Efraim dan Manasye.'],['Kristian','Sering dibaca sebagai gambaran awal Isa a.s.: dikhianati, menderita, lalu diangkat.'],['Akademik','Tiada rekod Mesir yang menyebutnya. Sebahagian sarjana mengaitkan latar kisahnya dengan zaman Hyksos.']]},
    {short:'Bersatu semula',stage:{k:'card',id:'yaakub',tags:['Nabi','Juga bernama Israil','Disebut dalam al-Quran']},
      t:'Seluruh keluarga berpindah ke Mesir',
      p:['Yaakub a.s. dan seluruh keluarganya datang ke Mesir. Yusuf a.s. mendudukkan ibu bapanya di atas singgahsana, dan mimpi zaman kecilnya menjadi nyata.',
         'Menjelang wafat, Yaakub a.s. bertanya kepada anak-anaknya apakah yang akan mereka sembah selepas ketiadaannya. Mereka menjawab: Tuhan yang Maha Esa.'],
      pic:{src:'aamu',w:960,h:734,alt:'Lukisan makam Mesir purba: dua lelaki berjanggut membawa haiwan',
        cap:'Rombongan dari Asia Barat tiba di Mesir, daripada makam Khnumhotep II, abad ke-19 SM. Ini bukan gambar keluarga Yaakub a.s.',by:'Salinan Norman de Garis Davies, 1931',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/544548'},
      ay:{ms:'Wahai ayahku! Inilah dia tafsiran mimpiku dahulu. Sesungguhnya Allah telah menjadikan mimpiku itu benar.',ref:'QS Yusuf 12:100'},
      warn:'Kitab Kejadian 35:19 menyebut Rahel telah wafat lebih awal. Ahli tafsir berbeza sama ada “ibu bapanya” bermaksud ibu kandungnya atau ibu saudaranya.',
      src:[['q','QS Yusuf 12:99–101'],['q','QS al-Baqarah 2:132–133'],['t','Ibn Kathir, Tafsir al-Qur’an al-‘Azim, tafsir QS Yusuf 12:99'],['t','Kejadian 35:19, 46–50']],
      views:[['Islam','Nabi yang mewasiatkan tauhid kepada anak-anaknya.'],['Yahudi','Bapa bangsa ketiga; nama Israel diberi selepas bergelut dengan sosok yang lazim ditafsirkan sebagai malaikat (Kejadian 32:24–28).'],['Kristian','Leluhur dalam salasilah Isa a.s. (Matius 1:2).'],['Akademik','Nama “Israel” pertama kali muncul dalam rekod luar pada Stela Merneptah di Mesir, sekitar 1208 SM.']]}
  ]
});

// Chapter 4: Musa and Harun.
Object.assign(PLACES,{
  madyan:{n:'Madyan',sub:'al-Bad‘, Arab Saudi',iso:'682',lat:28.4747,lon:35.0147,side:'r',info:'Al-Quran menyebut Musa a.s. sampai ke telaga Madyan (QS al-Qasas 28:23). Oasis al-Bad‘ di Wilayah Tabuk lazim dikaitkan dengan Madyan purba.'},
  tur:{n:'Jabal Musa',sub:'Sinai Selatan',iso:'818',lat:28.539,lon:33.975,side:'l',info:'Tradisi mengaitkan gunung ini dengan Tursina. Al-Quran menyebut lembah suci Tuwa dan gunung Tur tanpa menyatakan kedudukannya pada peta.'},
  nebo:{n:'Gunung Nebo',sub:'Jordan',iso:'400',lat:31.768,lon:35.726,side:'r',info:'Kitab Ulangan 34 menyebut Musa a.s. melihat negeri itu dari Gunung Nebo sebelum wafat, dan tiada siapa tahu kuburnya.'}
});

Object.assign(FIGS,{
  qahat:{n:'Qahat',ar:'قاهث',sub:'Anak Lawi',src:'t',info:'Datuk Musa a.s. menurut Kitab Keluaran 6:18–20.'},
  amram:{n:'Imran',ar:'عمران',sub:'Bapa Musa',src:'t',info:'Dalam Bible namanya Amram. Berbeza daripada Imran, bapa Maryam, dalam bab 6.'},
  yukabid:{n:'Yukabid',ar:'يوكابد',sub:'Ibu Musa',src:'t',info:'Al-Quran menceritakan ilham Allah kepada ibu Musa a.s. tanpa menyebut namanya (QS al-Qasas 28:7). Nama Yukabid daripada Kitab Keluaran 6:20 dan riwayat.'},
  miryam:{n:'Miryam',ar:'مريم',sub:'Kakak Musa',src:'t',info:'Al-Quran menyebut saudara perempuan Musa a.s. yang mengekori peti itu (QS al-Qasas 28:11–12) tanpa menyebut namanya. Namanya daripada Kitab Bilangan 26:59.'},
  musa:{n:'Musa',ar:'موسى',sub:'Nabi',src:'q',info:'Kalimullah dan antara Ulul Azmi. Baginda nabi yang paling kerap disebut namanya dalam al-Quran.'},
  harun:{n:'Harun',ar:'هارون',sub:'Nabi',src:'q',info:'Abang Musa a.s., lebih tua tiga tahun menurut Kitab Keluaran 7:7. Dilantik sebagai pembantu atas doa Musa a.s. (QS Taha 20:29–36).'},
  asiyah:{n:'Asiyah',ar:'آسية',sub:'Isteri Firaun',src:'h',info:'Isteri Firaun yang menyelamatkan Musa a.s. Namanya daripada hadis (al-Bukhari 3411).'},
  safura:{n:'Safura',ar:'صفورا',sub:'Isteri Musa',src:'t',info:'Al-Quran menceritakan perkahwinan Musa a.s. di Madyan tanpa menyebut nama isterinya. Nama ini daripada Kitab Keluaran 2:21 dan riwayat.'},
  yusya:{n:'Yusya‘',ar:'يوشع',sub:'Pengganti Musa',src:'h',info:'Pembantu muda Musa a.s. dalam kisah Khidir, menurut hadis (al-Bukhari 122). Beliau memimpin Bani Israil selepas Musa a.s.'}
});

JOURNEYS.push({
  chapter:3,
  title:'Musa dan Harun',
  line:['yaakub','lewi','qahat','amram','yukabid','miryam','harun','musa','safura','yusya'],
  end:{t:'Bani Israil sampai ke pintu negeri yang dijanjikan',p:'Dari Lawi hingga Musa a.s., kemudian Yusya‘ yang meneruskan perjalanan. Tekan mana-mana nama untuk membuka kadnya, atau teruskan sendiri dari Musa a.s. dalam pokok.',go:'musa'},
  stops:[
    {short:'Tertindas',card:'lewi',stage:{k:'tree',chain:['yaakub','lewi','qahat','amram','musa']},
      t:'Tetamu yang menjadi kaum tertindas',
      p:['Keluarga Yaakub a.s. membesar menjadi satu kaum di Mesir. Kemudian datang seorang Firaun yang memecah-belahkan penduduknya, menindas Bani Israil dan membunuh anak-anak lelaki mereka.',
         'Dalam keadaan itulah lahir seorang bayi daripada cabang Lawi.'],
      ay:{ms:'Dan Kami hendak berihsan dengan memberikan pertolongan kepada kaum yang tertindas di negeri itu',ref:'QS al-Qasas 28:5'},
      warn:'Salasilah ini daripada Kitab Keluaran 6 dan ramai sarjana menganggapnya diringkaskan. Al-Quran tidak menamakan Firaun itu, dan sarjana belum sepakat siapa orangnya.',
      src:[['q','QS al-Qasas 28:3–6'],['t','Keluaran 1:8–22, 6:16–20'],['t','Ibn Kathir, Qasas al-Anbiya’, kisah Musa']]},
    {short:'Bayi di sungai',card:'yukabid',stage:{k:'tree',rows:[['amram','yukabid'],['miryam','harun','musa']]},
      t:'Bayi yang dihanyutkan kembali ke pangkuan ibu',
      p:['Allah mengilhamkan kepada ibu Musa supaya menyusukannya, dan melepaskannya ke sungai apabila dia bimbang. Bayi itu dipungut oleh keluarga Firaun sendiri, dan isteri Firaun memujuk supaya dia tidak dibunuh.',
         'Kakaknya mengekori dari jauh. Musa a.s. tidak mahu menyusu dengan orang lain, lalu kakaknya mencadangkan sebuah keluarga. Akhirnya baginda kembali kepada ibunya.'],
      pic:{src:'nile',w:960,h:496,alt:'Foto lama Sungai Nil yang tenang, dengan sebaris pokok di kejauhan',
        cap:'Sungai Nil di Thebes, Mesir.',by:'John Beasley Greene, 1853–54',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/283148'},
      ay:{ms:'(Semoga ia menjadi) cahaya mata bagiku dan bagimu; janganlah kamu membunuhnya',ref:'QS al-Qasas 28:9'},
      warn:'Al-Quran tidak menyebut nama ibu, kakak dan isteri Firaun itu. Nama Asiyah daripada hadis. Kitab Keluaran 2 pula menyebut puteri Firaun yang memungutnya.',
      src:[['q','QS al-Qasas 28:7–13'],['h','Sahih al-Bukhari, Ahadith al-Anbiya’, no. 3411'],['t','Keluaran 2:1–10']]},
    {short:'Madyan',card:'safura',stage:{k:'map',places:['mesir','madyan'],arcs:[['mesir','madyan']],span:22},
      t:'Seorang pelarian di tepi telaga',
      p:['Setelah dewasa, Musa a.s. menumbuk seorang lelaki sehingga mati tanpa niat membunuh. Baginda memohon ampun, lalu meninggalkan Mesir kerana nyawanya diburu.',
         'Di telaga Madyan, baginda menolong dua orang perempuan memberi minum ternakan mereka. Bapa mereka menawarkan perkahwinan dengan salah seorang daripadanya, dengan syarat Musa a.s. bekerja lapan tahun, atau sepuluh jika baginda mahu.'],
      ay:{ms:'Wahai Tuhanku, sesungguhnya aku sangat berhajat kepada sebarang rezeki pemberian yang Engkau berikan',ref:'QS al-Qasas 28:24'},
      warn:'Al-Quran tidak menamakan bapa itu. Pendapat yang masyhur menyebut Nabi Syuaib a.s. Ibn Taimiyyah menolaknya kerana tiada riwayat yang sabit tentangnya, dan ulama lain yang dinukil Ibn Kathir menolaknya kerana jarak zaman.',
      src:[['q','QS al-Qasas 28:15–28'],['t','Ibn Kathir, Tafsir al-Qur’an al-‘Azim, tafsir QS al-Qasas 28:23–28'],['t','Ibn Taimiyyah, Jami‘ ar-Rasa’il, jil. 1, hlm. 61–65, “Risalah fi qissat Syu‘ayb”'],['h','Sahih Muslim, no. 2905'],['t','Keluaran 2:11–22']]},
    {short:'Lembah Tuwa',card:'musa',stage:{k:'map',places:['tur'],span:30},
      t:'Baginda mencari api, lalu mendengar wahyu',
      p:['Dalam perjalanan bersama keluarganya, Musa a.s. melihat api di kejauhan dan pergi mendapatkannya. Di situ baginda diseru dan disuruh menanggalkan kasut, kerana baginda berada di lembah suci Tuwa.',
         'Tongkatnya menjadi ular, dan tangannya putih bersinar. Baginda diutus kepada Firaun, dan memohon supaya Harun a.s. menemaninya.'],
      pic:{src:'tuwa',w:960,h:681,alt:'Foto lama gurun berbatu dengan banjaran gunung di belakangnya',
        cap:'“The Written Valley”, sebuah lembah di Sinai. Lokasi sebenar lembah Tuwa tidak diketahui dengan pasti.',by:'Francis Frith, sekitar 1857',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/260957'},
      ay:{ms:'Sesungguhnya Akulah Allah; tiada tuhan melainkan Aku; oleh itu, sembahlah akan Daku, dan dirikanlah sembahyang untuk mengingati Daku.',ref:'QS Taha 20:14'},
      warn:'Pin Jabal Musa mengikut tradisi, bukan nas al-Quran.',
      src:[['q','QS Taha 20:9–36'],['q','QS al-Qasas 28:29–35'],['h','UNESCO World Heritage Centre, “Saint Catherine Area” (no. 954)'],['t','Keluaran 3–4']]},
    {short:'Sembilan tanda',card:'harun',stage:{k:'grid',num:1,items:[['Tongkat','Dicampakkan, lalu menjadi ular yang nyata (QS al-A‘raf 7:107).'],['Tangan putih','Dikeluarkan dari baju, lalu putih bersinar bagi orang yang melihatnya (QS al-A‘raf 7:108).'],['Kemarau','Firaun dan kaumnya ditimpa musim kemarau (QS al-A‘raf 7:130).'],['Kurang buah','Hasil buah-buahan mereka berkurangan (QS al-A‘raf 7:130).'],['Taufan','Disebut dalam QS al-A‘raf 7:133.'],['Belalang','Disebut dalam QS al-A‘raf 7:133.'],['Kutu','Disebut dalam QS al-A‘raf 7:133.'],['Katak','Disebut dalam QS al-A‘raf 7:133.'],['Darah','Disebut dalam QS al-A‘raf 7:133.']]},
      t:'Sembilan tanda di hadapan Firaun',
      p:['Musa a.s. dan Harun a.s. diutus dengan pesanan supaya bercakap lemah-lembut. Firaun mengumpulkan ahli sihir, tetapi mereka sendiri sujud dan beriman apabila melihat tongkat itu menelan sihir mereka.',
         'Tanda demi tanda datang selepas itu. Setiap kali ditimpa bala, mereka berjanji akan beriman, kemudian memungkiri janji. Tekan setiap tanda untuk melihat ayatnya.'],
      ay:{ms:'Kemudian hendaklah kamu berkata kepadanya, dengan kata-kata yang lemah-lembut, semoga ia beringat atau takut',ref:'QS Taha 20:44'},
      warn:'Al-Quran menyebut sembilan tanda (QS 17:101) tanpa menyenaraikannya dalam satu ayat. Senarai ini satu daripada dua riwayat Ibn ‘Abbas, juga pendapat Mujahid dan Qatadah, dan Ibn Kathir menguatkannya. Kitab Keluaran 7–12 pula menceritakan sepuluh tulah.',
      src:[['q','QS al-Isra’ 17:101'],['q','QS al-A‘raf 7:103–135'],['t','Ibn Kathir, Tafsir al-Qur’an al-‘Azim, tafsir QS al-Isra’ 17:101'],['t','Keluaran 7–12']]},
    {short:'Laut terbelah',stage:{k:'card',id:'musa',tags:['Nabi','Ulul Azmi','Kalimullah']},
      t:'Laut di hadapan, tentera di belakang',
      p:['Musa a.s. membawa Bani Israil keluar pada waktu malam. Firaun mengejar. Apabila kedua-dua pihak saling nampak, pengikut Musa a.s. berkata mereka pasti akan ditawan.',
         'Baginda diperintahkan memukul laut dengan tongkatnya. Laut terbelah, dan setiap bahagiannya seperti gunung yang besar. Bani Israil selamat, manakala Firaun dan tenteranya tenggelam.'],
      ay:{ar:'إِنَّ مَعِىَ رَبِّى سَيَهْدِينِ',ms:'Sesungguhnya aku sentiasa disertai oleh Tuhanku (dengan pemuliharaan dan pertolonganNya), Ia akan menunjuk jalan kepadaku',ref:'QS asy-Syu‘ara’ 26:62'},
      warn:'Teks Arab ayat-ayat ini hanya menyebut “laut” (al-bahr). Tempat sebenar peristiwa ini berlaku masih diperselisihkan.',
      src:[['q','QS asy-Syu‘ara’ 26:52–68'],['q','QS Yunus 10:90–92'],['t','Keluaran 14']],
      views:[['Islam','Kalimullah, antara Ulul Azmi dan penerima Taurat.'],['Yahudi','Nabi teragung (Ulangan 34:10) dan pemberi Taurat; digelar “Moshe Rabbenu”, guru kita.'],['Kristian','Pemberi Hukum; muncul bersama Ilyas a.s. ketika Isa a.s. berubah rupa (Matius 17:3).'],['Akademik','Tiada rekod Mesir yang menyebut Musa a.s. atau peristiwa Keluaran.']]},
    {short:'Empat puluh malam',card:'harun',stage:{k:'signs',big:'30 + 10 malam',ar:'موسى',rows:[['moon',30],['late',10]],cap:'Tiga puluh malam, kemudian digenapkan dengan sepuluh lagi (QS al-A‘raf 7:142).'},
      t:'Taurat diturunkan, dan sebuah patung disembah',
      p:['Musa a.s. pergi menerima Taurat selama empat puluh malam, dan menyerahkan urusan kaumnya kepada Harun a.s. Ketika itulah as-Samiri membuat patung anak lembu, dan ramai yang menyembahnya.',
         'Harun a.s. menegur mereka, tetapi mereka enggan berhenti. Musa a.s. pulang dengan marah, dan patung itu dibakar serta ditaburkan ke laut.'],
      ay:{ms:'Wahai kaumku, sesungguhnya kamu hanya diperdayakan dengan patung itu, dan sesungguhnya Tuhan kamu ialah Allah yang melimpah-limpah rahmatNya',ref:'QS Taha 20:90'},
      warn:'Kitab Keluaran 32 menyebut Harun a.s. sendiri yang membuat patung itu. Al-Quran menafikannya: pembuatnya as-Samiri, dan Harun a.s. menegur kaumnya.',
      src:[['q','QS al-A‘raf 7:142–154'],['q','QS Taha 20:83–98'],['t','Keluaran 24:18, 32']]},
    {short:'Empat puluh tahun',card:'yusya',stage:{k:'map',places:['tur','nebo'],arcs:[['tur','nebo']],span:22},
      t:'Empat puluh tahun di padang pasir',
      p:['Musa a.s. mengajak kaumnya memasuki Tanah Suci, tetapi mereka takut kepada penduduknya dan menyuruh baginda pergi berperang bersama Tuhannya. Mereka pun merayau di padang pasir selama empat puluh tahun.',
         'Menjelang wafat, Musa a.s. memohon didekatkan ke Tanah Suci sejauh lontaran batu. Selepas baginda, Yusya‘ memimpin Bani Israil memasuki negeri itu.'],
      ay:{ms:'Sesungguhnya negeri itu diharamkan kepada mereka memasukinya - selama empat puluh tahun',ref:'QS al-Ma’idah 5:26'},
      warn:'Hadis menyebut kubur baginda di sisi bukit pasir merah, tanpa menamakan tempatnya. Gunung Nebo daripada Kitab Ulangan 34. Garisan menunjukkan urutan tempat, bukan jalan sebenar.',
      src:[['q','QS al-Ma’idah 5:20–26'],['h','Sahih al-Bukhari, no. 1339 dan 3407'],['h','Sahih Muslim, no. 2372'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, kisah Yusya‘'],['t','Ulangan 34:1–6']]}
  ]
});

// Chapter 5: Daud and Sulaiman.
Object.assign(PLACES,{
  ela:{n:'Lembah Ela',sub:'Sokho, Palestin',iso:'275',lat:31.68249,lon:34.97381,side:'r',info:'Tempat pertempuran menurut Kitab 1 Samuel 17:1–2. Al-Quran tidak menamakan medannya.'},
  gat:{n:'Gat',sub:'Tell es-Safi, Palestin',iso:'275',lat:31.70198,lon:34.8474,side:'l',info:'Kota asal Jalut menurut Kitab 1 Samuel 17:4.'},
  maqdis:{n:'Baitulmaqdis',sub:'Palestin',iso:'275',lat:31.778,lon:35.235,side:'r',info:'Kota suci bagi tiga agama, dan tempat Masjid al-Aqsa. Kitab 1 Raja-raja menyebutnya sebagai pusat kerajaan Sulaiman a.s.'},
  marib:{n:'Ma’rib',sub:'Yaman',iso:'887',lat:15.42,lon:45.33,side:'r',info:'Pusat kerajaan Saba purba. Kebanyakan sarjana meletakkan negeri Saba’ di sini; tradisi Ethiopia mengaitkannya dengan Aksum.'},
  karmel:{n:'Gunung Karmel',sub:'Palestin',iso:'275',lat:32.72861,lon:35.04667,side:'l',info:'Tempat Ilyas a.s. berdepan dengan para penyembah Ba‘l, menurut Kitab 1 Raja-raja 18.'},
  baalbek:{n:'Ba‘labak',sub:'Lubnan',iso:'422',lat:34.00667,lon:36.20417,side:'l',info:'Sebahagian riwayat tafsir mengaitkan kaum Ilyas a.s. dengan kota ini. Al-Quran tidak menamakan tempatnya.'},
  ninawa:{n:'Ninawa',sub:'Mosul, Iraq',iso:'368',lat:36.36076,lon:43.15994,side:'r',info:'Kota kaum Yunus a.s. menurut riwayat dan Kitab Yunus. Al-Quran menyebut mereka seratus ribu orang atau lebih (QS as-Saffat 37:147).'}
});

Object.assign(FIGS,{
  bn_samuel:{n:'Samuel',ar:'صموئيل',sub:'Nabi Bani Israil',src:'t',info:'Al-Quran menyebut “seorang nabi mereka” tanpa nama. Kebanyakan ahli tafsir menamakannya Syamwil, iaitu Samuel.'},
  talut:{n:'Talut',ar:'طالوت',sub:'Raja',src:'q',hon:'',info:'Raja pilihan Allah buat Bani Israil (QS al-Baqarah 2:247). Bible menamakannya Saul.'},
  kb_jalut:{n:'Jalut',ar:'جالوت',sub:'Musuh Talut',src:'q',hon:'',info:'Dibunuh oleh Daud a.s. (QS al-Baqarah 2:251). Bible menamakannya Goliat.'},
  nahsyon:{n:'Nahsyon',ar:'نحشون',sub:'Cabang Yahuza',src:'t',info:'Ketua suku Yahuza pada zaman Musa a.s., menurut Kitab Bilangan 1:7.'},
  salmon:{n:'Salmon',ar:'سلمون',sub:'Anak Nahsyon',src:'t',info:'Dikenali terutamanya melalui salasilah.'},
  boaz:{n:'Boaz',ar:'بوعز',sub:'Anak Salmon',src:'t',info:'Suami Rut dalam Kitab Rut, dan moyang Daud a.s.'},
  obed:{n:'Obed',ar:'عوبيد',sub:'Anak Boaz',src:'t',info:'Anak Boaz dan Rut, dan datuk Daud a.s. (Rut 4:17).'},
  isai:{n:'Isya',ar:'إيشا',sub:'Bapa Daud',src:'t',info:'Kitab 1 Samuel 16 menyebutnya orang Betlehem yang mempunyai lapan anak lelaki. Daud a.s. yang bongsu.'},
  daud:{n:'Daud',ar:'داود',sub:'Nabi',src:'q',info:'Nabi dan raja yang menerima Zabur (QS an-Nisa’ 4:163).'},
  sulaiman:{n:'Sulaiman',ar:'سليمان',sub:'Nabi',src:'q',info:'Nabi dan raja, pewaris Daud a.s. (QS an-Naml 27:16).'},
  balqis:{n:'Ratu Saba’',ar:'ملكة سبأ',sub:'Balqis',src:'q',info:'Al-Quran menceritakan kisahnya tanpa menyebut nama. Nama Balqis daripada riwayat ahli tafsir.'},
  rehabeam:{n:'Rahba‘am',ar:'رحبعام',sub:'Anak Sulaiman',src:'t',info:'Raja selepas Sulaiman a.s. menurut Kitab 1 Raja-raja 12.'},
  ilyasnabi:{n:'Ilyas',ar:'إلياس',sub:'Nabi',src:'q',info:'Rasul yang menentang penyembahan Ba‘l (QS as-Saffat 37:123–132).'},
  ilyasa:{n:'Ilyasa’',ar:'اليسع',sub:'Nabi',src:'q',info:'Disebut dalam al-Quran antara orang pilihan (QS Sad 38:48).'},
  yunus:{n:'Yunus',ar:'يونس',sub:'Nabi',src:'q',info:'Digelar Zun-Nun, pemilik ikan (QS al-Anbiya’ 21:87).'}
});

JOURNEYS.push({
  chapter:4,
  title:'Daud dan Sulaiman',
  line:['talut','nahsyon','boaz','obed','isai','daud','sulaiman','ilyasnabi','ilyasa','yunus'],
  end:{t:'Kerajaan berpecah, tetapi para nabi terus diutus',p:'Dari Talut hingga Yunus a.s. Tekan mana-mana nama untuk membuka kadnya, atau teruskan sendiri dari Daud a.s. dalam pokok.',go:'daud'},
  stops:[
    {short:'Talut',stage:{k:'card',id:'talut',tags:['Raja','Disebut dalam al-Quran']},
      t:'Kaum itu meminta seorang raja',
      p:['Lama selepas Musa a.s., Bani Israil dihalau dari kampung halaman mereka. Mereka meminta nabi mereka melantik seorang raja supaya mereka boleh berperang.',
         'Allah memilih Talut. Mereka membantah kerana dia tidak berharta. Jawapannya: Talut diberi kelebihan ilmu dan kekuatan tubuh.'],
      ay:{ms:'Sesungguhnya Allah telah memilihnya (Talut) menjadi raja kamu, dan telah mengurniakannya kelebihan dalam lapangan ilmu pengetahuan dan kegagahan tubuh badan',ref:'QS al-Baqarah 2:247'},
      warn:'Al-Quran tidak menamakan nabi itu. Kebanyakan ahli tafsir menyebutnya Syamwil, iaitu Samuel dalam Bible.',
      src:[['q','QS al-Baqarah 2:246–248'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, “Qissat Syamwil”'],['t','1 Samuel 8–10']]},
    {short:'Jalut',card:'kb_jalut',stage:{k:'map',places:['gat','ela'],arcs:[],span:10},
      t:'Yang sedikit mengalahkan yang ramai',
      p:['Talut menguji tenteranya dengan sebatang sungai: sesiapa yang meminum airnya bukan pengikutnya, kecuali yang menceduk sekadar satu cedukan tangan. Kebanyakan mereka minum, dan yang tinggal hanya sedikit.',
         'Kumpulan kecil itu berdepan dengan Jalut dan tenteranya. Antara mereka ialah Daud a.s., dan bagindalah yang membunuh Jalut.'],
      ay:{ms:'Berapa banyak (yang pernah terjadi), golongan yang sedikit berjaya menewaskan golongan yang banyak dengan izin Allah',ref:'QS al-Baqarah 2:249'},
      warn:'Lembah Ela dan Gat daripada Kitab 1 Samuel 17. Riwayat yang dinukil Ibn Kathir meletakkan peristiwa ini di tempat lain, dekat Marj as-Suffar.',
      src:[['q','QS al-Baqarah 2:249–251'],['t','1 Samuel 17'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, hlm. 300']]},
    {short:'Nasab Daud',card:'isai',stage:{k:'tree',chain:['nahsyon','salmon','boaz','obed','isai','daud']},
      t:'Daripada cabang Yahuza lahir Daud a.s.',
      p:['Dalam bab 3 kita bertemu Yahuza, anak Yaakub a.s. Kitab Rut dan 1 Tawarikh menyusuri keturunannya hingga Isya, bapa Daud a.s.',
         'Nahsyon hidup pada zaman Musa a.s., jadi enam nama ini menghubungkan bab sebelumnya dengan bab ini. Tekan setiap nama untuk mengenalinya.'],
      warn:'Salasilah ini daripada Bible. Jarak masa dari Musa a.s. ke Daud a.s. panjang, jadi kemungkinan ada nama yang tidak disenaraikan.',
      src:[['t','Rut 4:18–22'],['t','1 Tawarikh 2:3–15'],['t','Bilangan 1:7']]},
    {short:'Daud',stage:{k:'card',id:'daud',tags:['Nabi','Raja','Penerima Zabur']},
      t:'Gunung dan burung bertasbih bersamanya',
      p:['Daud a.s. menjadi nabi dan raja. Baginda menerima Zabur. Gunung-ganang dan burung bertasbih bersamanya, dan besi dilembutkan untuknya supaya baginda dapat membuat baju besi.',
         'Walaupun seorang raja, baginda makan daripada hasil kerja tangannya sendiri. Baginda berpuasa sehari dan berbuka sehari, puasa yang paling disukai Allah.'],
      ay:{ms:'Hai gunung-ganang, ulang-ulangilah mengucap tasbih bersama-sama dengan Nabi Daud',ref:'QS Saba’ 34:10'},
      warn:'Bible (2 Samuel 11) menisbahkan satu kisah dosa besar kepada Daud a.s. Ramai ulama Islam menolaknya. Ibn Kathir menyebut kisah seperti itu kebanyakannya diambil daripada Israiliyat, tanpa hadis yang sabit.',
      src:[['q','QS an-Nisa’ 4:163'],['q','QS Saba’ 34:10–11'],['q','QS Sad 38:17–26'],['h','Sahih al-Bukhari, no. 1131 dan 2073'],['t','Ibn Kathir, Tafsir al-Qur’an al-‘Azim, jil. 7, hlm. 60, tafsir QS Sad 38:21–25'],['t','2 Samuel 11']],
      views:[['Islam','Nabi, raja dan khalifah di bumi (QS Sad 38:26); penerima Zabur.'],['Yahudi','Raja teragung; Mesias yang dinanti mesti daripada keturunannya.'],['Kristian','Isa a.s. digelar “Anak Daud”; Mazmur dibaca sebagai nubuat tentangnya.'],['Akademik','Inskripsi Tel Dan (abad ke-9 SM) menyebut “Keluarga Daud”. Saiz sebenar kerajaannya masih dibahaskan.']]},
    {short:'Sulaiman',stage:{k:'card',id:'sulaiman',tags:['Nabi','Raja','Disebut dalam al-Quran']},
      t:'Raja yang tersenyum mendengar kata semut',
      p:['Sulaiman a.s. mewarisi Daud a.s. Sejak zaman bapanya lagi, baginda diberi kefahaman untuk menghukum dengan lebih tepat. Angin bertiup menurut perintahnya, dan jin, manusia serta burung berhimpun dalam tenteranya.',
         'Ketika angkatan itu menghampiri lembah semut, seekor semut menyuruh yang lain masuk ke sarang. Baginda tersenyum mendengarnya, lalu berdoa supaya sentiasa bersyukur.'],
      ay:{ms:'Wahai Tuhanku, ilhamkanlah daku supaya tetap bersyukur akan nikmatMu yang Engkau kurniakan kepadaku dan kepada ibu bapaku',ref:'QS an-Naml 27:19'},
      warn:'Bible (1 Raja-raja 11) menyebut Sulaiman a.s. menyembah berhala pada usia tua. Al-Quran menegaskan Sulaiman a.s. tidak kufur (QS 2:102).',
      src:[['q','QS al-Anbiya’ 21:78–82'],['q','QS an-Naml 27:15–19'],['q','QS al-Baqarah 2:102'],['t','1 Raja-raja 1–11']],
      views:[['Islam','Nabi dan raja; kerajaannya mukjizat; tidak pernah kufur.'],['Yahudi','Raja yang bijaksana dan pembina Rumah Ibadat Pertama.'],['Kristian','Leluhur Isa a.s. dalam salasilah Matius 1:6–7.'],['Akademik','Tiada inskripsi sezaman yang menyebut Sulaiman a.s. Binaan di Megiddo, Hazor dan Gezer pernah dikaitkan dengannya, tetapi tarikhnya dipertikaikan.']]},
    {short:'Ratu Saba’',card:'balqis',stage:{k:'map',places:['maqdis','marib'],arcs:[['maqdis','marib']]},
      t:'Sepucuk surat kepada Ratu Saba’',
      p:['Burung hud-hud membawa berita tentang sebuah negeri yang diperintah oleh seorang ratu, dan rakyatnya menyembah matahari. Sulaiman a.s. mengirim surat, menyeru mereka supaya datang berserah diri.',
         'Ratu itu berbincang dengan para pembesarnya, menghantar hadiah, kemudian datang sendiri. Di istana Sulaiman a.s. dia menyangka lantai kaca itu air. Akhirnya dia beriman kepada Allah.'],
      ay:{ms:'aku berserah diri memeluk Islam bersama-sama Nabi Sulaiman, kepada Allah Tuhan sekalian alam',ref:'QS an-Naml 27:44'},
      warn:'Al-Quran tidak menyebut nama ratu itu atau perkahwinannya dengan Sulaiman a.s. Kedudukan Saba’ di Yaman ialah pandangan kebanyakan sarjana.',
      src:[['q','QS an-Naml 27:20–44'],['h','UNESCO World Heritage Centre, “Landmarks of the Ancient Kingdom of Saba, Marib” (no. 1700)'],['t','1 Raja-raja 10:1–13']]},
    {short:'Baitulmaqdis',card:'sulaiman',stage:{k:'map',places:['maqdis'],span:30},
      t:'Tongkat yang dimakan anai-anai',
      p:['Hadis menceritakan Sulaiman a.s. membina Baitulmaqdis, kemudian memohon tiga perkara daripada Allah. Antaranya, sesiapa yang datang ke masjid itu semata-mata untuk bersolat akan keluar bersih daripada dosanya.',
         'Baginda wafat dalam keadaan bersandar pada tongkatnya. Para jin terus bekerja tanpa menyedarinya, sehingga anai-anai memakan tongkat itu dan baginda rebah. Jelaslah bahawa jin tidak mengetahui perkara ghaib.'],
      pic:{src:'dome',w:960,h:587,alt:'Foto lama Qubbat as-Sakhrah di Baitulmaqdis',
        cap:'Qubbat as-Sakhrah di perkarangan Masjid al-Aqsa. Bangunan ini didirikan pada abad ke-7 M, bukan pada zaman Sulaiman a.s.',by:'Maxime Du Camp, 1850',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/263232'},
      ay:{ms:'Setelah Kami tetapkan berlakunya kematian Nabi Sulaiman, tidak ada yang menunjukkan kepada mereka tentang kematiannya melainkan semut putih (anai-anai) yang telah memakan tongkatnya.',ref:'QS Saba’ 34:14'},
      warn:'Hadis lain menyebut Masjid al-Aqsa didirikan empat puluh tahun selepas Masjidil Haram. Sebab itu ramai ulama memahami bahawa Sulaiman a.s. membinanya semula.',
      src:[['q','QS Saba’ 34:12–14'],['h','Sunan an-Nasa’i, no. 693'],['h','Sahih al-Bukhari, no. 3366'],['h','UNESCO World Heritage Centre, “Old City of Jerusalem and its Walls” (no. 148)']]},
    {short:'Kerajaan berpecah',card:'yunus',stage:{k:'map',places:['karmel','baalbek','ninawa'],arcs:[]},
      t:'Selepas Sulaiman a.s., tiga orang nabi',
      p:['Menurut Bible, kerajaan itu berpecah dua pada zaman Rahba‘am, anak Sulaiman a.s. Sesudah itu Ilyas a.s. diutus kepada kaum yang menyembah berhala Ba‘l, dan Ilyasa’ a.s. meneruskan dakwah selepasnya.',
         'Yunus a.s. pula meninggalkan kaumnya dalam keadaan marah, lalu ditelan ikan. Baginda berdoa dalam kegelapan, dan diselamatkan. Kaumnya beriman, dan azab ditarik daripada mereka.'],
      pic:{src:'yunus',w:866,h:608,alt:'Foto lama bukit dengan sebuah masjid bermenara',
        cap:'Bukit Nabi Yunus di Mosul, di tapak Ninawa purba.',by:'American Colony, 1932',from:'Library of Congress',url:'https://www.loc.gov/item/2019707004/'},
      ay:{ms:'Sesungguhnya tiada Tuhan (yang dapat menolong) melainkan Engkau (ya Allah)! Maha Suci Engkau (daripada melakukan aniaya, tolongkanlah daku)! Sesungguhnya aku adalah dari orang-orang yang menganiaya diri sendiri',ref:'QS al-Anbiya’ 21:87'},
      warn:'Ketiga-tiga pin daripada riwayat dan Bible. Al-Quran tidak menamakan tempat-tempat ini.',
      src:[['q','QS as-Saffat 37:123–132, 37:139–148'],['q','QS al-An‘am 6:85–86'],['q','QS Yunus 10:98'],['t','1 Raja-raja 12, 18'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, hlm. 273–285']]}
  ]
});

// Chapter 6: Zakaria, Yahya and Isa.
Object.assign(PLACES,{
  betlehem:{n:'Betlehem',sub:'Palestin',iso:'275',lat:31.7043,lon:35.2075,side:'l',info:'Tempat kelahiran Isa a.s. menurut Injil Matius dan Lukas. Gereja Kelahiran berdiri di sini.'},
  nazaret:{n:'Nazaret',sub:'Galilea',iso:'275',lat:32.7,lon:35.3,side:'l',info:'Tempat Isa a.s. membesar menurut Injil Lukas 4:16. Al-Quran tidak menyebutnya.'}
});

Object.assign(FIGS,{
  imran:{n:'Imran',ar:'عمران',sub:'Bapa Maryam',src:'q',info:'Bapa Maryam (QS at-Tahrim 66:12). Kebanyakan ahli tafsir memahami “keluarga Imran” dalam QS Ali ‘Imran 3:33 sebagai keluarganya; ada yang memahaminya sebagai keluarga Imran, bapa Musa a.s.'},
  hannah:{n:'Hannah',ar:'حنة',sub:'Ibu Maryam',src:'t',info:'Al-Quran menyebutnya “isteri Imran” (QS Ali ‘Imran 3:35). Nama Hannah daripada riwayat ahli tafsir.'},
  isyak:{n:'Isya’',ar:'أشياع',sub:'Isteri Zakaria',src:'t',info:'Ibu Yahya a.s. Injil Lukas menamakannya Elisabet. Jumhur menyebutnya kakak Maryam; pendapat lain, ibu saudaranya.'},
  zakaria:{n:'Zakaria',ar:'زكريا',sub:'Nabi',src:'q',info:'Penjaga Maryam di mihrab, dan bapa Yahya a.s. (QS Ali ‘Imran 3:37–39).'},
  yahya:{n:'Yahya',ar:'يحيى',sub:'Nabi',src:'q',info:'Nama yang belum pernah diberikan kepada sesiapa sebelumnya (QS Maryam 19:7).'},
  maryam:{n:'Maryam',ar:'مريم',sub:'Ibu Isa',src:'q',hon:'',info:'Satu-satunya wanita yang disebut namanya dalam al-Quran. Surah ke-19 dinamakan sempena beliau.'},
  isa:{n:'Isa',ar:'عيسى',sub:'Nabi',src:'q',info:'Al-Masih, dilahirkan tanpa bapa (QS Ali ‘Imran 3:45–47). Ulama menyenaraikannya antara rasul Ulul Azmi.'},
  kr_hawari:{n:'Hawariyyun',ar:'الحواريون',sub:'Penolong Isa',src:'q',info:'Para penolong Isa a.s. Al-Quran tidak menyebut nama dan bilangan mereka.'}
});

JOURNEYS.push({
  chapter:5,
  title:'Zakaria, Yahya dan Isa',
  line:['imran','hannah','maryam','zakaria','isyak','yahya','isa','kr_hawari'],
  end:{t:'Rantai nabi Bani Israil berakhir di sini',p:'Isa a.s. membawa berita gembira tentang seorang rasul yang akan datang selepasnya. Untuk mengenali rasul itu, bab terakhir kembali kepada Ismail a.s. Tekan mana-mana nama untuk membuka kadnya.',go:'isa'},
  stops:[
    {short:'Nazar',card:'hannah',stage:{k:'tree',rows:[['imran','hannah'],['maryam']]},
      t:'Nazar seorang ibu',
      p:['Isteri Imran bernazar: anak dalam kandungannya akan diserahkan untuk berkhidmat kepada Allah. Apabila bayi itu lahir, ternyata perempuan. Dia menamakannya Maryam dan memohon perlindungan Allah untuknya.',
         'Allah menerima nazar itu dengan baik.'],
      ay:{ms:'Tuhanku! Sesungguhnya aku nazarkan kepadaMu anak yang ada dalam kandunganku sebagai seorang yang bebas (dari segala urusan dunia untuk berkhidmat kepadaMu semata-mata)',ref:'QS Ali ‘Imran 3:35'},
      warn:'Al-Quran menyebutnya “isteri Imran”. Nama Hannah daripada riwayat ahli tafsir. Tradisi Kristian menamakan ibu bapa Maryam Anna dan Yoakim, berdasarkan Protoevangelium Yakobus (abad ke-2), yang bukan sebahagian daripada Bible.',
      src:[['q','QS Ali ‘Imran 3:33–37'],['q','QS at-Tahrim 66:12'],['t','at-Tabari, Jami‘ al-Bayan, tafsir QS Ali ‘Imran 3:35']]},
    {short:'Mihrab',card:'zakaria',stage:{k:'map',places:['maqdis'],span:30},
      t:'Rezeki di dalam mihrab',
      p:['Beberapa orang berebut untuk menjaga Maryam, lalu mereka membuat undian dengan mencampakkan qalam. Zakaria a.s. yang mendapat amanah itu.',
         'Setiap kali baginda masuk ke mihrab, ada rezeki di sisi Maryam. Baginda bertanya dari mana datangnya. Jawapan Maryam ringkas: daripada Allah.'],
      pic:{src:'court',w:960,h:636,alt:'Foto lama perkarangan luas dengan pokok, gerbang batu dan sebuah menara',
        cap:'Perkarangan Masjid al-Aqsa, Baitulmaqdis, berabad-abad selepas zaman Maryam.',by:'John Anthony, 1857',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/270443'},
      ay:{ms:'Ialah dari Allah, sesungguhnya Allah memberikan rezeki kepada sesiapa yang dikehendakiNya dengan tidak dikira',ref:'QS Ali ‘Imran 3:37'},
      warn:'Al-Quran tidak menamakan tempat mihrab itu. Riwayat ahli tafsir mengaitkannya dengan Baitulmaqdis.',
      src:[['q','QS Ali ‘Imran 3:37, 3:44'],['t','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, kisah Zakaria dan Yahya']]},
    {short:'Doa Zakaria',card:'zakaria',stage:{k:'tree',rows:[['zakaria','isyak'],['yahya']]},
      t:'Doa seorang lelaki tua',
      p:['Melihat rezeki itu, Zakaria a.s. berdoa memohon zuriat yang baik. Tulangnya sudah lemah, rambutnya sudah beruban, dan isterinya mandul.',
         'Doanya dimakbulkan dengan seorang anak bernama Yahya. Sebagai tanda, baginda tidak dapat bercakap dengan orang ramai selama tiga malam, walaupun sihat.'],
      ay:{ms:'Sesungguhnya telah lemahlah tulang-tulangku, dan telah putih melepaklah uban kepalaku; dan aku - wahai Tuhanku - tidak pernah merasa hampa dengan doa permohonanku kepadaMu.',ref:'QS Maryam 19:4'},
      src:[['q','QS Ali ‘Imran 3:38–41'],['q','QS Maryam 19:2–11'],['q','QS al-Anbiya’ 21:89–90'],['t','Lukas 1:5–25']]},
    {short:'Yahya',stage:{k:'card',id:'yahya',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Diberi hikmat sejak kanak-kanak',
      p:['Yahya a.s. disuruh berpegang teguh kepada Kitab, dan diberi hikmat ketika masih kecil. Baginda dikurniai rahmat daripada Allah, bertakwa, dan taat kepada ibu bapanya.',
         'Dalam hadis Mikraj, Nabi ﷺ bertemu Yahya a.s. dan Isa a.s. di langit kedua. Mereka disebut sebagai dua anak khalah, iaitu sepupu sebelah ibu.'],
      ay:{ms:'Wahai Yahya, terimalah Kitab itu (serta amalkanlah) dengan bersungguh-sungguh!',ref:'QS Maryam 19:12'},
      src:[['q','QS Maryam 19:7, 19:12–15'],['q','QS Ali ‘Imran 3:39'],['h','Sahih al-Bukhari, Manaqib al-Ansar, no. 3887'],['t','Lukas 1; Markus 6:14–29']],
      views:[['Islam','Nabi; dibunuh secara zalim menurut riwayat.'],['Yahudi','Tidak disebut dalam kesusasteraan rabinik klasik. Josephus, sejarawan Yahudi abad pertama, menyebutnya sebagai orang baik yang dihukum mati oleh Herodes Antipas.'],['Kristian','Yohanes Pembaptis, yang membuka jalan bagi Isa a.s. dan membaptisnya di Sungai Jordan.'],['Akademik','Disebut oleh Josephus (Antiquities 18.116–119), dan antara tokoh Injil yang paling kukuh kesejarahannya.']]},
    {short:'Maryam',stage:{k:'card',id:'maryam',tags:['Ibu Isa a.s.','Disebut dalam al-Quran']},
      t:'Malaikat datang kepada Maryam',
      p:['Maryam mengasingkan diri di sebuah tempat di sebelah timur. Malaikat datang kepadanya dalam rupa manusia, membawa khabar tentang seorang anak lelaki yang suci.',
         'Beliau kehairanan, kerana tiada lelaki pernah menyentuhnya. Jawapannya: perkara itu mudah bagi Allah.'],
      ay:{ms:'Bagaimanakah aku akan beroleh seorang anak lelaki, padahal aku tidak pernah disentuh oleh seorang lelaki pun, dan aku pula bukan perempuan jahat?',ref:'QS Maryam 19:20'},
      src:[['q','QS Ali ‘Imran 3:42–47'],['q','QS Maryam 19:16–21'],['t','Lukas 1:26–38']],
      views:[['Islam','Dipilih dan disucikan melebihi wanita seluruh alam (QS Ali ‘Imran 3:42); melahirkan Isa a.s. tanpa suami; bukan ilahi.'],['Yahudi','Tiada kedudukan khusus dalam sumber Yahudi klasik.'],['Kristian','Ibu Isa a.s.; Katolik dan Ortodoks memuliakannya sebagai Theotokos (Ibu Tuhan).'],['Akademik','Maklumat sejarah tentangnya terhad kepada Injil dan tradisi kemudian.']]},
    {short:'Kelahiran',card:'isa',stage:{k:'map',places:['nazaret','betlehem','maqdis'],arcs:[],span:14},
      t:'Di pangkal sebatang pohon tamar',
      p:['Maryam membawa kandungannya ke tempat yang jauh. Ketika sakit bersalin di pangkal pohon tamar, beliau disuruh menggegar batangnya supaya buahnya gugur, dan ada anak sungai mengalir berhampiran.',
         'Apabila beliau pulang membawa bayi itu, kaumnya menuduhnya. Maryam hanya menunjuk kepada bayinya, dan bayi itu sendiri yang menjawab.'],
      pic:{src:'nazareth',w:900,h:591,alt:'Litograf pekan di lereng bukit dengan beberapa orang di hadapannya',
        cap:'Nazaret pada abad ke-19.',by:'Louis Haghe, berdasarkan karya David Roberts, 1842',from:'Wellcome Collection',url:'https://wellcomecollection.org/works/um6w2a7s'},
      ay:{ar:'إِنِّى عَبْدُ ٱللَّهِ ءَاتَىٰنِىَ ٱلْكِتَٰبَ وَجَعَلَنِى نَبِيًّا',ms:'Sesungguhnya aku ini hamba Allah; Ia telah memberikan kepadaku Kitab (Injil), dan Ia telah menjadikan daku seorang Nabi.',ref:'QS Maryam 19:30'},
      warn:'Al-Quran tidak menamakan tempat kelahiran ini. Betlehem dan Nazaret daripada Injil.',
      src:[['q','QS Maryam 19:22–33'],['t','Matius 2:1'],['t','Lukas 2:4–7, 4:16'],['h','UNESCO World Heritage Centre, “Birthplace of Jesus: Church of the Nativity and the Pilgrimage Route, Bethlehem” (no. 1433)']]},
    {short:'Mukjizat',card:'kr_hawari',stage:{k:'grid',items:[['Buaian','Bercakap ketika masih bayi (QS al-Ma’idah 5:110).'],['Burung tanah liat','Dibentuk daripada tanah, ditiup, lalu menjadi burung dengan izin Allah (QS Ali ‘Imran 3:49).'],['Orang buta','Menyembuhkan orang yang buta sejak lahir, dengan izin Allah (QS Ali ‘Imran 3:49; al-Ma’idah 5:110).'],['Penyakit sopak','Menyembuhkan pesakit sopak, dengan izin Allah (QS Ali ‘Imran 3:49; al-Ma’idah 5:110).'],['Orang mati','Menghidupkan orang mati, dengan izin Allah (QS Ali ‘Imran 3:49).'],['Berita tersembunyi','Memberitahu apa yang mereka makan dan simpan di rumah (QS Ali ‘Imran 3:49).'],['Hidangan','Hawariyyun meminta hidangan dari langit, lalu baginda berdoa memohonnya (QS al-Ma’idah 5:112–115).']]},
      t:'Injil, mukjizat, dan para penolong',
      p:['Isa a.s. diutus kepada Bani Israil dengan Injil, mengesahkan Taurat yang datang sebelumnya. Al-Quran menyebut beberapa mukjizatnya, dan menegaskan bahawa ia berlaku dengan izin Allah. Tekan setiap satu untuk melihat ayatnya.',
         'Ramai yang menolak. Baginda bertanya siapakah yang akan menolongnya, dan sekumpulan pengikut setia menyahut. Mereka dipanggil Hawariyyun.'],
      ay:{ms:'Kamilah penolong-penolong (utusan) Allah. Kami telah beriman kepada Allah',ref:'QS Ali ‘Imran 3:52'},
      warn:'Al-Quran tidak menyebut nama dan bilangan Hawariyyun. Injil Matius 10 menyenaraikan dua belas orang.',
      src:[['q','QS Ali ‘Imran 3:48–53'],['q','QS al-Ma’idah 5:110–115'],['t','Matius 10:2–4']]},
    {short:'Diangkat',stage:{k:'card',id:'isa',tags:['Nabi','Ulul Azmi','al-Masih']},
      t:'Diangkat, dan membawa khabar tentang Ahmad',
      p:['Al-Quran menyatakan Isa a.s. tidak dibunuh dan tidak disalib, tetapi diangkat oleh Allah kepada-Nya. Hadis menyebut baginda akan turun semula menjelang kiamat.',
         'Sebelum itu, baginda memberitahu Bani Israil tentang seorang rasul yang akan datang selepasnya. Kisah rasul itu bermula di lembah yang lain, dengan Ismail a.s.'],
      ay:{ms:'memberikan berita gembira dengan kedatangan seorang Rasul yang akan datang kemudian daripadaku - bernama: Ahmad',ref:'QS as-Saff 61:6'},
      src:[['q','QS an-Nisa’ 4:157–159'],['q','QS as-Saff 61:6'],['h','Sahih al-Bukhari, no. 2476, 3442 dan 3448']],
      views:[['Islam','Nabi dan rasul, bukan anak Tuhan; tidak disalib; akan turun semula.'],['Yahudi','Tidak diterima sebagai Mesias.'],['Kristian','Anak Tuhan dan Mesias daripada keturunan Daud; disalib dan bangkit semula.'],['Akademik','Majoriti sejarawan menerimanya sebagai tokoh sejarah, seorang Yahudi abad pertama di Galilea; disebut oleh Josephus dan Tacitus.']]}
  ]
});

// Chapter 7: from Ismail to Muhammad, along the other branch.
Object.assign(FIGS,{
  nabit:{n:'Nabit',ar:'نابت',sub:'Anak Ismail',src:'t',info:'Anak sulung Ismail a.s. menurut Ibn Ishaq dan Kitab Kejadian 25:13. Pokok ini mengikut nasab melaluinya.'},
  qaidar:{n:'Qaidar',ar:'قيذر',sub:'Anak Ismail',src:'t',info:'Sebahagian ahli nasab menyusuri Adnan melalui Qaidar, bukan Nabit.'},
  yasyjubnb:{n:'Yasyjub',ar:'يشجب',sub:'Anak Nabit',src:'h',info:'Dikenali terutamanya melalui salasilah yang diriwayatkan Ibn Ishaq.'},
  yarubnb:{n:'Ya‘rub',ar:'يعرب',sub:'Anak Yasyjub',src:'h',info:'Dikenali terutamanya melalui salasilah yang diriwayatkan Ibn Ishaq.'},
  tairah:{n:'Tairah',ar:'تيرح',sub:'Anak Ya‘rub',src:'h',info:'Dikenali terutamanya melalui salasilah yang diriwayatkan Ibn Ishaq.'},
  nahurnb:{n:'Nahur',ar:'ناحور',sub:'Anak Tairah',src:'h',info:'Senama dengan datuk Ibrahim a.s. dalam bab 2, tetapi orang yang berbeza.'},
  muqawwim:{n:'Muqawwim',ar:'مقوم',sub:'Anak Nahur',src:'h',info:'Dikenali terutamanya melalui salasilah yang diriwayatkan Ibn Ishaq.'},
  udad:{n:'Udad',ar:'أدد',sub:'Anak Muqawwim',src:'h',info:'Bapa Adnan. Ibn Hisyam mencatat bahawa ada juga yang menyebutnya Udd.'},
  adnan:{n:'Adnan',ar:'عدنان',sub:'Generasi 1',src:'h',info:'Leluhur Arab utara. Nasab Nabi ﷺ hingga Adnan disepakati ulama; sebelum Adnan, ahli nasab berselisih.'},
  maadd:{n:'Ma‘add',ar:'معد',sub:'Generasi 2',src:'h',info:'Namanya kemudian menjadi nama umum bagi Arab utara dalam puisi Arab awal.'},
  nizar:{n:'Nizar',ar:'نزار',sub:'Generasi 3',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  mudar:{n:'Mudar',ar:'مضر',sub:'Generasi 4',src:'h',info:'Leluhur banyak kabilah Hijaz dan Najd, termasuk Quraisy.'},
  ilyas:{n:'Ilyas',ar:'إلياس',sub:'Generasi 5',src:'h',info:'Senama dengan Nabi Ilyas a.s. dalam bab 5, tetapi orang yang berbeza.'},
  mudrikah:{n:'Mudrikah',ar:'مدركة',sub:'Generasi 6',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  khuzaimah:{n:'Khuzaimah',ar:'خزيمة',sub:'Generasi 7',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  kinanah:{n:'Kinanah',ar:'كنانة',sub:'Generasi 8',src:'h',info:'Leluhur Bani Kinanah. Hadis Muslim menyebut Allah memilih Kinanah daripada keturunan Ismail a.s.'},
  nadr:{n:'an-Nadr',ar:'النضر',sub:'Generasi 9',src:'h',info:'Ibn Hisyam menyebutnya sebagai Quraisy. Pendapat lain menyebut Fihr.'},
  malik:{n:'Malik',ar:'مالك',sub:'Generasi 10',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  fihr:{n:'Fihr',ar:'فهر',sub:'Generasi 11',src:'h',info:'Dianggap oleh sebahagian ahli nasab sebagai Quraisy yang pertama.'},
  ghalib:{n:'Ghalib',ar:'غالب',sub:'Generasi 12',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  luay:{n:'Lu’ay',ar:'لؤي',sub:'Generasi 13',src:'h',info:'Dikenali terutamanya melalui salasilah.'},
  kaab:{n:'Ka‘b',ar:'كعب',sub:'Generasi 14',src:'h',info:'Riwayat menyebut beliau mengumpulkan kaumnya pada hari Jumaat untuk berkhutbah.'},
  murrah:{n:'Murrah',ar:'مرة',sub:'Generasi 15',src:'h',info:'Nasab Abu Bakar as-Siddiq bertemu dengan nasab Nabi ﷺ di sini.'},
  kilab:{n:'Kilab',ar:'كلاب',sub:'Generasi 16',src:'h',info:'Nasab Aminah, ibu Nabi ﷺ, bertemu di sini.'},
  qusay:{n:'Qusay',ar:'قصي',sub:'Penyatu Quraisy',src:'h',info:'Menyatukan Quraisy, menguasai Makkah dan mengasaskan Dar an-Nadwah, tempat mereka bermesyuarat.'},
  abdmanaf:{n:'Abdu Manaf',ar:'عبد مناف',sub:'Anak Qusay',src:'h',info:'Leluhur Bani Hasyim dan Bani Umayyah.'},
  hasyim:{n:'Hasyim',ar:'هاشم',sub:'Bani Hasyim',src:'h',info:'Dikatakan orang pertama yang mengatur dua rombongan dagang Quraisy, musim sejuk dan musim panas. Wafat di Gaza.'},
  abdmuttalib:{n:'Abdul Muttalib',ar:'عبد المطلب',sub:'Datuk Nabi ﷺ',src:'h',info:'Menggali semula telaga Zamzam yang telah lama tertimbus.'},
  abdullah:{n:'Abdullah',ar:'عبد الله',sub:'Bapa Nabi ﷺ',src:'h',info:'Wafat ketika Nabi ﷺ masih dalam kandungan, menurut Ibn Ishaq. Al-Waqidi menyebut tempatnya Madinah.'},
  aminah:{n:'Aminah',ar:'آمنة',sub:'Ibu Nabi ﷺ',src:'h',info:'Aminah binti Wahb daripada Bani Zuhrah. Wafat di al-Abwa’ ketika Nabi ﷺ berusia enam tahun.'},
  muhammad:{n:'Muhammad ﷺ',ar:'محمد',sub:'Nabi penutup',src:'q',hon:'',info:'Rasul Allah dan penutup segala nabi (QS al-Ahzab 33:40).'}
});

JOURNEYS.push({
  chapter:6,
  title:'Dari Ismail ke Muhammad\u00a0ﷺ',
  line:['ismail','nabit','adnan','mudar','kinanah','fihr','qusay','hasyim','abdmuttalib','muhammad'],
  end:{t:'Dari Adam a.s. ke Muhammad\u00a0ﷺ',p:'Tujuh bab, daripada manusia pertama hingga nabi penutup. Sebahagian rantai ini disepakati ulama, sebahagian lagi daripada riwayat dan Kitab Kejadian. Tekan mana-mana nama untuk membuka kadnya. Kisah selepas wahyu pertama diteruskan dalam Cahaya dari Hira’.',go:'muhammad'},
  stops:[
    {short:'Zamzam',card:'hajar',stage:{k:'map',places:['makkah'],span:44},
      t:'Kembali ke lembah tanpa tanaman',
      p:['Bab ini kembali ke tempat bab 2 berakhir. Ibrahim a.s. meninggalkan Hajar dan bayi mereka, Ismail a.s., di lembah Makkah yang kosong, lalu berdoa untuk mereka.',
         'Apabila air habis, Hajar berlari antara Safa dan Marwah tujuh kali mencari pertolongan. Kemudian air Zamzam terpancar. Sa‘i dalam haji dan umrah mengingatkan kisah ini.'],
      ay:{ms:'Wahai Tuhan kami! Sesungguhnya aku telah menempatkan sebahagian dari zuriat keturunanku di sebuah lembah (Tanah Suci Makkah) yang tidak tanaman padanya, di sisi rumahMu',ref:'QS Ibrahim 14:37'},
      warn:'Al-Quran tidak menyebut nama Hajar; kisah ini daripada hadis. Kitab Kejadian 21 menceritakan kisah yang serupa, tetapi di padang gurun Bersyeba dan Paran.',
      src:[['q','QS Ibrahim 14:37'],['h','Sahih al-Bukhari, Ahadith al-Anbiya’, no. 3364'],['t','Kejadian 21:14–21']]},
    {short:'Kaabah',stage:{k:'card',id:'ismail',tags:['Nabi','Disebut dalam al-Quran']},
      t:'Seorang bapa dan anaknya meninggikan Kaabah',
      p:['Kabilah Jurhum, yang menurut Ibn Ishaq datang dari Yaman, menetap di situ kerana air Zamzam. Ismail a.s. membesar dalam kalangan mereka, belajar bahasa Arab daripada mereka, dan berkahwin dengan wanita Jurhum.',
         'Kemudian Ibrahim a.s. datang, dan mereka berdua meninggikan binaan Kaabah. Sambil bekerja, mereka berdoa supaya seorang rasul diutus daripada kalangan zuriat mereka.'],
      pic:{src:'haram',w:740,h:590,alt:'Lukisan manuskrip lama yang menunjukkan pelan Masjidil Haram dengan Kaabah di tengahnya',
        cap:'Masjidil Haram dalam Futuh al-Haramain, sebuah panduan haji.',by:'Teks Muhyi al-Din Lari, naskhah pertengahan abad ke-16',from:'The Met',url:'https://www.metmuseum.org/art/collection/search/448692'},
      ay:{ar:'رَبَّنَا تَقَبَّلْ مِنَّآ',ms:'Wahai Tuhan kami! Terimalah daripada kami (amal kami)',ref:'QS al-Baqarah 2:127'},
      src:[['q','QS al-Baqarah 2:125–129'],['q','QS Maryam 19:54–55'],['q','QS as-Saffat 37:99–113'],['h','Sahih al-Bukhari, Ahadith al-Anbiya’, no. 3364'],['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, kisah Jurhum dan Qatura’']],
      views:[['Islam','Nabi dan rasul; leluhur Nabi Muhammad ﷺ; anak yang hendak dikorbankan menurut majoriti ulama.'],['Yahudi','Yishmael diberkati menjadi bangsa besar dengan dua belas pemimpin (Kejadian 17:20), tetapi perjanjian diteruskan melalui Ishaq a.s.'],['Kristian','Paulus menggunakan Hajar dan Sarah sebagai kiasan bagi dua perjanjian (Galatia 4:21–31).'],['Akademik','Kabilah Qedar (abad ke-8 dan ke-7 SM) dan Nebayot (abad ke-7 SM) disebut dalam inskripsi Asyur sebagai kabilah Arab utara.']]},
    {short:'Anak-anak Ismail',card:'nabit',stage:{k:'tree',rows:[['ismail'],['nabit','qaidar']]},
      t:'Dua belas anak, dua yang paling diingati',
      p:['Seperti Yaakub a.s., Ismail a.s. juga dikatakan mempunyai dua belas anak lelaki. Ibn Ishaq dan Kitab Kejadian sama-sama menyenaraikan mereka.',
         'Dua nama paling kerap disebut ahli nasab: Nabit, anak sulung, dan Qaidar. Ibn Kathir menyebut Arab Hijaz bernasab kepada kedua-duanya.'],
      warn:'Ahli nasab berselisih sama ada Adnan daripada Nabit atau Qaidar. Pokok Induk mengikut Ibn Ishaq, iaitu melalui Nabit.',
      src:[['t','Kejadian 25:12–16'],['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, “Awlad Isma‘il wa nasab ummihim”'],['h','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, “Bab dhikr Bani Isma‘il”'],['h','at-Tabari, Tarikh al-Rusul wa al-Muluk, jil. 2, hlm. 272 (teks OpenITI)']]},
    {short:'Bahagian yang kabur',card:'adnan',stage:{k:'grid',ids:['ismail','nabit','yasyjubnb','yarubnb','tairah','nahurnb','muqawwim','udad','adnan']},
      t:'Dari Ismail a.s. ke Adnan: bahagian yang kabur',
      p:['Inilah antara bahagian salasilah yang paling tidak pasti. Riwayat Ibn Ishaq memberi tujuh nama antara Ismail a.s. dan Adnan, dan riwayat lain memberi bilangan serta nama yang berbeza.',
         'Ulama sepakat tentang nasab Nabi ﷺ hingga Adnan, dan bahawa Adnan daripada keturunan Ismail a.s. Yang diperselisihkan ialah nama dan bilangan generasi di antara mereka: ada yang menyebut tujuh, ada yang menyebut hingga empat puluh.'],
      warn:'Kitab Kejadian menyebut dua belas suku keturunan Ismail a.s., tetapi tidak menyambungkannya kepada Adnan.',
      src:[['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, jil. 1, hlm. 8 (teks OpenITI)'],['h','Ibn Sa‘d, at-Tabaqat al-Kubra, jil. 1, hlm. 56, “Dhikr nasab Rasulillah” (teks OpenITI)'],['h','Ibn Kathir, as-Sirah an-Nabawiyyah, menukil Ibn ‘Abd al-Barr'],['h','Ibn Kathir, al-Bidayah wa an-Nihayah, jil. 2, “Khabar ‘Adnan jadd ‘Arab al-Hijaz”']]},
    {short:'Enam belas nama',card:'kinanah',stage:{k:'grid',num:1,ids:['adnan','maadd','nizar','mudar','ilyas','mudrikah','khuzaimah','kinanah','nadr','malik','fihr','ghalib','luay','kaab','murrah','kilab']},
      t:'Enam belas nama yang disepakati',
      p:['Dari Adnan, para ahli nasab bersepakat. Enam belas generasi membawa kita dari Adnan ke Kilab, dan di sepanjang jalan lahir kabilah-kabilah besar Arab, termasuk Quraisy.',
         'Nabi ﷺ bersabda bahawa Allah memilih Kinanah daripada keturunan Ismail a.s., Quraisy daripada Kinanah, Bani Hasyim daripada Quraisy, dan baginda daripada Bani Hasyim. Tekan setiap nama untuk mengenalinya.'],
      src:[['h','Sahih Muslim, Kitab al-Fada’il, no. 2276'],['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, jil. 1, hlm. 1, 73, 95 dan 103 (teks OpenITI)']]},
    {short:'Quraisy',card:'qusay',stage:{k:'tree',chain:['qusay','abdmanaf','hasyim','abdmuttalib','abdullah']},
      t:'Quraisy, penjaga Kaabah',
      p:['Qusay menyatukan Quraisy dan mengambil alih Makkah. Cucunya, Hasyim, dikaitkan dengan rombongan dagang musim sejuk dan musim panas yang menghidupkan kota itu.',
         'Anak Hasyim, Abdul Muttalib, menggali semula Zamzam yang telah lama tertimbus. Salah seorang anaknya ialah Abdullah.'],
      ay:{ms:'Maka hendaklah mereka menyembah Tuhan yang menguasai rumah (Kaabah) ini',ref:'QS Quraisy 106:3'},
      src:[['q','QS Quraisy 106:1–4'],['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, jil. 1, hlm. 104–107, 124–125, 136–137 dan 142 (teks OpenITI)']]},
    {short:'Kelahiran',card:'aminah',stage:{k:'tree',rows:[['abdullah','aminah'],['muhammad']]},
      t:'Seorang anak yatim lahir di Makkah',
      p:['Nabi Muhammad ﷺ lahir di Makkah sekitar 570 M, pada Tahun Gajah menurut kebanyakan riwayat. Menurut Ibn Ishaq, bapanya wafat ketika baginda masih dalam kandungan. Ibunya wafat ketika baginda berusia enam tahun.',
         'Datuknya, Abdul Muttalib, menjaga baginda, kemudian bapa saudaranya, Abu Talib. Al-Quran mengingatkan baginda tentang perlindungan itu.'],
      ay:{ar:'أَلَمْ يَجِدْكَ يَتِيمًا فَـَٔاوَىٰ',ms:'Bukankah dia mendapati engkau yatim piatu, lalu Ia memberikan perlindungan?',ref:'QS ad-Duha 93:6'},
      src:[['q','QS ad-Duha 93:6'],['q','QS al-Fil 105:1–5'],['h','Ibn Hisyam, as-Sirah an-Nabawiyyah, jil. 1, hlm. 158 dan seterusnya (teks OpenITI)']]},
    {short:'Iqra’',stage:{k:'card',id:'muhammad',tags:['Nabi penutup','Ulul Azmi','Rahmat bagi sekalian alam']},
      t:'“Bacalah dengan nama Tuhanmu”',
      p:['Pada usia empat puluh tahun, ketika baginda beribadat di Gua Hira’, malaikat datang membawa wahyu yang pertama. Perintahnya: bacalah. Baginda pulang dengan hati yang gementar, dan Khadijah menenangkannya.',
         'Doa Ibrahim a.s. dan Ismail a.s. ketika membina Kaabah kini dijawab: seorang rasul daripada zuriat mereka sendiri, dan penutup segala nabi.'],
      pic:{src:'makkah',w:900,h:593,alt:'Lukisan Kaabah dan Masjidil Haram dengan kota Makkah di sekelilingnya',
        cap:'Masjidil Haram dan kota Makkah, daripada sepasang pemandangan Makkah dan Madinah.',by:'Pelukis India, sekitar 1840',from:'Princeton University Art Museum',url:'https://artmuseum.princeton.edu/art/collections/objects/141652'},
      ay:{ar:'ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ',ms:'Bacalah (wahai Muhammad) dengan nama Tuhanmu yang menciptakan (sekalian makhluk)',ref:'QS al-‘Alaq 96:1'},
      src:[['q','QS al-‘Alaq 96:1–5'],['q','QS al-Ahzab 33:40'],['q','QS al-Anbiya’ 21:107'],['q','QS al-Baqarah 2:129'],['h','Sahih al-Bukhari, no. 3 dan 3851'],['h','Musnad Ahmad, no. 17150']]}
  ]
});

const $=id=>document.getElementById('kb-'+id), KEY='kembara-v2';
const KIND={q:'Al-Quran',h:'Sejarah',t:'Riwayat'};
const kindOf=(k,s)=>k==='t'&&/^(Kejadian|Keluaran|Bilangan|Ulangan|Rut|Matius|Lukas|Ibrani|[12] (Samuel|Raja-raja|Tawarikh))/.test(s)?'Bible':/^(Sahih|Sunan|Musnad) /.test(s)?'Hadis':KIND[k];
const keep=t=>esc(t).replace(/ (a\.s\.|ﷺ)/g,'\u00a0$1'); // the honorific stays on the same line as the name
let ch=0, J=JOURNEYS[0], N=J.stops.length; // the open chapter and its number of stops
let at=-1; // -1 = home, 0..N-1 = a stop, N = the chapter's last page

// Remember the last stop on this device only, so a visitor who leaves can carry on.
const saved=()=>{ try{ const [c,i]=(localStorage.getItem(KEY)||'').split('.').map(Number); return JOURNEYS[c]&&i<JOURNEYS[c].stops.length&&(c||i)?[c,i]:null; }catch(e){ return null; } };
const save=(c,i)=>{ try{ localStorage.setItem(KEY,c+'.'+i); }catch(e){} };

// ---------- Stage: card and years ----------
function cardStage(el,s){ const f=FIGS[s.id];
  el.innerHTML=`<div class="kb-s-card${s.id==='adam'?' kb-first':''}"><div class="kb-fig kb-rise"><span class="kb-ar" lang="ar" dir="rtl">${f.ar}</span><b>${esc(f.n)}${f.hon===''?'':' a.s.'}</b><div class="kb-tags">${s.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></div>`; }
function yearsStage(el,s){ const f=FIGS[s.id], cols=50, rows=Math.ceil(s.n/cols); let d='';
  for(let i=0;i<s.n;i++) d+=`<circle cx="${(i%cols)*10+5}" cy="${Math.floor(i/cols)*10+5}" r="2.9"/>`;
  el.innerHTML=`<div class="kb-s-years kb-rise"><p><b>${s.n} tahun</b><span class="kb-ar" lang="ar" dir="rtl">${f.ar}</span></p><svg viewBox="0 0 ${cols*10} ${rows*10}" role="img" aria-label="${s.n} titik, satu titik bagi setiap tahun">${d}</svg><small>Setiap titik mewakili satu tahun Nuh a.s. bersama kaumnya.</small></div>`; }

// Seven nights and eight days in a row: day, night, day … day.
function daysStage(el,s){ const f=FIGS[s.id], sun='<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', moon='<path d="M19 14.5A8 8 0 0 1 9.5 5 8 8 0 1 0 19 14.5z"/>';
  const list=Array.from({length:s.nights+s.days},(_,i)=>i%2?'n':'d');
  el.innerHTML=`<div class="kb-s-years kb-s-days kb-rise"><p><b>${s.nights}\u00a0malam, ${s.days}\u00a0hari</b><span class="kb-ar" lang="ar" dir="rtl">${f.ar}</span></p><div class="kb-row" role="img" aria-label="${s.nights} bulan dan ${s.days} matahari">${list.map(k=>`<svg class="kb-${k}" viewBox="0 0 24 24" aria-hidden="true">${k==='n'?moon:sun}</svg>`).join('')}</div><small>Setiap matahari satu hari, setiap bulan satu malam (QS al-Haqqah 69:7).</small></div>`; }

// Rows of small pictures that count something: stars, nights, years of harvest. rows = [picture, how many, label].
const SIGNS={star:'<path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  moon:'<path d="M19 14.5A8 8 0 0 1 9.5 5 8 8 0 1 0 19 14.5z"/>',
  ear:'<path d="M12 22V9M12 9c-2-1.5-2-4 0-6 2 2 2 4.5 0 6zM12 14c-3 0-4.5-1.5-4.5-4 3 0 4.5 1.5 4.5 4zM12 14c3 0 4.5-1.5 4.5-4-3 0-4.5 1.5-4.5 4zM12 19c-3 0-4.5-1.5-4.5-4 3 0 4.5 1.5 4.5 4zM12 19c3 0 4.5-1.5 4.5-4-3 0-4.5 1.5-4.5 4z"/>',
  dry:'<path d="M12 22c0-6 0-9 1-13M13 9c-1-2 0-4 2-5M12.5 13 9 10M12 17l4-3"/>',
  rain:'<path d="M7 14a4 4 0 0 1 .5-8A5 5 0 0 1 17 7a3.5 3.5 0 0 1 0 7M8 17l-1 3M12.5 17l-1 3M17 17l-1 3"/>'};
SIGNS.late=SIGNS.moon;
function signsStage(el,s){ const draw=([k,n,label])=>`<div class="kb-row kb-of-${k}${n>1?'':' kb-one'}">${Array(n).fill(`<svg viewBox="0 0 24 24" aria-hidden="true">${SIGNS[k]}</svg>`).join('')}${label?`<span>${n>1?n+'\u00a0':''}${esc(label)}</span>`:''}</div>`;
  el.innerHTML=`<div class="kb-s-years kb-s-signs kb-rise"><p><b>${esc(s.big)}</b><span class="kb-ar" lang="ar" dir="rtl">${s.ar}</span></p><div class="kb-lots">${s.rows.map(draw).join('')}</div><small>${esc(s.cap)}</small></div>`; }

// ---------- Stage: grid ----------
// Many names (ids of FIGS) or plain labels ([label, info]) in cells; a tap shows the note of one cell.
function gridStage(el,s){ const list=s.ids?s.ids.map(i=>({ar:FIGS[i].ar,n:FIGS[i].n,sub:s.num?'':FIGS[i].sub,info:FIGS[i].info,src:FIGS[i].src})):s.items.map(([n,info])=>({n,info,src:'q'}));
  const cols=list.length>12?4:list.length===7?2:3, hint='Tekan satu '+(s.ids?'nama untuk mengenalinya.':'kotak untuk melihat ayatnya.'); let sel=-1;
  el.innerHTML=`<div class="kb-s-grid"><div class="kb-cells" style="--k:${cols}">${list.map((c,i)=>`<button type="button" class="kb-cell kb-${c.src}" data-i="${i}" aria-pressed="false">${s.num?`<i>${i+1}</i>`:''}${c.ar?`<span class="kb-ar" lang="ar">${c.ar}</span>`:''}<b>${esc(c.n)}</b>${c.sub?`<small>${esc(c.sub)}</small>`:''}</button>`).join('')}</div><div class="kb-info kb-hint" aria-live="polite">${hint}</div></div>`;
  const info=el.querySelector('.kb-info');
  el.onclick=e=>{ const b=e.target.closest('[data-i]'); if(!b) return; const i=+b.dataset.i; sel=sel===i?-1:i;
    el.querySelectorAll('[data-i]').forEach((x,k)=>x.setAttribute('aria-pressed',k===sel));
    info.classList.toggle('kb-hint',sel<0); info.innerHTML=sel<0?hint:`<b>${esc(list[sel].n)}</b>${esc(list[sel].info)}`; }; }

// ---------- Stage: map ----------
// Country outlines come from index.html, which sets Kembara.map to its WORLD_C (x = (lon+180)*2, y = (90-lat)*2).
const outlines=()=>window.Kembara.map||[];
const X=lon=>(lon+180)*2, Y=lat=>(90-lat)*2;
// Scale and offset that fit the given places into the stage, leaving room for labels and buttons.
function mapFit(ids,W,H,span){ const xs=ids.map(i=>X(PLACES[i].lon)), ys=ids.map(i=>Y(PLACES[i].lat));
  const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys), side=Math.min(130,W*.27), top=56, low=ids.length>1?84:200;
  const k=Math.min((W-side*2)/Math.max(x1-x0,1),(H-top-low)/Math.max(y1-y0,1),W/(span||(ids.length>1?38:14)));
  return {k,x:W/2-(x0+x1)/2*k,y:top+(H-top-low)/2-(y0+y1)/2*k}; }
function mapStage(el,s){
  const on=new Set(s.places.map(i=>PLACES[i].iso));
  el.innerHTML=`<div class="kb-s-map"><svg aria-hidden="true"><g class="kb-land">${outlines().map(([iso,,d])=>`<path d="${d}"${on.has(iso)?' class="kb-on"':''}/>`).join('')}</g><g class="kb-arcs"></g></svg>
    ${s.places.map(i=>`<div class="kb-pin kb-${PLACES[i].side}" data-p="${i}"><span>${esc(PLACES[i].n)}<small>${esc(PLACES[i].sub)}</small></span></div>`).join('')}
    <div class="kb-pick"><div class="kb-info" hidden></div><div class="kb-chips"><button type="button" data-p="" aria-pressed="true">Semua</button>${s.places.map(i=>`<button type="button" data-p="${i}" aria-pressed="false">${esc(PLACES[i].n)}</button>`).join('')}</div></div></div>`;
  const land=el.querySelector('.kb-land'), arcs=el.querySelector('.kb-arcs'), info=el.querySelector('.kb-info'), one=s.places.length===1; let sel='';
  const place=(view,moving)=>{
    land.style.transform=`translate(${view.x}px,${view.y}px) scale(${view.k})`;
    el.querySelectorAll('.kb-pin').forEach(p=>{ const q=PLACES[p.dataset.p]; p.style.left=X(q.lon)*view.k+view.x+'px'; p.style.top=Y(q.lat)*view.k+view.y+'px'; p.classList.toggle('kb-dim',!!sel&&sel!==p.dataset.p); });
    arcs.innerHTML=moving||sel?'':(s.arcs||[]).map(([a,b])=>{ const A=PLACES[a],B=PLACES[b], ax=X(A.lon)*view.k+view.x, ay=Y(A.lat)*view.k+view.y, bx=X(B.lon)*view.k+view.x, by=Y(B.lat)*view.k+view.y;
      return `<path class="kb-arc" d="M${ax} ${ay}Q${(ax+bx)/2} ${(ay+by)/2-Math.abs(ax-bx)*.3} ${bx} ${by}"/>`; }).join(''); };
  const fit=()=>place(mapFit(sel?[sel]:s.places,el.clientWidth||800,el.clientHeight||500,one||!sel?s.span:0));
  if(one){ el.querySelector('.kb-chips').hidden=true; info.hidden=false; info.innerHTML=`<b>${esc(PLACES[s.places[0]].n)}</b>${esc(PLACES[s.places[0]].info)}`; }
  el.querySelector('.kb-pick').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; sel=b.dataset.p;
    el.querySelectorAll('.kb-pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    info.hidden=!sel; if(sel) info.innerHTML=`<b>${esc(PLACES[sel].n)}</b>${esc(PLACES[sel].info)}`; fit(); };
  fit(); return fit; }

// ---------- Stage: tree ----------
function treeStage(el,s){ let sel='';
  const draw=()=>{ const W=el.clientWidth||800, H=el.clientHeight||500, small=W<560, box=[], wires=[]; let nw, nh;
    if(s.chain){ // one name under another
      nw=Math.min(280,W-40); const n=s.chain.length, room=H-24-(small?0:96); nh=Math.min(60,room/n*.8); const step=Math.min(nh+34,(room-nh)/(n-1)), top=(H-(small?0:70)-(step*(n-1)+nh))/2;
      s.chain.forEach((id,i)=>{ const x=(W-nw)/2, y=top+i*step; box.push({id,x,y}); if(i) wires.push({c:'main',d:`M${W/2} ${y-step+nh}V${y}`}); });
    } else { const top=s.rows[0], low=s.rows[1], tg=small?14:28, gap=top.length>2?tg:small?8:16, most=Math.max(low.length,top.length); nw=Math.min(190,(W-24-gap*(most-1))/most); nh=small?84:72; const y0=small?22:H*.16, y1=y0+nh+(small?48:100), w0=top.length*nw+(top.length-1)*tg;
      top.forEach((id,i)=>box.push({id,x:(W-w0)/2+i*(nw+tg),y:y0}));
      const joint=i=>(W-w0)/2+(i+1)*(nw+tg)-tg/2; // middle of the gap between two people in the top row
      for(let i=0;i<top.length-1;i++) wires.push({c:'',d:`M${joint(i)-tg/2} ${y0+nh/2}h${tg}`});
      const wl=low.length*nw+(low.length-1)*gap, from=top.length>1?y0+nh/2:y0+nh, mid=(y0+nh+y1)/2;
      low.forEach((id,i)=>{ const x=(W-wl)/2+i*(nw+gap); box.push({id,x,y:y1}); const f=FIGS[id]; wires.push({c:id==='?'||f&&f.dash?'dash':'main',d:`M${top.length===3?joint(i):W/2} ${from}V${mid}H${x+nw/2}V${y1}`}); }); }
    const tall=nw<170&&!s.chain;
    el.innerHTML=`<div class="kb-s-tree"><svg aria-hidden="true">${wires.sort((a,b)=>a.c==='main'?1:-1).map(w=>`<path class="kb-wire kb-${w.c}"${w.c==='main'?' pathLength="1"':''} d="${w.d}"/>`).join('')}</svg>
      ${box.map(b=>{ const at=`left:${b.x}px;top:${b.y}px;width:${nw}px;height:${nh}px`; if(b.id==='?') return `<div class="kb-node kb-q-mark" style="${at}" role="img" aria-label="Seorang lagi anak Adam, dijawab pada langkah seterusnya">?</div>`;
        const f=FIGS[b.id]; return `<button type="button" class="kb-node kb-${f.src}${f.dash?' kb-dash':''}${tall?' kb-tall':''}" data-f="${b.id}" aria-pressed="${sel===b.id}" style="${at}"><span class="kb-ar" lang="ar">${f.ar}</span><span><b>${esc(f.n)}</b>${tall&&f.sub.length>12?'':`<small>${esc(f.sub)}</small>`}</span></button>`; }).join('')}
      ${s.chain&&small&&!sel?'':`<div class="kb-info${sel?s.chain&&small&&s.chain.indexOf(sel)>=s.chain.length/2?' kb-up':'':' kb-hint'}">${sel?`<b>${esc(FIGS[sel].n)}</b>${esc(FIGS[sel].info)}`:'Tekan satu nama untuk mengenalinya.'}</div>`}</div>`; };
  el.onclick=e=>{ if(sel&&e.target.closest('.kb-info')){ sel=''; draw(); return; } const b=e.target.closest('[data-f]'); if(!b) return; const id=b.dataset.f; sel=sel===id?'':id; draw(); const n=el.querySelector(`[data-f="${id}"]`); if(n) n.focus({preventScroll:true}); };
  draw(); return draw; }

// ---------- Story text ----------
const WARN='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>';
function storyHtml(s){ const a=s.ay;
  return `<h2 tabindex="-1">${keep(s.t)}</h2>${s.p.map(x=>`<p>${keep(x)}</p>`).join('')}
    ${s.pic?`<figure class="kb-pic"><div class="kb-shot"><img src="/assets/kembara/${s.pic.src}.webp" alt="${esc(s.pic.alt)}" width="${s.pic.w}" height="${s.pic.h}">${creditHtml(s.pic)}</div><figcaption>${esc(s.pic.cap)}</figcaption></figure>`:''}
    ${a?`<blockquote class="kb-ayah">${a.ar?`<span class="kb-ar" lang="ar" dir="rtl">${a.ar}</span>`:''}<q>${esc(a.ms)}</q><cite>${esc(a.ref)} (terjemahan Basmeih)</cite></blockquote>`:''}
    ${s.warn?`<div class="kb-note">${WARN}<span>${esc(s.warn)}</span></div>`:''}
    <ul class="kb-srcs" aria-label="Rujukan">${s.src.map(([k,t])=>`<li><b class="kb-k-${k}">${kindOf(k,t)}</b><span>${esc(t)}</span></li>`).join('')}</ul>
    ${s.views?`<details><summary>Pandangan setiap tradisi</summary><dl>${s.views.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details>`:''}
    <a class="kb-more" href="#${s.card||s.stage.id}">Buka kad ${esc(FIGS[s.card||s.stage.id].n)}</a>`; }

// ---------- Moving between stops ----------
let redraw=null;
function open(c,i,focus){ ch=c; J=JOURNEYS[c]; N=J.stops.length; drawSteps(); go(i,focus); }
function go(i,focus=true){ at=Math.max(-1,Math.min(N,i)); const home=at<0, fin=at===N;
  document.body.classList.toggle('kb-on-trip',!home); $('trip').hidden=home;
  const h=home?'':`#bab-${ch+1}-${fin?'tamat':'langkah-'+(at+1)}`;
  if(location.hash!==h) try{ history.pushState(null,'',h||location.pathname+location.search); }catch(e){}
  document.title=home?'Jejak Samawi':`${J.title} · Jejak Samawi`;
  if(home){ drawHome(); if(focus){ show(1,false); $('entry').scrollIntoView({block:'center'}); $('start').focus({preventScroll:true}); } return; }
  if(!fin) save(ch,at); else if(JOURNEYS[ch+1]) save(ch+1,0); else save(0,0);
  const scene=document.querySelector('.kb-scene');
  document.querySelectorAll('#kb-steps button').forEach((b,k)=>{ b.classList.toggle('kb-done',k<at); k===at?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'); });
  $('count').textContent=fin?'Tamat':`${at+1} daripada ${N}`;
  $('back').textContent='Kembali';
  $('next').textContent=fin?(JOURNEYS[ch+1]?`Teruskan ke bab ${ch+2}`:`Terokai pokok dari ${FIGS[J.end.go].n}`):at===N-1?`Tamatkan bab ${ch+1}`:'Seterusnya: '+J.stops[at+1].short;
  scene.hidden=fin; let end=$('fin'); if(end) end.remove(); redraw=null;
  if(fin){ const more=ch===1?[SERIES.chapters[2],SERIES.chapters[6]]:SERIES.chapters.slice(ch+1,ch+2); end=document.createElement('div'); end.id='kb-fin'; end.className='kb-fin';
    end.innerHTML=`<h2 tabindex="-1">${esc(J.end.t)}</h2><p>${esc(J.end.p)}</p>
      <ol class="kb-names">${J.line.map(id=>`<li><a href="#${id}"><span class="kb-ar" lang="ar">${FIGS[id].ar}</span>${esc(FIGS[id].n)}</a></li>`).join('')}</ol><div class="kb-onward">${more.map(c=>`<div><small>Bab ${SERIES.chapters.indexOf(c)+1}${c.ready?'':', akan datang'}</small><b>${esc(c.t)}</b>${esc(c.d)}</div>`).join('')}${more.length?'':`<div><small>Kembara seterusnya${TRAILS[TRAILS[0].next].chapters[0].ready?'':', akan datang'}</small><b>${esc(TRAILS[TRAILS[0].next].name)}</b>${esc(TRAILS[TRAILS[0].next].lede)}</div>`}</div>
      <div class="kb-acts"><button type="button" class="kb-ghost" id="kb-again">Ulang bab ini</button>${JOURNEYS[ch+1]?`<a class="kb-ghost" href="#${J.end.go}">Terokai pokok dari ${esc(FIGS[J.end.go].n)}</a>`:''}</div>`;
    scene.after(end); $('again').onclick=()=>go(0); if(focus) end.querySelector('h2').focus({preventScroll:true}); window.scrollTo(0,0); return; }
  const s=J.stops[at], el=$('stage'); el.onclick=null;
  $('story').innerHTML=storyHtml(s);
  redraw={card:cardStage,years:yearsStage,days:daysStage,signs:signsStage,grid:gridStage,map:mapStage,tree:treeStage}[s.stage.k](el,s.stage)||null;
  window.scrollTo(0,0); if(focus) $('story').querySelector('h2').focus({preventScroll:true}); }

// ---------- Home page card: a menu of journeys, then one card for each journey, side by side ----------
let card=0; // 0 = the menu, 1.. = that journey's card
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function drawHome(){ const r=saved(), cont=r?`<button type="button" class="kb-ghost" data-resume>Sambung bab ${r[0]+1}, langkah ${r[1]+1}</button>`:'';
  const chap=(c,i,k)=>{ const tag=c.ready?'button':'div', p=PICS[k][i]; return `<${tag} class="kb-chap"${c.ready?` type="button" data-c="${i}"`:''}><img class="kb-thumb" src="/assets/kembara/bab/${p.f}" width="390" height="260" alt="" loading="lazy"${p.pos?` style="object-position:${p.pos}"`:''}><i><u>Bab </u>${i+1}</i><b>${esc(c.t)}</b><span>${esc(c.d)}</span>${c.ready?`<small>${JOURNEYS[i].stops.length} langkah</small>`:''}</${tag}>`; };
  $('rail').innerHTML=`<div class="kb-panel kb-menu"><div class="kb-top"><div><h2 id="kb-entryT" tabindex="-1">Ikut satu kembara</h2><p>Pilih satu pintu, kemudian ikut kisahnya<span> bab demi bab</span>.</p></div>${cont}</div>
    ${gatesHtml(TRAILS)}</div>`+
    TRAILS.map((t,i)=>{ const n=t.chapters.filter(c=>c.ready).length; return `<div class="kb-panel"><button type="button" class="kb-all" data-all><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>Semua kembara</button>
      <div class="kb-way" style="${vars(i)}"><div class="kb-words">${wide(i)}${word(i)}<p class="kb-kick">${esc(t.kind)}</p><h2 tabindex="-1">${esc(t.name)}</h2><p class="kb-span">Dari ${esc(t.from)} ke ${esc(t.to)}</p><p>${esc(t.lede)}</p>${n?`<div class="kb-acts"><button type="button" class="kb-go" id="kb-start">Mula bab 1</button>${cont}</div>${n<t.chapters.length?`<p class="kb-soon">Bab ${n+1} hingga ${t.chapters.length} akan datang.</p>`:''}`:'<p class="kb-soon">Bab-babnya akan datang.</p>'}${creditHtml(LOOK[i])}</div>
      <div>${chaptersHtml(t.chapters.map((c,j)=>chap(c,j,i)),t.next?`<button type="button" class="kb-sequel" data-trail="${t.next+1}"><small>Kisah ini bersambung</small>${esc(TRAILS[t.next].name)}, hingga zaman kini</button>`:'')}<details class="kb-credits"><summary>Sumber gambar bab</summary><ul>${PICS[i].map((p,j)=>`<li>Bab ${j+1}, ${esc(p.of)}: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.by)}</a></li>`).join('')}</ul></details></div></div></div>`; }).join('');
  $('dots').innerHTML=['Semua kembara',...TRAILS.map(t=>t.name)].map((n,k)=>`<button type="button" data-k="${k}" aria-label="${esc(n)}" title="${esc(n)}"></button>`).join('');
  sizes.disconnect(); [$('entry'),...$('rail').children].forEach(p=>sizes.observe(p)); show(card,false); }
// Marks one card as current: its dot, its height, and the only one the keyboard can reach.
function mark(k){ card=k; $('dots').querySelectorAll('button').forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  [...$('rail').children].forEach((p,i)=>{ p.inert=i!==k; }); fitCard(); }
function fitCard(){ const p=$('rail').children[card], h=p&&p.offsetHeight; if(h) $('rail').style.height=h+'px'; }
function show(k,smooth=true,focus=false){ const from=card, rail=$('rail'), move=smooth&&!calm()?'smooth':'auto'; mark(k);
  // Phones change card at once: WebKit drops a smooth scroll on a rail that cannot be swiped (kembara.css).
  rail.scrollTo({left:k*rail.clientWidth,behavior:matchMedia('(max-width:860px)').matches?'auto':move});
  if(focus){ const y=$('entry').getBoundingClientRect().top; if(y<64) window.scrollBy({top:y-72,behavior:move}); // keep the top of the card in view
    (k?rail.children[k].querySelector('h2'):rail.querySelector(`[data-trail="${from}"]`)||$('entryT')).focus({preventScroll:true}); } }
// Card heights change with fonts and width; the rail follows. Only a new width moves the rail back to its card.
let railW=0; const sizes=new ResizeObserver(()=>{ const w=$('rail').clientWidth; if(at>=0||!w) return; fitCard(); if(w!==railW){ railW=w; $('rail').scrollTo({left:card*w,behavior:'auto'}); } });

function drawSteps(){ $('chapName').textContent=`Bab ${ch+1}`; $('steps').innerHTML=J.stops.map((s,i)=>`<button type="button" data-i="${i}" aria-label="Langkah ${i+1}: ${esc(s.short)}" title="${esc(s.short)}"></button>`).join(''); }
drawSteps();
$('steps').onclick=e=>{ const b=e.target.closest('button'); if(b) go(+b.dataset.i); };
$('jump').onclick=()=>{ $('entry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}); show(0,false); $('rail').querySelector('[data-trail]').focus({preventScroll:true}); };
$('rail').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset, r=saved();
  if(d.trail) show(+d.trail,true,true); else if('all' in d) show(0,true,true); else if(d.c) open(+d.c,0); else if(b.id==='kb-start') open(0,0); else if('resume' in d&&r) open(r[0],r[1]); };
$('dots').onclick=e=>{ const b=e.target.closest('button'); if(b) show(+b.dataset.k); };
// After a swipe settles, the card in view becomes the current one.
let settle; $('rail').addEventListener('scroll',()=>{ clearTimeout(settle); settle=setTimeout(()=>{ const r=$('rail'), k=Math.round(r.scrollLeft/(r.clientWidth||1)); if(k!==card) mark(k); },120); },{passive:true});
$('leave').onclick=()=>go(-1);
$('back').onclick=()=>go(at-1);
$('next').onclick=()=>{ if(at===N&&JOURNEYS[ch+1]) open(ch+1,0); else if(at===N)location.hash=J.end.go; else go(at+1); };
document.addEventListener('keydown',e=>{ if(at<0||e.altKey||e.ctrlKey||e.metaKey) return; if(e.key==='ArrowRight'&&at<N) go(at+1); if(e.key==='ArrowLeft') go(at-1); if(e.key==='Escape') go(-1); });
// Called by route() in index.html. Handles #bab-1-langkah-2 and #bab-1-tamat, and the way back to the home page; anything else closes the journey.
function route(h,home){ const m=/^bab-(\d+)-(?:langkah-(\d+)|tamat)$/.exec(h), c=m&&m[1]-1;
  if(m&&JOURNEYS[c]){ home(); open(c,m[2]?m[2]-1:99,false); return true; }
  if(at<0) return false;
  if(!h){ home(); go(-1); return true; }
  at=-1; document.body.classList.remove('kb-on-trip'); $('trip').hidden=true; drawHome(); return false; }
let last=0; new ResizeObserver(()=>{ const w=$('stage').clientWidth; if(redraw&&w&&w!==last) redraw(); last=w; }).observe($('stage'));
$('jump').hidden=$('entry').hidden=false; drawHome();
return {route};
})();
