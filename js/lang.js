// ───────── ZANKYŌ · language: English is the source text, looked up here when another language is chosen ─────────
const TR = {
  // title and menus
  'Echo of the Blade': 'Kılıcın Yankısı', 'Continue': 'Devam et', 'Draw your sword': 'Kılıcını çek', 'Trials': 'Sınavlar', 'Shrine': 'Tapınak', 'honor': 'onur', 'Deeds': 'Başarılar', 'The way of the blade': 'Kılıcın yolu', 'Settings': 'Ayarlar', 'Return': 'Geri dön',
  'Wanderer': 'Gezgin', 'Demon': 'İblis', 'Best score': 'En yüksek puan', 'Fastest draw': 'En hızlı çekiş', 'Five roads. Five masters. One blade.': 'Beş yol. Beş usta. Tek kılıç.', ', cycle {0}': ', {0}. tur',
  'Volume': 'Ses', 'Music': 'Müzik', 'Screen shake': 'Ekran sarsıntısı', 'Language': 'Dil', 'Toggle full screen': 'Tam ekranı aç veya kapat',
  'Paused': 'Duraklatıldı', 'Return to the fight': 'Dövüşe dön', 'Abandon the road': 'Yolu bırak',
  'Pause': 'Duraklat', 'Difficulty': 'Zorluk', 'Zankyō game view': 'Zankyō oyun görüntüsü', 'Left': 'Sol', 'Right': 'Sağ', 'Heavy': 'Ağır', 'Jump': 'Zıpla', 'Guard': 'Savun', 'Cut': 'Kes', 'Dash': 'Atıl',
  // how to play
  '<kbd>A</kbd> <kbd>D</kbd> move, <kbd>W</kbd> or <kbd>Space</kbd> jump (twice)': '<kbd>A</kbd> <kbd>D</kbd> yürü, <kbd>W</kbd> veya <kbd>Boşluk</kbd> zıpla (iki kez)',
  '<kbd>J</kbd> or left click: four-cut chain, also in the air': '<kbd>J</kbd> veya sol tık: dört vuruşluk zincir, havada da olur',
  '<kbd>K</kbd>: rising cut. Hold, then release: charged strike. In the air: plunge': '<kbd>K</kbd>: yükselen kesik. Basılı tutup bırak: yüklü vuruş. Havada: dalış',
  '<kbd>U</kbd> or <kbd>F</kbd>: throw a kunai. Press again to flash step to whoever it struck': '<kbd>U</kbd> veya <kbd>F</kbd>: kunai fırlat. Yeniden basınca sapladığın düşmanın yanında belirirsin',
  '<kbd>L</kbd> or right click: guard. Tap at the moment of impact to deflect': '<kbd>L</kbd> veya sağ tık: savun. Darbe inerken dokunursan savuşturursun',
  '<kbd>Shift</kbd>: dash. Slip a blow at the last instant and time slows': '<kbd>Shift</kbd>: atıl. Bir darbeden son anda sıyrılırsan zaman yavaşlar',
  '<kbd>I</kbd> or <kbd>Q</kbd>: Zanshin, when Echo is full': '<kbd>I</kbd> veya <kbd>Q</kbd>: Yankı dolunca Zanshin',
  'Every foe has <b>posture</b>. Deflect and press until it breaks, then cut beside them to execute. Attacks marked <b class="r">危</b> cannot be deflected: dash through, or jump the low ones. Strike at the same instant as a foe and the blades clash.': 'Her düşmanın bir <b>dengesi</b> vardır. Bozulana kadar savuştur ve üstüne git, sonra yanında kesip infaz et. <b class="r">危</b> işaretli saldırılar savuşturulamaz: içinden atıl, alçaktan gelenlerin üstünden zıpla. Düşmanla aynı anda vurursan kılıçlar çarpışır.',
  'After the first fight on each road, choose your way: marked warriors, wandering duelists, shrines and traders each pay differently.': 'Her yolda ilk dövüşten sonra yönünü sen seçersin: işaretli savaşçılar, gezgin düellocular, tapınaklar ve tüccarlar farklı ödüller verir.',
  'Vary your moves to raise your style. Style multiplies score, and score becomes honor for the shrine. Gamepads work too.': 'Hamlelerini çeşitlendirdikçe stilin yükselir. Stil puanı katlar, puan da tapınakta harcayacağın onura dönüşür. Oyun kolu da çalışır.',
  // loadout
  'Before the road': 'Yola çıkmadan', 'Set out': 'Yola çık', 'Weapon': 'Silah', 'Outfit': 'Kıyafet', 'Vows': 'Yeminler', 'Each vow makes the road harder and its honor richer.': 'Her yemin yolu zorlaştırır, kazandırdığı onuru artırır.',
  'In hand': 'Elinde', 'Take up': 'Eline al', '{0} honor': '{0} onur', '+{0}% honor': '+%{0} onur', 'Worn': 'Kuşanıldı', 'Wear': 'Kuşan',
  'Balanced. Four cuts, then a dash strike that crosses the field.': 'Dengeli. Dört kesik, ardından meydanı baştan başa geçen bir atılış.',
  'Slow and vast. Its swings shrug off light blows; its charge splits the earth.': 'Yavaş ve devasa. Savururken hafif darbeler seni durduramaz, yüklü vuruşu toprağı yarar.',
  'Swallow Pair': 'Çifte Kırlangıç', 'Two short blades. A six-cut flurry, and a storm of steel when charged.': 'İki kısa kılıç. Altı vuruşluk bir yağmur, yüklenince de çelik fırtınası.',
  'Long reach. Wide arcs strike both sides, and the charge becomes a whirlwind.': 'Uzun menzil. Geniş kavisler iki yanı da biçer, yüklü vuruşu kasırgaya döner.',
  'Indigo': 'Çivit', 'Pilgrim White': 'Hacı Beyazı', 'Autumn Blood': 'Güz Kanı', 'Night Crow': 'Gece Kargası', 'Pine Wind': 'Çam Rüzgârı', 'Sovereign Gold': 'Hükümdar Altını',
  'Vow of Frailty': 'Kırılganlık Yemini', 'Every wound you take is 40% deeper.': 'Aldığın her yara %40 daha derin olur.', 'Vow of Haste': 'Acele Yemini', 'Foes strike 15% faster.': 'Düşmanlar %15 daha hızlı vurur.', 'Vow of Famine': 'Kıtlık Yemini', 'All healing is halved.': 'Tüm iyileşmeler yarıya iner.', 'Vow of the Horde': 'Sürü Yemini', 'An elite leads every wave.': 'Her dalganın başında seçkin bir savaşçı olur.', 'Vow of Darkness': 'Karanlık Yemini', 'No glint warns you of a blade.': 'Hiçbir parıltı seni kılıca karşı uyarmaz.', 'Vow of Silence': 'Sessizlik Yemini', 'Zanshin is forbidden.': 'Zanshin yasaktır.',
  // trials
  'Omen of the day': 'Günün kehaneti', '{0}, with {1}. {2}.': '{0}. Sanatlar: {1}. {2}.', 'and': 've', 'Best today:': 'Bugünün en iyisi:',
  'Blood Moon Vigil': 'Kan Ayı Nöbeti', 'Hold as long as you can. Every fifth wave, someone with a name.': 'Dayanabildiğin kadar dayan. Her beşinci dalgada adı olan biri gelir.', 'Your longest: wave {0}': 'En uzun nöbetin: {0}. dalga', 'Never yet attempted': 'Henüz denenmedi',
  'Five Masters': 'Beş Usta', 'Choose three arts, then face every master in turn, against the clock.': 'Üç sanat seç, sonra bütün ustalarla sırayla ve zamana karşı dövüş.', 'Your fastest: {0}': 'En hızlın: {0}', 'Never yet finished': 'Henüz bitirilmedi',
  'One foe at a time, and no one dies but them.': 'Her seferinde tek düşman. Onlardan başka kimse ölmez.',
  // shrine
  'Blade spirit': 'Kılıcın ruhu', 'Vitality': 'Dirilik', '+12 health': '+12 can', 'Edge': 'Keskinlik', '+6% damage': '+%6 hasar', 'Echo': 'Yankı', '+8% Echo gain': '+%8 Yankı kazancı', 'Calm': 'Sükûnet', 'Wider deflect, more posture': 'Daha geniş savuşturma, daha sağlam denge', 'Fate': 'Kader', '+1 reroll each run': 'Her yolculukta +1 yeniden çekme', 'Mastered': 'Ustalaştın',
  'Moonlight': 'Ay Işığı', 'Crimson': 'Kızıl', 'Jade': 'Yeşim', 'Sovereign': 'Hükümdar', 'Void': 'Boşluk',
  // HUD, results
  'Zanshin ready': 'Zanshin hazır', 'cuts': 'vuruş', 'Dull': 'Kör', 'Keen': 'Keskin', 'Fierce': 'Amansız', 'Lethal': 'Ölümcül', 'Demonic': 'Şeytani', 'Divine': 'İlahi',
  'Between the roads': 'Yolların arasında', 'The sixth road': 'Altıncı yol', 'The dojo': 'Dojo', 'Cycle {0}, road {1} of 5': '{0}. tur, yol {1}/5', 'Road {0} of 5': 'Yol {0}/5',
  '+{0} honor': '+{0} onur', '+{0} honor, and the {1} outfit': '+{0} onur ve {1} kıyafeti', '{0} of {1}': '{0}/{1}', 'Done': 'Tamam',
  'Score': 'Puan', 'Fallen foes': 'Devrilen düşman', 'Deflects': 'Savuşturma', 'Perfect dodges': 'Kusursuz sıyrılma', 'Executions': 'İnfaz', 'Longest chain': 'En uzun zincir', 'Finest style': 'En iyi stil', 'Time': 'Süre',
  'You held for {0} wave.': '{0} dalga dayandın.', 'You held for {0} waves.': '{0} dalga dayandın.', 'Your longest vigil.': 'Bu senin en uzun nöbetin.', 'Your best today.': 'Bugünün en iyisi.', 'A new best score.': 'Yeni en yüksek puan.', 'You reached {0}{1}.': 'Ulaştığın yer: {0}{1}.',
  'Rise again': 'Yeniden ayağa kalk', 'Return to the lake': 'Göle dön', 'Walk on, stronger foes await': 'Yürümeye devam et, daha güçlüleri bekliyor', 'Lay down the sword': 'Kılıcını bırak',
  'The red moon sets': 'Kızıl ay batıyor', 'The throne is empty. Walk again, and a sixth road will be waiting.': 'Taht boş. Yeniden yürü, altıncı bir yol seni bekliyor olacak.', 'The throne is empty. The road is not.': 'Taht boş. Yol değil.', 'The bell falls silent': 'Çan susuyor', 'Every echo has been answered. For now, there is only wind.': 'Her yankı karşılığını buldu. Şimdilik yalnızca rüzgâr var.', 'Five masters, one breath': 'Beş usta, tek nefes', 'Your fastest yet.': 'Bu senin en hızlın.', 'They bow, and are gone.': 'Eğilip selam verdiler ve gittiler.',
  // arts
  'Choose an art': 'Bir sanat seç', 'Draw again ({0})': 'Yeniden çek ({0})', 'Held {0} of {1}': 'Sende {0}/{1}', 'Common': 'Sıradan', 'Rare': 'Nadir', 'Legendary': 'Efsanevi', 'Pact': 'Ahit', 'Duo': 'İkili',
  'Crimson Edge': 'Kızıl Ağız', 'Your blade deals 18% more damage.': 'Kılıcın %18 daha fazla hasar verir.',
  'Still Water': 'Durgun Su', 'The deflect window widens by a third.': 'Savuşturma aralığı üçte bir genişler.',
  'Ringing Steel': 'Çınlayan Çelik', 'Each deflect bursts outward, wounding all nearby.': 'Her savuşturma dışa patlar, yakındaki herkesi yaralar.',
  'Thirsting Blade': 'Susamış Kılıç', 'Every kill restores 4 health.': 'Öldürdüğün her düşman 4 can verir.',
  'Severing Wind': 'Kesen Rüzgâr', 'Combo finishers and charged strikes release a flying cut.': 'Zincirin son vuruşu ve yüklü vuruşlar uçan bir kesik salar.',
  'Raijin’s Drum': 'Raijin’in Davulu', 'Every sixth hit calls down lightning.': 'Her altıncı vuruş yıldırım indirir.',
  'Ember Oil': 'Kor Yağı', 'Hits set enemies alight for three seconds.': 'Vuruşlar düşmanları üç saniye yakar.',
  'Shadow Twin': 'Gölge İkiz', 'A shadow repeats each of your cuts for 35% damage.': 'Bir gölge her kesiğini %35 hasarla yineler.',
  'Hare’s Step': 'Tavşan Adımı', 'Gain one more dash before you must rest.': 'Soluklanmadan önce bir kez daha atılırsın.',
  'Razor Gale': 'Ustura Esintisi', 'Dashing through enemies cuts them.': 'İçinden atıldığın düşmanlar kesilir.',
  'Death Before Dishonor': 'Onursuzluktansa Ölüm', 'Below 35% health, deal 50% more damage.': 'Canın %35’in altındayken %50 daha fazla hasar verirsin.',
  'Mountain Heart': 'Dağ Yürekli', 'Raise maximum health by 25 and heal 50.': 'Azami canın 25 artar, 50 can kazanırsın.',
  'Executioner’s Rite': 'Celladın Ayini', 'Executions restore 10 more health.': 'İnfazlar 10 can daha verir.',
  'Blossom of Blood': 'Kan Çiçeği', 'Executed enemies burst, staggering those around them.': 'İnfaz edilen düşmanlar patlar, çevresindekileri sersemletir.',
  'Empty Mind': 'Boş Zihin', 'Zanshin needs 20 less Echo.': 'Zanshin 20 daha az Yankı ister.',
  'Thousand Cuts': 'Bin Kesik', 'Zanshin deals 45% more damage.': 'Zanshin %45 daha fazla hasar verir.',
  'Temple Bell': 'Tapınak Çanı', 'Gain Echo 30% faster.': 'Yankı %30 daha hızlı dolar.',
  'Hawk Eye': 'Şahin Gözü', '14% chance for a cut to strike twice as deep.': 'Her kesiğin iki kat derine inme şansı %14.',
  'Sword Dance': 'Kılıç Dansı', 'Attack 10% faster.': '%10 daha hızlı saldırırsın.',
  'Lacquered Mail': 'Lake Zırh', 'Take 14% less damage.': '%14 daha az hasar alırsın.',
  'Second Fang': 'İkinci Diş', 'Carry one more kunai, and recover them faster.': 'Bir kunai daha taşır, onları daha çabuk toplarsın.',
  'Lightning Step': 'Şimşek Adım', 'The strike after a flash step deals 60% more damage.': 'Şimşek adımdan sonraki vuruş %60 daha fazla hasar verir.',
  'Golden Palm': 'Altın Avuç', 'Foes drop 50% more coins.': 'Düşmanlar %50 daha fazla para düşürür.',
  'Unbroken Chain': 'Kırılmaz Zincir', 'Every tenth cut in a chain restores 4 health.': 'Zincirdeki her onuncu kesik 4 can verir.',
  'Winter’s Breath': 'Kışın Soluğu', 'Deflects freeze the air: foes nearby move at half speed.': 'Savuşturmalar havayı dondurur: yakındaki düşmanlar yarı hıza düşer.',
  'Mirror Guard': 'Ayna Savunması', 'Projectiles you deflect return as three.': 'Savuşturduğun atışlar üçe katlanıp geri döner.',
  'Immovable': 'Sarsılmaz', 'Light blows no longer interrupt your attacks, and hurt 30% less.': 'Hafif darbeler artık saldırını kesmez ve %30 daha az acıtır.',
  'Will-o’-the-Wisps': 'Ruh Ateşleri', 'Spirit flames circle you and hunt nearby foes.': 'Ruh alevleri çevrende döner, yakındaki düşmanları avlar.',
  'Ascending Dragon': 'Yükselen Ejder', 'Your rising cut wakes a dragon that lifts and tears all before you.': 'Yükselen kesiğin, önündeki herkesi kaldırıp parçalayan bir ejder uyandırır.',
  'Thousand Petals': 'Bin Taçyaprak', 'Every cut leaves petals that burst a moment later.': 'Her kesik, bir an sonra patlayan taçyapraklar bırakır.',
  'Each cut in a chain adds 1.5% damage, up to 90%.': 'Zincirdeki her kesik hasarı %1,5 artırır, en çok %90.',
  'The Stopped Bell': 'Duran Çan', 'Perfect dodges hold time twice as long, and your next cut always strikes deep.': 'Kusursuz sıyrılmalar zamanı iki kat uzun tutar, sonraki kesiğin hep derine iner.',
  'Moon-Cleaver': 'Ay Yaran', 'A fully charged strike cuts everything ahead, as far as the eye can see.': 'Tam yüklü vuruş, göz alabildiğine önündeki her şeyi keser.',
  'Lotus Vow': 'Nilüfer Yemini', 'Once, rise again from death with half health.': 'Bir kereliğine ölümden yarı canla dönersin.',
  'Pact of Blood': 'Kan Ahdi', 'Deal 60% more damage. Lose 30 maximum health.': '%60 daha fazla hasar verirsin. Azami canın 30 azalır.',
  'Pact of Madness': 'Delilik Ahdi', 'Posture damage is doubled. You can deflect, but never block.': 'Dengeye verdiğin hasar iki katına çıkar. Savuşturabilirsin ama asla bloklayamazsın.',
  'Pact of the Hollow': 'Boşluk Ahdi', 'Echo fills twice as fast. Nothing you slay heals you.': 'Yankı iki kat hızlı dolar. Öldürdüklerin sana can vermez.',
  'Storm of Embers': 'Kor Fırtınası', 'Lightning falls every third hit, over twice the ground.': 'Yıldırım her üçüncü vuruşta ve iki kat geniş alana düşer.',
  'Frozen Moon': 'Donmuş Ay', 'Flying cuts chill all they touch and strike half again as hard.': 'Uçan kesikler değdiğini dondurur ve bir buçuk kat sert vurur.',
  'Pack of Shadows': 'Gölge Sürüsü', 'A flash step leaves three shadows, each cutting in turn.': 'Şimşek adım, sırayla kesen üç gölge bırakır.',
  // deeds
  'The First Hundred': 'İlk Yüz', 'Defeat 100 foes': '100 düşman yen', 'River of Swords': 'Kılıç Irmağı', 'Defeat 1,000 foes': '1.000 düşman yen', 'Deflect 150 blows': '150 darbe savuştur', 'Moon Behind Clouds': 'Bulut Ardındaki Ay', 'Perfectly dodge 60 blows': '60 darbeden kusursuz sıyrıl', 'Clean Endings': 'Temiz Son', 'Execute 75 foes': '75 düşman infaz et', 'Between Heartbeats': 'İki Kalp Atışı Arası', 'Flash step 100 times': '100 kez şimşek adım at', 'Unmoved': 'Sarsılmadın', 'Win 5 blade locks': '5 kılıç kilidi kazan', 'Godspeed': 'Tanrı Hızı', 'Win a standoff in under 240 ms': 'Karşı karşıya bir düelloyu 240 ms altında kazan', 'No Name Left': 'Adı Kalmadı', 'Defeat 5 wandering duelists': '5 gezgin düellocu yen', 'Hundred Cuts': 'Yüz Kesik', 'Survive a hundred-cut battle': 'Yüz kesiklik bir savaştan sağ çık', 'Untouched Rider': 'Dokunulmaz Süvari', 'Finish the night ride unharmed': 'Gece sürüşünü yara almadan bitir', 'Flawless Master': 'Kusursuz Usta', 'Defeat a master without being hit in the fight': 'Bir ustayı dövüşte hiç darbe almadan yen', 'Unbroken': 'Kopmayan', 'Reach a chain of 100 cuts': '100 vuruşluk zincire ulaş', 'The Red Moon Sets': 'Kızıl Ay Batıyor', 'Defeat the Shōgun': 'Shōgun’u yen', 'The First Echo': 'İlk Yankı', 'Walk the sixth road to its end': 'Altıncı yolu sonuna kadar yürü', 'Master of Arms': 'Silah Ustası', 'Win with all four weapons': 'Dört silahla da kazan', 'The Long Vigil': 'Uzun Nöbet', 'Hold the Blood Moon Vigil for 15 waves': 'Kan Ayı Nöbeti’nde 15 dalga dayan', 'Finish the trial of the Five Masters': 'Beş Usta sınavını bitir',
  // places. The haiku keep their 5-7-5 in Turkish too
  'The Whispering Grove': 'Fısıldayan Koru', 'Ten thousand stalks bend. / One man walks through them, unbent. / The crows already know.': 'On bin dal eğik. / Biri eğilmez, yürür. / Kargalar bilir.',
  'The Village That Burned': 'Yanan Köy', 'Smoke writes on the sky / the names of those who lived here. / The wind turns the page.': 'Is, göğe yazar / yitip giden adları. / Yel sayfa açar.',
  'Temple of the Ninth Winter': 'Dokuzuncu Kışın Tapınağı', 'Snow forgives the blood. / By morning it will have been / a clean white story.': 'Kar kanı örter. / Sabaha kalan yalnız / bembeyaz masal.',
  'The Mirror Lake': 'Ayna Göl', 'The moon in the lake. / You lean down to look at it / and it draws a sword.': 'Gölde ay durur. / Eğilip bakarsın da / o kılıç çeker.',
  'Castle of the Red Moon': 'Kızıl Ay Kalesi', 'He asked for a throne / and was given one of bones. / Now it is your turn.': 'Bir taht istedi. / Kemikten oldu tahtı. / Sıra sendedir.',
  'Where the Echoes Gather': 'Yankıların Toplandığı Yer', 'Strike the bell and leave. / A thousand winters later / it is still ringing.': 'Çanı çal ve git. / Bin kış gelip geçse de / o hâlâ çınlar.',
  'The Night Ride': 'Gece Sürüşü', 'No road, only grass. / The moon keeps pace beside us. / Behind, other hooves.': 'Yol yok, yalnız ot. / Ay yanımızda koşar. / Arkada nallar.',
  // masters and duelists
  'The Crow Who Collects Swords': 'Kılıç Biriktiren Karga', 'Abbot of the Burning Sutra': 'Yanan Sutranın Başrahibi', 'Widow of the Ninth Winter': 'Dokuzuncu Kışın Dulu', 'Your Own Reflection': 'Kendi Yansıman', 'The Oni Upon the Bone Throne': 'Kemik Tahttaki Oni', 'The Boy Who Outran the Rain': 'Yağmurdan Hızlı Koşan Çocuk', 'Blind Goro': 'Kör Goro', 'He Listens for Your Heart': 'Kalbinin Sesini Dinler', 'Last Knife of the Drowned Clan': 'Boğulan Klanın Son Bıçağı', 'Every Blade You Have Ever Answered': 'Karşılık Verdiğin Her Kılıç',
  // the road
  'The road divides': 'Yol ayrılıyor', 'The open road': 'Açık yol', 'Foes bar the way.': 'Düşmanlar yolu kesmiş.', 'An art': 'Bir sanat', 'The bloodied road': 'Kanlı yol', 'A marked warrior leads them.': 'Başlarında işaretli bir savaşçı var.', 'An art, rare or better': 'Nadir veya daha iyi bir sanat', 'The red field': 'Kızıl meydan', 'They come without end. Each falls to a single cut.': 'Ardı arkası kesilmez. Her biri tek kesikte düşer.', 'Many coins and an art': 'Bolca para ve bir sanat', 'The crossroads': 'Dört yol ağzı', 'A lone duelist waits for someone worth fighting.': 'Yalnız bir düellocu, dövüşmeye değer birini bekliyor.', 'A legendary art': 'Efsanevi bir sanat', 'The quiet road': 'Sessiz yol', 'An old shrine, untouched.': 'El değmemiş eski bir tapınak.', 'Healing or a bargain': 'Şifa ya da pazarlık', 'The lantern road': 'Fenerli yol', 'A trader who asks no questions.': 'Soru sormayan bir tüccar.', 'Spend your coins': 'Paranı harca',
  'The lantern trader': 'Fenerli tüccar', 'You carry {0} 文': 'Üzerinde {0} 文 var', 'Warm sake': 'Sıcak sake', 'Restore 45% of your health.': 'Canının %45’ini geri kazan.', 'Fortune slip': 'Fal kâğıdı', 'One more chance to draw arts again.': 'Sanatları yeniden çekmek için bir hak daha.', 'Sold': 'Satıldı', 'Walk on': 'Yoluna devam et',
  'An old shrine': 'Eski bir tapınak', 'The candle has not gone out': 'Mumu hâlâ sönmemiş', 'Drink': 'İç', 'Restore half of your health.': 'Canının yarısını geri kazan.', 'Healing': 'Şifa', 'Pray': 'Dua et', 'Raise maximum health by 15 and fill your Echo.': 'Azami canın 15 artar, Yankın dolar.', 'Strength': 'Güç', 'Bleed on the stone': 'Taşa kanını akıt', 'Give a third of your health for a legendary art.': 'Efsanevi bir sanat için canının üçte birini ver.', 'A bargain': 'Pazarlık',
  // calls during a fight
  'Tap <b>斬</b> again and again': 'Durmadan <b>斬</b> düğmesine dokun', 'Hammer <kbd>J</kbd>': 'Durmadan <kbd>J</kbd> bas', 'Their guard is open': 'Savunması açıldı', 'Driven back': 'Geri püskürtüldün', 'Their blade was heavier': 'Onun kılıcı daha ağırdı',
  '{0} foe': '{0} düşman', 'Marked with {0}': '{0} işaretini taşıyor', 'Swift': 'Çevik', 'Iron': 'Demir', 'Ember': 'Kor', 'Echoing': 'Yankılı',
  'Every blow kills. <b>Do not stop.</b>': 'Her darbe öldürür. <b>Sakın durma.</b>', 'The field is silent': 'Meydan sessiz', '{0} fell': '{0} düşman devrildi', 'Every cut leaves an echo': 'Her kesik bir yankı bırakır', 'This is where they gather': 'Burada toplanırlar', 'cleansed': 'arındı', '{0} has fallen': '{0} devrildi',
  'Wave {0}': '{0}. dalga', 'Someone has come for you': 'Biri senin için geldi', 'The moon does not set': 'Ay batmıyor', '{0} remain': '{0} usta kaldı',
  'Wait for the flash, then tap <b>斬</b>': 'Parıltıyı bekle, sonra <b>斬</b> düğmesine dokun', 'Wait for the flash, then <kbd>J</kbd>': 'Parıltıyı bekle, sonra <kbd>J</kbd>', 'First blood': 'İlk kan', 'Too soon': 'Çok erken', 'Too slow': 'Çok yavaş', 'An impatient blade cuts only air': 'Sabırsız kılıç yalnızca havayı keser', 'The crow had already flown': 'Karga çoktan uçmuştu', 'Again': 'Yeniden', 'No one dies in the dojo': 'Dojoda kimse ölmez',
  // hints
  'Your Echo is full — <kbd>I</kbd> or <kbd>Q</kbd> to unleash <b>Zanshin</b>': 'Yankın doldu. <b>Zanshin</b> için <kbd>I</kbd> veya <kbd>Q</kbd>',
  'Tap <kbd>L</kbd> just as the blade lands to <b>deflect</b> — it breaks their posture, not yours': '<b>Savuşturmak</b> için tam kılıç inerken <kbd>L</kbd>. Senin değil, onun dengesi bozulur',
  'Shields turn light cuts. Use <kbd>K</kbd>, or <b>flash step</b> behind them': 'Kalkan hafif kesikleri çevirir. <kbd>K</kbd> kullan ya da <b>şimşek adımla</b> arkasına geç',
  'Posture broken — press <kbd>J</kbd> beside them to <b>execute</b>': 'Dengesi bozuldu. <b>İnfaz</b> için yanında <kbd>J</kbd>',
  'A <b>ward</b> swallows one blow. Cut down the seer who cast it': '<b>Tılsım</b> bir darbeyi yutar. Onu yapan kâhini kes',
  'Deflect an arrow to send it back to its owner': 'Oku savuşturursan sahibine geri döner',
  'The red line turns <b>white</b> just before the shot. Deflect it, or be elsewhere': 'Kırmızı çizgi atıştan hemen önce <b>beyaza</b> döner. Savuştur ya da orada olma',
  'A <b>white glint</b> means a blade is coming. Tap <kbd>L</kbd> on the strike to deflect': '<b>Beyaz parıltı</b> kılıcın geldiğini haber verir. Savuşturmak için darbe anında <kbd>L</kbd>',
  'Each road leads to the same master, by different company': 'Her yol aynı ustaya çıkar, yalnız yolda karşına çıkanlar değişir',
  '<b>斬</b> cuts · hold <b>重</b> then release for a charged strike · <b>守</b> guards': '<b>斬</b> keser · <b>重</b> basılı tutup bırakınca yüklü vuruş · <b>守</b> savunur',
  '<kbd>J</kbd> cut · <kbd>K</kbd> launch, or hold and release for a <b>charged strike</b> · <kbd>L</kbd> guard · <kbd>Shift</kbd> dash': '<kbd>J</kbd> kes · <kbd>K</kbd> havaya kaldır, basılı tutup bırakınca <b>yüklü vuruş</b> · <kbd>L</kbd> savun · <kbd>Shift</kbd> atıl',
  'Throw a kunai with <kbd>U</kbd>, then press again to appear beside whoever it struck': '<kbd>U</kbd> ile kunai fırlat, yeniden basınca sapladığın düşmanın yanında belir',
  'Leap the barricades with <kbd>W</kbd>': 'Barikatların üstünden <kbd>W</kbd> ile atla',
  'Hold your seat: <kbd>A</kbd> <kbd>D</kbd> to close in, <kbd>J</kbd> to cut either side, <kbd>L</kbd> to deflect': 'Eyerde kal: yaklaşmak için <kbd>A</kbd> <kbd>D</kbd>, iki yanı kesmek için <kbd>J</kbd>, savuşturmak için <kbd>L</kbd>',
  '<b>危</b> cannot be deflected — <kbd>Shift</kbd> dash through it, or jump the low sweeps': '<b>危</b> savuşturulamaz. <kbd>Shift</kbd> ile içinden atıl, alçak süpürmelerin üstünden zıpla',
  'Kunai set. Press <kbd>U</kbd> again to <b>flash step</b> to it': 'Kunai saplandı. <b>Şimşek adım</b> için yeniden <kbd>U</kbd>',
  // dojo lessons
  'Watch for the <b>white glint</b>. Tap <kbd>L</kbd> as the blade lands to deflect': '<b>Beyaz parıltıyı</b> kolla. Savuşturmak için kılıç inerken <kbd>L</kbd>',
  'A thrust, or a low sweep marked <b>危</b>. Jump the sweep with <kbd>W</kbd>': 'Ya bir saplama ya da <b>危</b> işaretli alçak bir süpürme. Süpürmenin üstünden <kbd>W</kbd> ile zıpla',
  'His shield turns cuts. Throw <kbd>U</kbd>, press again to step behind him, or break it with <kbd>K</kbd>': 'Kalkanı kesikleri çevirir. <kbd>U</kbd> fırlat, yeniden basıp arkasına geç ya da <kbd>K</kbd> ile kır',
  'Send his arrows back with <kbd>L</kbd>': 'Oklarını <kbd>L</kbd> ile geri gönder',
  'Dodge with <kbd>Shift</kbd> as he strikes, and time slows': 'Vurduğu anda <kbd>Shift</kbd> ile sıyrıl, zaman yavaşlasın',
  'He guards. Keep cutting to break his posture, then <kbd>J</kbd> beside him to execute': 'Savunur. Dengesini bozana kadar kes, sonra infaz için yanında <kbd>J</kbd>',
  'He ignores light cuts. Hold <kbd>K</kbd>, then release': 'Hafif kesikleri umursamaz. <kbd>K</kbd> basılı tut, sonra bırak',
  'The line turns white, then he fires': 'Çizgi beyaza döner, sonra ateş eder',
  'Cut the spirit flames out of the air, then the seer': 'Ruh alevlerini havada kes, sonra kâhini',
};
const LANGS = { en: 'English', tr: 'Türkçe' };
const LANG = () => LANGS[Save.d.lang] ? Save.d.lang : /^tr\b/i.test(navigator.language || '') ? 'tr' : 'en';
// T('Wave {0}', 3): the text in the chosen language, with its blanks filled
function T(s, ...a) { const r = LANG() === 'tr' && Object.hasOwn(TR, s) ? TR[s] : s; return a.length ? r.replace(/\{(\d)\}/g, (m, i) => a[i]) : r; }
const num = n => n.toLocaleString(LANG() === 'tr' ? 'tr-TR' : 'en-US');
// fixed text in index.html: elements marked data-h are translated whole, everything else text by text
const STATIC = (() => {
  const L = [], put = (s, f) => { const k = s.trim(); if (/[A-Za-z]/.test(k)) L.push(() => f(s.replace(k, () => T(k)))); };
  for (const e of document.querySelectorAll('[data-h]')) put(e.innerHTML, v => e.innerHTML = v);
  for (const e of document.querySelectorAll('[aria-label]')) put(e.getAttribute('aria-label'), v => e.setAttribute('aria-label', v));
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; n = w.nextNode();) { const q = n; if (!q.parentElement.closest('[data-h],script')) put(q.data, v => q.data = v); }
  return L;
})();
function applyLang() { document.documentElement.lang = LANG(); document.title = `Zankyō — ${T('Echo of the Blade')}`; STATIC.forEach(f => f()); }
