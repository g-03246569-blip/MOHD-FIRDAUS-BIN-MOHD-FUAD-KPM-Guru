import { Question } from '../types';

export const QUESTIONS_DATA: Question[] = [
  // ----------------------------------------------------
  // SUBTOPIK 4.1: KESEIMBANGAN HABA
  // ----------------------------------------------------
  {
    id: 1,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Asas',
    question: 'Apakah yang berlaku apabila dua objek yang berada dalam sentuhan haba mencapai keseimbangan haba?',
    options: [
      'Pemindahan haba antara kedua-dua objek terhenti sepenuhnya',
      'Kadar pemindahan haba bersih antara dua objek adalah sifar',
      'Suhu kedua-dua objek menjadi sifar darjah Celsius',
      'Jumlah tenaga haba dalam kedua-dua objek menjadi sama'
    ],
    correctAnswer: 1,
    formulaHint: 'Keseimbangan Haba: Kadar pemindahan haba P -> Q = Q -> P (Pemindahan haba bersih = 0)',
    explanation: 'Pada keseimbangan haba, haba masih dipindahkan antara dua objek pada kadar yang sama dalam kedua-dua arah. Oleh itu, kadar pemindahan haba bersih adalah SIFAR dan suhu kedua-dua objek adalah sama.',
    diagramSvgType: 'thermal_contact'
  },
  {
    id: 2,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Asas',
    question: 'Objek P pada suhu 80°C diletakkan bersentuhan dengan Objek Q pada suhu 20°C dalam sistem tertebat. Antara berikut, yang manakah BENAR mengenai suhu akhir pada keseimbangan haba?',
    options: [
      'Suhu akhir ialah 100°C',
      'Suhu akhir ialah 80°C',
      'Suhu akhir berada di antara 20°C dan 80°C',
      'Suhu akhir kurang daripada 20°C'
    ],
    correctAnswer: 2,
    formulaHint: 'Haba mengalir dari kawasan ber-suhu tinggi ke kawasan ber-suhu rendah sehingga suhu sama.',
    explanation: 'Tenaga haba mengalir dari Objek P (80°C) ke Objek Q (20°C) sehingga kedua-duanya mencapai suhu yang sama, yang mana nilainya pasti berada di antara 20°C dan 80°C.',
    diagramSvgType: 'thermal_contact'
  },
  {
    id: 3,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Sederhana',
    question: 'Mengapakah dinding bebuih kaca pada termometer cecair dalam kaca direka tebalnya nipis?',
    options: [
      'Supaya termometer tidak mudah pecah apabila dipanaskan',
      'Supaya haba dapat memindah dengan cepat dari persekitaran ke cecair termometer',
      'Supaya kuantiti cecair merkuri di dalam bebuih dapat ditingkatkan',
      'Supaya skala suhu pada tiub kapilari kelihatan lebih jelas'
    ],
    correctAnswer: 1,
    formulaHint: 'Kadar pemindahan haba bertambah apabila ketebalan bahan berkurang.',
    explanation: 'Dinding bebuih yang nipis membolehkan haba dipindahkan dengan pantas antara cecair persekitaran dan cecair dalam bebuih (seperti merkuri) supaya keseimbangan haba dicapai dengan cepat.',
    diagramSvgType: 'thermometer'
  },
  {
    id: 4,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Sederhana',
    question: 'Dalam pengkalibrasian termometer, panjang turus merkuri pada titik ais (0°C) ialah 4 cm dan pada titik stim (100°C) ialah 24 cm. Apabila dimasukkan ke dalam cecair X, panjang turus merkuri ialah 14 cm. Berapakah suhu cecair X?',
    options: [
      '40°C',
      '50°C',
      '60°C',
      '70°C'
    ],
    correctAnswer: 1,
    formulaHint: 'θ = [(L_θ - L_0) / (L_100 - L_0)] × 100°C',
    explanation: 'Gunakan rumus pengkalibrasian:\nθ = [(14 - 4) / (24 - 4)] × 100°C\nθ = (10 / 20) × 100°C = 50°C.',
    diagramSvgType: 'thermometer'
  },
  {
    id: 5,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Tinggi (KBAT)',
    question: 'Termometer klinikal mempunyai pencerutan (constriction) pada tiub kapilarinya. Apakah fungsi utama pencerutan ini?',
    options: [
      'Meningkatkan kepekaan termometer terhadap perubahan suhu yang kecil',
      'Mencegah merkuri daripada mengalir balik ke dalam bebuih apabila termometer dikeluarkan dari badan',
      'Membolehkan termometer mengukur suhu julat yang lebih tinggi melebihi 100°C',
      'Mengelakkan turus merkuri daripada terputus apabila digoncang'
    ],
    correctAnswer: 1,
    formulaHint: 'Fungsi pencerutan: Mengunci kedudukan turus merkuri untuk pembacaan tepat.',
    explanation: 'Pencerutan menghalang cecair merkuri daripada mengecut dan mengalir balik ke dalam bebuih secara serta-merta selepas dikeluarkan dari badan pesakit, membolehkan suhu dibaca dengan tepat.',
    diagramSvgType: 'thermometer'
  },
  {
    id: 6,
    subtopic: '4.1 Keseimbangan Haba',
    difficulty: 'Tinggi (KBAT)',
    question: 'Mengapakah mengukus makanan menggunakan wap air 100°C memasak makanan dengan lebih cepat berbanding merebus makanan dalam air mendidih 100°C?',
    options: [
      'Wap air mempunyai suhu yang lebih tinggi daripada air mendidih',
      'Wap air membebaskan haba pendam tentu pengewapan yang besar apabila terkondensasi pada makanan',
      'Wap air mempunyai muatan haba tentu yang lebih besar daripada air mendidih',
      'Wap air memberikan tekanan yang lebih rendah pada permukaan makanan'
    ],
    correctAnswer: 1,
    formulaHint: 'Pengewapan/Kondensasi melibatkan Haba Pendam Tentu Pengewapan (Q = mL_v).',
    explanation: 'Semasa wap air 100°C terkondensasi pada permukaan makanan, ia membebaskan sejumlah haba pendam tentu pengewapan yang sangat besar tanpa perubahan suhu, memindahkan tenaga haba ekstra dengan sangat cepat.',
    diagramSvgType: 'beaker_heating'
  },

  // ----------------------------------------------------
  // SUBTOPIK 4.2: MUATAN HABA TENTU
  // ----------------------------------------------------
  {
    id: 7,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Asas',
    question: 'Apakah definisi bagi Muatan Haba Tentu (c) suatu bahan?',
    options: [
      'Jumlah haba yang diperlukan untuk mencairkan 1 kg pepejal pada takat lebur',
      'Kuantiti haba yang diperlukan untuk menaikkan suhu 1 kg bahan sebanyak 1°C atau 1 K',
      'Kuantiti haba yang diperlukan untuk menukarkan 1 kg cecair kepada gas pada takat didih',
      'Kadar pemindahan haba per unit masa bagi bahan seberat 1 kg'
    ],
    correctAnswer: 1,
    formulaHint: 'c = Q / (m × Δθ)',
    explanation: 'Muatan Haba Tentu (c) didefinisikan sebagai kuantiti haba yang diperlukan untuk menaikkan suhu 1 kg bahan sebanyak 1°C (atau 1 K).',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 8,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Asas',
    question: 'Apakah unit SI bagi Muatan Haba Tentu?',
    options: [
      'J kg⁻¹ °C⁻¹',
      'J °C⁻¹',
      'J kg °C',
      'W kg⁻¹ °C⁻¹'
    ],
    correctAnswer: 0,
    formulaHint: 'c = Q (Joule) / [m (kg) × ΔT (K atau °C)]',
    explanation: 'Unit SI bagi muatan haba tentu ialah Joule per kilogram per Kelvin (J kg⁻¹ K⁻¹) atau Joule per kilogram per darjah Celsius (J kg⁻¹ °C⁻¹).',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 9,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Sederhana',
    question: 'Air mempunyai nilai muatan haba tentu yang sangat tinggi (4200 J kg⁻¹ °C⁻¹). Apakah kelebihan sifat ini dalam sistem radiator kereta?',
    options: [
      'Air bertindak sebagai penebat haba yang menghalang enjin daripada panas',
      'Air boleh menyerap kuantiti haba yang banyak dengan kenaikan suhu yang kecil',
      'Air mudah mendidih dan bertukar menjadi wap untuk memutar kipas enjin',
      'Air mengurangkan geseran antara komponen logam di dalam enjin'
    ],
    correctAnswer: 1,
    formulaHint: 'Nilai c yang tinggi bermaksud menyerap/melepas haba yang banyak untuk perubahan suhu yang kecil.',
    explanation: 'Disebabkan muatan haba tentu yang tinggi, air dapat menyerap banyak tenaga haba yang dihasilkan oleh enjin kereta tanpa mengalami kenaikan suhu yang terlalu mendadak, menjadikannya cecair penyejuk yang ideal.',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 10,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Sederhana',
    question: 'Hitungkan kuantiti haba yang diperlukan untuk memanaskan 2.0 kg blok aluminium daripada suhu 30°C kepada 80°C. (Muatan haba tentu aluminium = 900 J kg⁻¹ °C⁻¹)',
    options: [
      '45 kJ',
      '90 kJ',
      '144 kJ',
      '180 kJ'
    ],
    correctAnswer: 1,
    formulaHint: 'Q = m c Δθ di mana Δθ = 80°C - 30°C = 50°C',
    explanation: 'Q = m c Δθ\nQ = (2.0 kg) × (900 J kg⁻¹ °C⁻¹) × (80 - 30)°C\nQ = 2.0 × 900 × 50 = 90,000 J = 90 kJ.',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 11,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Sederhana',
    question: 'Sebuah pemanas elektrik berkuasa 1000 W digunakan untuk memanaskan 1.5 kg cecair X selama 3 minit. Suhu cecair bertambah daripada 25°C kepada 65°C. Berapakah muatan haba tentu cecair X?',
    options: [
      '2000 J kg⁻¹ °C⁻¹',
      '3000 J kg⁻¹ °C⁻¹',
      '4000 J kg⁻¹ °C⁻¹',
      '4500 J kg⁻¹ °C⁻¹'
    ],
    correctAnswer: 1,
    formulaHint: 'E = P × t = m c Δθ  ==>  c = (P × t) / (m × Δθ)',
    explanation: 'Tenaga Tenaga Pemanas E = P × t = 1000 W × (3 × 60 s) = 180,000 J.\nΔθ = 65°C - 25°C = 40°C.\nQ = m c Δθ => 180,000 = 1.5 × c × 40\n180,000 = 60 c => c = 3000 J kg⁻¹ °C⁻¹.',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 12,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Tinggi (KBAT)',
    question: 'Satu bahan A bermuatan haba tentu c_A = 400 J kg⁻¹ °C⁻¹ dan bahan B bermuatan haba tentu c_B = 2000 J kg⁻¹ °C⁻¹ dipanaskan dengan pemanas yang sama. Jika kedua-duanya mempunyai jisim yang sama, apakah kesimpulan yang betul?',
    options: [
      'Bahan A mengalami kenaikan suhu yang lebih cepat berbanding Bahan B',
      'Bahan B mengalami kenaikan suhu yang lebih cepat berbanding Bahan A',
      'Bahan A menyerap lebih banyak haba daripada Bahan B untuk kenaikan suhu yang sama',
      'Bahan B memerlukan masa yang lebih singkat untuk mencapai takat didih'
    ],
    correctAnswer: 0,
    formulaHint: 'Δθ = Q / (m × c). c kecil => Δθ besar (cepat panas)',
    explanation: 'Bahan dengan muatan haba tentu yang rendah (c_A = 400) memerlukan tenaga haba yang lebih sedikit untuk menaikkan suhunya. Maka, Bahan A akan menjadi panas dengan lebih cepat (kenaikan suhu tinggi).',
    diagramSvgType: 'beaker_heating'
  },
  {
    id: 13,
    subtopic: '4.2 Muatan Haba Tentu',
    difficulty: 'Tinggi (KBAT)',
    question: '0.5 kg air panas pada suhu 90°C dicampurkan dengan 1.5 kg air sejuk pada suhu 30°C di dalam bekas tertebat. Berapakah suhu akhir campuran air itu pada keseimbangan haba? (Abaikan kehilangan haba ke persekitaran)',
    options: [
      '40°C',
      '45°C',
      '50°C',
      '60°C'
    ],
    correctAnswer: 1,
    formulaHint: 'Haba dilepas oleh air panas = Haba diserap oleh air sejuk  ==>  m₁c(T₁ - T) = m₂c(T - T₂)',
    explanation: '0.5 × (90 - T) = 1.5 × (T - 30)\n45 - 0.5T = 1.5T - 45\n2.0 T = 90  =>  T = 45°C.',
    diagramSvgType: 'thermal_contact'
  },

  // ----------------------------------------------------
  // SUBTOPIK 4.3: HABA PENDAM TENTU
  // ----------------------------------------------------
  {
    id: 14,
    subtopic: '4.3 Haba Pendam Tentu',
    difficulty: 'Asas',
    question: 'Apakah yang berlaku kepada suhu suatu bahan semasa perubahan keadaan fizikal seperti peleburan ais atau pendidihan air?',
    options: [
      'Suhu meningkat secara eksponen',
      'Suhu berkurang kerana haba dibebaskan',
      'Suhu kekal malar',
      'Suhu naik dan turun secara berselang-seli'
    ],
    correctAnswer: 2,
    formulaHint: 'Semasa fasa pemprosesan fasa (melebur/mendidih), tenaga haba diguna memecah ikatan, bukan menaikkan tenaga kinetik.',
    explanation: 'Semasa perubahan keadaan fizikal, suhu kekal MALAR. Tenaga haba yang diserap (haba pendam) digunakan sepenuhnya untuk mengatasi daya tarikan antara molekul dan bukan untuk meningkatkan tenaga kinetik purata molekul.',
    diagramSvgType: 'phase_change'
  },
  {
    id: 15,
    subtopic: '4.3 Haba Pendam Tentu',
    difficulty: 'Asas',
    question: 'Haba pendam tentu peleburan bagi ais ialah 3.36 × 10⁵ J kg⁻¹. Berapakah kuantiti haba yang diperlukan untuk meleburkan 0.4 kg ais pada suhu 0°C menjadi air pada suhu 0°C?',
    options: [
      '84.0 kJ',
      '134.4 kJ',
      '268.8 kJ',
      '336.0 kJ'
    ],
    correctAnswer: 1,
    formulaHint: 'Q = m × L_f',
    explanation: 'Q = m × L_f\nQ = 0.4 kg × 3.36 × 10⁵ J kg⁻¹\nQ = 134,400 J = 134.4 kJ.',
    diagramSvgType: 'phase_change'
  },
  {
    id: 16,
    subtopic: '4.3 Haba Pendam Tentu',
    difficulty: 'Sederhana',
    question: 'Apakah perbezaan utama antara Haba Pendam Tentu Peleburan (L_f) dan Haba Pendam Tentu Pengewapan (L_v)?',
    options: [
      'L_f melibat cecair kepada gas, manakala L_v melibat pepejal kepada cecair',
      'L_f ialah haba untuk menukar 1 kg pepejal kepada cecair pada takat lebur, manakala L_v ialah haba untuk menukar 1 kg cecair kepada gas pada takat didih',
      'L_f sentiasa lebih besar nilainya berbanding L_v bagi bahan yang sama',
      'L_f bergantung pada suhu bilik manakala L_v tidak bergantung pada suhu'
    ],
    correctAnswer: 1,
    formulaHint: 'Peleburan (solid -> liquid: L_f), Pengewapan (liquid -> gas: L_v)',
    explanation: 'Haba pendam tentu peleburan (L_f) merujuk kepada perubahan fasa pepejal ke cecair pada takat lebur, manakala haba pendam tentu pengewapan (L_v) merujuk kepada perubahan fasa cecair ke gas pada takat didih.',
    diagramSvgType: 'phase_change'
  },
  {
    id: 17,
    subtopic: '4.3 Haba Pendam Tentu',
    difficulty: 'Sederhana',
    question: 'Sebuah pemanas elektrik 500 W mengambil masa 4 minit untuk mengewapkan 0.1 kg cecair pada takat didihnya. Hitung nilai haba pendam tentu pengewapan (L_v) cecair tersebut.',
    options: [
      '6.0 × 10⁵ J kg⁻¹',
      '1.2 × 10⁶ J kg⁻¹',
      '2.4 × 10⁶ J kg⁻¹',
      '4.8 × 10⁶ J kg⁻¹'
    ],
    correctAnswer: 1,
    formulaHint: 'P × t = m × L_v  ==>  L_v = (P × t) / m',
    explanation: 'Masa t = 4 minit = 240 saat.\nTenaga Haba Q = P × t = 500 × 240 = 120,000 J.\nQ = m L_v => 120,000 = 0.1 × L_v\nL_v = 120,000 / 0.1 = 1,200,000 J kg⁻¹ = 1.2 × 10⁶ J kg⁻¹.',
    diagramSvgType: 'phase_change'
  },
  {
    id: 18,
    subtopic: '4.3 Haba Pendam Tentu',
    difficulty: 'Tinggi (KBAT)',
    question: 'Mengapakah penyejukan badan secara pemeluhan (sweating) sangat berkesan untuk menurunkan suhu badan manusia?',
    options: [
      'Peluh yang keluar berasa sejuk berbanding suhu darah',
      'Peluh menyerap haba pendam tentu pengewapan yang tinggi dari kulit untuk bertukar menjadi wap',
      'Peluh menghalang pancaran haba luar daripada memasuki kulit',
      'Peluh meningkatkan muatan haba tentu kulit secara mendadak'
    ],
    correctAnswer: 1,
    formulaHint: 'Penyejukan sejatan: Cecair bertukar gas menyerap Haba Pendam Pengewapan dari permukaan kulit.',
    explanation: 'Apabila peluh tersejat dari permukaan kulit, ia menyerap kuantiti haba pendam tentu pengewapan yang besar daripada badan. Proses ini mengurangkan tenaga haba pada permukaan kulit dan menurunkan suhu badan.',
    diagramSvgType: 'phase_change'
  },

  // ----------------------------------------------------
  // SUBTOPIK 4.4: HUKUM-HUKUM GAS
  // ----------------------------------------------------
  {
    id: 19,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Asas',
    question: 'Hukum Boyle menyatakan hubungan antara Tekanan (P) dan Isipadu (V) bagi suatu gas berjisim tetap pada suhu malar. Antara persamaan berikut, yang manakah mewakili Hukum Boyle?',
    options: [
      'P₁ V₁ = P₂ V₂',
      'V₁ / T₁ = V₂ / T₂',
      'P₁ / T₁ = P₂ / T₂',
      'P₁ T₁ = P₂ T₂'
    ],
    correctAnswer: 0,
    formulaHint: 'Hukum Boyle: P ∝ 1/V pada suhu malar (P₁V₁ = P₂V₂)',
    explanation: 'Hukum Boyle menyatakan bahawa tekanan gas berkadar songsang dengan isipadunya jika suhu dan jisim gas kekal malar. Persamaannya ialah P₁V₁ = P₂V₂.',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 20,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Sederhana',
    question: 'Satu gelembung udara berada di dasar tasik pada tekanan 3.0 atm dengan isipadu 2.0 cm³. Apabila gelembung itu naik ke permukaan tasik di mana tekanannya ialah 1.0 atm (suhu kekal malar), berapakah isipadu gelembung udara di permukaan tasik?',
    options: [
      '3.0 cm³',
      '4.5 cm³',
      '6.0 cm³',
      '9.0 cm³'
    ],
    correctAnswer: 2,
    formulaHint: 'P₁ V₁ = P₂ V₂  ==>  (3.0)(2.0) = (1.0)(V₂)',
    explanation: 'Gunakan Hukum Boyle (suhu malar):\nP₁V₁ = P₂V₂\n(3.0 atm) × (2.0 cm³) = (1.0 atm) × V₂\nV₂ = 6.0 cm³.\nIsipadu gelembung membesar kerana tekanan berkurang.',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 21,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Asas',
    question: 'Apakah syarat utama bagi membolehkan persamaan Hukum Charles (V₁ / T₁ = V₂ / T₂) digunakan?',
    options: [
      'Suhu gas dinyatakan dalam darjah Celsius (°C) dan tekanan berubah',
      'Tekanan gas dan jisim gas adalah kekal malar, serta suhu dinyatakan dalam Kelvin (K)',
      'Isipadu gas kekal malar manakala tekanan bertambah',
      'Ketumpatan gas dikekalkan sifar'
    ],
    correctAnswer: 1,
    formulaHint: 'Hukum Charles: Isipadu berkadar terurus dengan Suhu Mutlak (Kelvin) pada tekanan malar.',
    explanation: 'Hukum Charles terpaksa diguna pada tekanan dan jisim gas yang malar, di mana suhu MUST diwakili dalam unit skala mutlak Kelvin (K = °C + 273).',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 22,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Sederhana',
    question: 'Sebuah belon berisi 1.2 m³ udara pada suhu 27°C dipanaskan pada tekanan malar sehingga suhunya mencapai 87°C. Hitungkan isipadu baharu belon tersebut.',
    options: [
      '1.44 m³',
      '1.60 m³',
      '2.12 m³',
      '3.87 m³'
    ],
    correctAnswer: 0,
    formulaHint: 'Tukar °C ke K dahulu! T₁ = 27 + 273 = 300 K, T₂ = 87 + 273 = 360 K. V₁/T₁ = V₂/T₂',
    explanation: 'Tukarkan suhu ke Kelvin:\nT₁ = 27 + 273 = 300 K\nT₂ = 87 + 273 = 360 K\nV₁ / T₁ = V₂ / T₂\n1.2 / 300 = V₂ / 360\nV₂ = (1.2 × 360) / 300 = 1.44 m³.',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 23,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Sederhana',
    question: 'Berdasarkan Teori Kinetik Gas, mengapakah tekanan suatu gas dalam bekas tertutup (isipadu malar) bertambah apabila suhunya dinaikkan?',
    options: [
      'Saiz molekul gas membesar dan menghimpit dinding bekas',
      'Tenaga kinetik purata molekul bertambah, molekul bergerak lebih laju dan memukul dinding bekas dengan kadar lebih kerap serta daya lebih besar',
      'Bilangan molekul gas di dalam bekas bertambah secara automatik',
      'Daya tarikan antara molekul gas menjadi semakin kuat'
    ],
    correctAnswer: 1,
    formulaHint: 'Suhu naik => Tenaga kinetik purata naik => Perlanggaran molekul dengan dinding lebih kerap & berdaya tinggi.',
    explanation: 'Peningkatan suhu meningkatkan tenaga kinetik purata molekul gas. Molekul bergerak dengan halaju lebih tinggi dan melanggar dinding bekas dengan lebih kerap dan kadar perubahan momentum (daya) yang lebih besar per unit luas, maka tekanan bertambah.',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 24,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Sederhana',
    question: 'Tekanan udara dalam tayar kereta pada suhu 27°C ialah 200 kPa. Selepas perjalan jauh, suhu udara tayar meningkat kepada 57°C. Jika isipadu tayar dianggap tidak berubah, berapakah tekanan udara baharu dalam tayar?',
    options: [
      '220 kPa',
      '240 kPa',
      '280 kPa',
      '422 kPa'
    ],
    correctAnswer: 0,
    formulaHint: 'Hukum Tekanan: P₁ / T₁ = P₂ / T₂ (T dalam Kelvin: T₁ = 300 K, T₂ = 330 K)',
    explanation: 'T₁ = 27 + 273 = 300 K\nT₂ = 57 + 273 = 330 K\nP₁ / T₁ = P₂ / T₂\n200 / 300 = P₂ / 330\nP₂ = (200 × 330) / 300 = 220 kPa.',
    diagramSvgType: 'piston_gas'
  },
  {
    id: 25,
    subtopic: '4.4 Hukum-hukum Gas',
    difficulty: 'Tinggi (KBAT)',
    question: 'Periuk tekanan (pressure cooker) digunakan untuk memasak makanan yang liat seperti daging dengan cepat. Terangkan prinsip Fizik di sebalik penggunaan periuk tekanan ini.',
    options: [
      'Kerapatan cecair bertambah lalu menghalang wap air daripada keluar',
      'Wap air terperangkap meningkatkan tekanan dalam periuk, yang mana menaikkan takat didih air melebihi 100°C supaya makanan dimasak pada suhu yang lebih tinggi',
      'Periuk tekanan mengurangkan haba pendam tentu pengewapan air supaya air mengewap dengan serta-merta',
      'Tekanan tinggi menukarkan tenaga haba kepada tenaga keupayaan kenyal daging'
    ],
    correctAnswer: 1,
    formulaHint: 'Tekanan P bertambah => Takat didih cecair bertambah melebihi 100°C.',
    explanation: 'Pengewapan air dalam ruang tertutup periuk tekanan meningkatkan tekanan gas. Menurut prinsip fizik, peningkatan tekanan menaikkan takat didih air (cth: mencecah 120°C). Air mendidih pada suhu lebih tinggi memindahkan tenaga haba ke makanan dengan lebih pantas.',
    diagramSvgType: 'piston_gas'
  }
];
