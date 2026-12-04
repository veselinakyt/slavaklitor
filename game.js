const $ = id => document.getElementById(id);

const I18N = {
  ru: {
    logo: 'В петле',
    newGame: 'новая игра',
    load: 'загрузить',
    save: 'сохранить',
    settings: 'настройки',
    exit: 'выйти',
    volume: 'Громкость',
    lang: 'Язык',
    fx: 'Эффекты',
    fxOn: 'Вкл.',
    fxOff: 'Выкл.',
    reset: 'сбросить',
    toMenu: 'в меню',
    toMainMenu: 'в главное меню',
    slot: 'Слот ',
    empty: 'Пусто',
    saveAvail: 'Сохранение доступно',
    deleteBtn: 'удалить',
    yes: 'да',
    no: 'нет',
    failTitle: 'СРОК НЕ ОТБЫТ',
    retryCourt: 'вернуться к зданию суда',
    winTitle: 'ФИНАЛ: ВОЗВРАЩЕНИЕ ДОМОЙ',
    winDesc: 'На тысячу первый виток за окном показались знакомые улицы. Оперативник открыл дверь: «Хороший ты парень, Слава. Запомни этот урок, забудь слово "клитор" и иди домой».',
    winStats: 'Срок отбыт. Тысяча первый виток завершён.',
    crankTitle: 'ЗАКРУТИ ОКНО! (ДЕРЖИСЬ ЗА РУЧКУ!)',
    crankHint: 'Крути колесо мышкой/пальцем или жми [ ПРОБЕЛ / E ]',

    modNew: 'Начать новую игру? Предыдущий прогресс будет сброшен.',
    modExit: 'Закрыть игру?',
    modMenu: 'Выйти в главное меню? Несохранённый прогресс пропадёт.',
    modDel: 'Удалить сохранение из Слота ',
    modOverwrite: 'Перезаписать Слот ',
    modSave: 'Сохранить игру в Слот ',
    modLoad: 'Загрузить сохранение из Слота ',

    titles: {
      nevsky: 'Невский проспект и задержание',
      court: 'Зал судебных заседаний',
      car: 'Патрульная машина (Петля)'
    },
    loops: {
      nevsky: 'Сутки: 0 / 7 — Пролог: Невский проспект',
      court: 'Сутки: 0 / 7 — Среда: Зал судебных заседаний',
      car: 'Сутки: 1–7 — Временная петля: Патрульная машина'
    },

    spNarrator: 'История',
    spSlava: 'Слава',
    spJudge: 'Судья',
    spOper: 'Оперативник',
    spArch: 'Подворотня',
    spWin: 'Витрины',
    spScales: 'Весы правосудия',
    spAtlas: 'Анатомическое пособие',
    spTrans: 'Переход',

    // --- СЦЕНА 1: НЕВСКИЙ -> ГОСТИНЫЙ ДВОР -> ЗАДЕРЖАНИЕ -> ОВД ---
    nevskyStart: 'Приехали в центр, а митинг какой-то тухлый, нет ощущения праздника. Надо растормошить реальность! Идём по Невскому вдоль серых фасадов и витрин.',
    slogans: [
      '«Иртыш — русская река! Даву в тюрьму! Бузову в Госдуму!»',
      '«Долой испанскую инквизицию! Я не знаю, кто такой Глеб Аладдев!»',
      '«Клитор — нежная штучка! Лизай, а не кусай!»'
    ],
    archReply: 'Сырой питерский двор-колодец с облупленной штукатуркой. Туда сейчас бежать незачем.',
    winReply: '«Британские пекарни» и сувенирные лавки. Люди за стеклом спокойно пьют кофе, будто вокруг ничего не происходит.',
    crowdReply: 'Навстречу бежит толпа, будто её трактором давят, и пробегает взвод ОМОНа. Нас не трогают — у нас своя движуха.',
    btnShout: 'крикнуть лозунг',
    btnToGostiny: 'дойти до Гостиного двора →',

    gostinyText: 'Встали у перехода рядом с Гостиным двором, ждём друзей. Слава забрался на переход как на трибуну и кричит: «Клитор — нежная штучка! Лизай, а не кусай!» Тут их и засняли репортёры.',
    btnGoHome: 'пойти домой через Площадь Восстания →',

    arrestStep1: 'Спустя пару дней Слава выходит из дома — к нему подходят оперативники.',
    arrestStep2: 'Здравствуйте, Слава. На вас поступило заявление от гражданина. Проедемте с нами в отделение.',
    arrestStep2_5: 'Хорошо.',
    arrestStep3: 'Садятся в машину, Слава звонит адвокату. По дороге в отдел оперативники смеются и травят байки про кота, который у слепой старушки сосиски из холодильника воровал.',
    arrestStep4: 'Обсудили даже, где клитор находится и как приятнее для женщины с ним взаимодействовать. Приезжают в отделение.',
    btnToStation: 'войти в отделение полиции →',

    stationStep1: 'В отделе дают протокол, а там написано, что Слава шёл по Невскому и кричал «клитор — мерзкая сучка» вместо «нежной штучки»! Естественно, он с протоколом не согласился.',
    stationStep2: 'Девушки, ну я же за ваши права наслаждаться борюсь! Вы же это понимаете?',
    stationStep3: 'Вокруг были женщины-полицейские, все вежливые: «Да, мы понимаем, но заявление надо отработать. Раз с протоколом не согласны — будете ждать суда в камере».',
    stationStep4: 'Снял шнурки и шарф под опись, сел в камеру читать книгу Евгения Алёхина «Рутина». Через полчаса приехал адвокат Павел Ясман, дали бумажку на суд в среду и отпустили домой.',
    btnToCourt: 'поехать в суд в среду →',

    // --- СЦЕНА 2: СУД ---
    courtStart: 'Приехали к десяти, но заседания ждали пять часов. Заходят в зал — Слава смотрит на судью, и ему чудится, что у того рожки, как у чёртика...',
    btnCont: 'продолжить →',
    court1: 'Слушается дело об административном правонарушении. Согласно протоколу, гражданин выкрикивал нецензурную брань на Невском проспекте. Что скажете в своё оправдание?',
    btnShowAtlas: 'показать анатомическое пособие',
    btnWatchVideo: 'настоять на просмотре видеозаписи',
    court2: 'Ваша честь, мы принесли научное пособие! Вот иллюстрация: женская вульва, клитор — всё обозначено. Это вполне приличный анатомический термин, употребимый в литературе.',
    btnToVideo: 'посмотреть видео с митинга →',
    court3: 'На видеозаписи отчётливо слышно: «Клитор — нежная штучка»... Суд удаляется в совещательную комнату для вынесения решения.',
    btnWaitVerdict: 'ждать решения судьи →',
    court4: 'Именем Российской Федерации... Признать виновным и назначить наказание в виде административного ареста сроком на СЕМЬ СУТОК.',
    btnShock: 'опешить от приговора (7 суток?!) ',
    court5: 'Семь суток?! Участковый сам в шоке... Ну ладно, дошутился ты, Слава. Зато будет повод официально попрокрастинировать и не делать заказы.',
    court5_desc: 'Славу пристёгивают наручниками и выводят из зала суда в машину оперативников.',
    btnToCar: 'сесть в машину оперативников →',
    judgeSpot: 'Судья пристально смотрит поверх бумаг. На секунду свет в зале мерцает красным, а над головой проступают рожки...',
    scalesSpot: 'Чаши весов правосудия слегка перекошены. Рядом стоит микрофон на гибкой стойке.',
    atlasSpot: 'Раскрытая страница с медицинской иллюстрацией. Вполне приличная научная литература.',

    // --- СЦЕНА 3: МАШИНА И ПЕТЛЯ ---
    carStart: 'Машина отъезжает от здания суда — в зеркале заднего вида оно постепенно остаётся позади.',
    carStart2: 'До отделения ехать минут пятнадцать: нужно откатать пальцы и оформить в спецприёмник.',
    btnChatOpers: 'поболтать с оперативниками',
    carChat1: 'Оперативники как-то подозрительно посмеиваются между собой и переглядываются в зеркало.',
    btnApproachStation: 'подъехать к отделению →',

    carBah1: 'Машина только подъезжает к участку — и вдруг раздаётся оглушительный БАХ!!',
    carBah2: 'В зеркале заднего вида снова здание суда! Они опять отъезжают от него! Что за морок такой?!',
    btnAskOpers: 'спросить у оперов, что происходит',
    carReveal1: 'Ну что, Слава, понял наконец? Суд-то был непростой — ты зря попёр на магические элиты России!',
    carReveal2: 'Суд был мистический, метафизический. И приговорён ты к семи суткам во временной петле!',
    btnLoopPanic: '«Что ещё за временная петля?!»',

    carStuffy1: 'И снова БАХ! Машина опять отъезжает от здания суда.',
    carStuffy2: 'Меня всего трясёт, выступил холодный пот... Дышать не могу, в машине невыносимо душно!',
    btnAskWindow: 'попросить открыть окошко',
    carWind1: 'Ну, открой тогда окошечко, раз душно тебе...',
    carWind2: 'Ветер всё сильнее бьёт в глаза! Дверь распахнулась — меня из салона выносит!!',
    carFlag: 'Ну что, Слава, как флаг развеваешься! Если отпустишься — в реальное не вернуться тебе никогда!',
    btnCrank: 'крутить ручку окна! [ жми или крути колесо ]',

    carSaved: 'Окошечко закрыто — ветер сразу прекратился! Слава запрыгнул в машину с последних сил... И вдруг БАХ! Они снова отъезжают от здания суда!',
    btnCatchBreath: 'перевести дух →',
    carVodka1: 'Что, нехорошо тебе, Славушка? Парень ты вроде хороший.',
    carVodka2: 'Давай мы, чтобы ты успокоился, водочки тебе начислим — настойной на могильных камушках! Слышишь, как в бутылке звякают?',
    btnDrink: 'опрокинуть 50 грамм (выпить)',
    btnRefuse: 'отказаться: «я завязал!»',

    carDying1: 'Махнул стопочку — и чувствую, прям холодею, ног не ощущаю... Ой, умираю, дяденьки, умираю!',
    carDying2: 'Конечно умираешь, Славушка, могильный камушек действует. Но есть заговор — скажи трижды: «Алексей Навальный заслужил свой срок!»',
    btnChant1: 'сказать заговор трижды (смерти убоялся!)',

    carWarmth: 'Тепло вернулось в тело... И тут БАХ — машина снова отъезжает от здания суда!',
    carEscape1: 'Вижу, Слава, человек ты хороший. Несправедливо тебе семь суток в петле проводить — давай помогу сбежать!',
    carEscape2: 'Опер начинает себе пальцы откусывать на руке! Все пять пооткусывал, вывернул руку из наручников и кричит водителю: «Смотри, Леонид Волков дорогу перебегает!»',
    btnJumpWindow: 'сигануть в окно, пока водитель отвлёкся →',

    car70s1: 'Слава едва не коснулся асфальта — и вдруг БАХ! Машина снова отъезжает от суда!',
    car70s2: 'Ну как тебе, Славушка, Москва 70-х нравится?',
    car70s3: 'За окном вместо современного Питера — кумачовые флаги, пионерия и портреты Леонида Брежнева!',
    btnLookRoad: 'всмотреться в дорогу впереди →',

    carAncestor1: 'УДАР!! Машина прямо на дороге сбивает человека! У Славы на глазах начинают таять, растворяться ноги!!',
    carAncestor2: 'Это мы твоего предка, Славик, сбили, так что не существуешь ты теперь. Кричи трижды заговор: «Любовь Соболь страшная!»',
    btnBrake: 'произнести заговор и спастись!',

    carEscaped: 'БАХ! Машина снова отъезжает от суда! Слава едва не стёрся из реальности... Впереди ещё больше тысячи витков.',
    btnNextLoop: 'пройти тысячу витков до финала →',
    carStoneAge: 'На тысячу первый раз машина отъезжает от здания суда — и за окном наконец-то показались знакомые улицы...',
    btnFinish: 'выйти из машины домой →'
  },

  en: {
    logo: 'In the Loop',
    newGame: 'new game',
    load: 'load',
    save: 'save',
    settings: 'settings',
    exit: 'exit',
    volume: 'Volume',
    lang: 'Language',
    fx: 'Effects',
    fxOn: 'On',
    fxOff: 'Off',
    reset: 'reset',
    toMenu: 'menu',
    toMainMenu: 'to main menu',
    slot: 'Slot ',
    empty: 'Empty',
    saveAvail: 'Save available',
    deleteBtn: 'delete',
    yes: 'yes',
    no: 'no',
    failTitle: 'SENTENCE NOT SERVED',
    retryCourt: 'return to the courthouse',
    winTitle: 'FINALE: HOMECOMING',
    winDesc: 'On the thousand and first loop, familiar streets appeared outside. The officer opened the door: "You’re a good guy, Slava. Remember this lesson, forget the word \'clitoris\', and go home."',
    winStats: 'Sentence served. Loop 1001 completed.',
    crankTitle: 'CRANK THE WINDOW! (HOLD ON!)',
    crankHint: 'Spin the wheel with mouse/touch or press [ SPACE / E ]',

    modNew: 'Start a new game? Current progress will be lost.',
    modExit: 'Close the game?',
    modMenu: 'Exit to main menu? Unsaved progress will be lost.',
    modDel: 'Delete save from Slot ',
    modOverwrite: 'Overwrite Slot ',
    modSave: 'Save game to Slot ',
    modLoad: 'Load save from Slot ',

    titles: {
      nevsky: 'Nevsky Prospekt & Arrest',
      court: 'Courtroom',
      car: 'Patrol Car (Time Loop)'
    },
    loops: {
      nevsky: 'Day: 0 / 7 — Prologue: Nevsky Prospekt',
      court: 'Day: 0 / 7 — Wednesday: Courtroom',
      car: 'Day: 1–7 — Time Loop: Patrol Car'
    },

    spNarrator: 'Story',
    spSlava: 'Slava',
    spJudge: 'Judge',
    spOper: 'Operative',
    spArch: 'Archway',
    spWin: 'Shop Windows',
    spScales: 'Scales of Justice',
    spAtlas: 'Anatomy Atlas',
    spTrans: 'Transition',

    nevskyStart: 'Arrived downtown, and the rally feels dead—no festive vibe at all. Gotta shake up reality! Walking down Nevsky past gray facades and shop windows.',
    slogans: [
      '"Irtysh is a Russian river! Jail Dava! Buzova for Parliament!"',
      '"Down with the Spanish Inquisition! I don’t know who Gleb Aladdev is!"',
      '"The clitoris is a delicate thing! Lick it, don’t bite it!"'
    ],
    archReply: 'A damp St. Petersburg courtyard with peeling plaster. No reason to run in there now.',
    winReply: '"British Bakeries" and souvenir shops. People behind the glass calmly drink coffee as if nothing is happening.',
    crowdReply: 'A crowd runs past like they’re being chased by a tractor, followed by a riot police squad. Nobody touches us—we have our own vibe.',
    btnShout: 'shout a slogan',
    btnToGostiny: 'walk to Gostiny Dvor →',

    gostinyText: 'Stopped by the crosswalk near Gostiny Dvor waiting for friends. Slava climbed onto the overpass like a podium and shouted: "The clitoris is a delicate thing! Lick it, don’t bite it!" Reporters filmed them right there.',
    btnGoHome: 'head home via Vosstaniya Square →',

    arrestStep1: 'A couple of days later, Slava steps out of his house—operatives walk up to him.',
    arrestStep2: 'Hello, Slava. A citizen filed a complaint against you. Please come with us to the police station.',
    arrestStep2_5: 'Alright.',
    arrestStep3: 'They get into the car and Slava calls his lawyer. On the way to the station, the operatives laugh and tell stories about a cat stealing sausages from a blind old lady’s fridge.',
    arrestStep4: 'They even discussed where the clitoris is located and how it’s most pleasant for a woman. They arrive at the station.',
    btnToStation: 'enter the police station →',

    stationStep1: 'At the station they hand over a report claiming Slava shouted "nasty bitch" instead of "delicate thing"! Naturally, he refused to sign and wrote that he disagreed.',
    stationStep2: 'Ladies, I’m fighting for your right to enjoy yourselves! Surely you understand that?',
    stationStep3: 'There were female officers around, very polite: "Yes, we understand, but we have to process the complaint. Since you disagree, you’ll wait for trial in a cell."',
    stationStep4: 'Handed over his shoelaces and scarf, sat in the cell reading Yevgeny Alyokhin’s book "Routine." Half an hour later his lawyer Pavel Yasman arrived, and he was released until Wednesday’s court.',
    btnToCourt: 'go to court on Wednesday →',

    courtStart: 'Arrived at 10 AM, waited five hours. Entering the courtroom, Slava looks at the judge and swears he sees little devil horns...',
    btnCont: 'continue →',
    court1: 'The court is hearing an administrative offense case. According to the report, the citizen shouted profanities on Nevsky Prospekt. What do you say in your defense?',
    btnShowAtlas: 'show anatomy textbook',
    btnWatchVideo: 'insist on watching the video',
    court2: 'Your Honor, we brought a scientific textbook! Look at the diagram: female vulva, clitoris—all labeled. It is a perfectly respectable anatomical term used in literature.',
    btnToVideo: 'watch the rally video →',
    court3: 'The video clearly records: "The clitoris is a delicate thing"... The court retires to chambers to reach a verdict.',
    btnWaitVerdict: 'await the judge’s verdict →',
    court4: 'In the name of the Russian Federation... Found guilty and sentenced to administrative detention for SEVEN DAYS.',
    btnShock: 'gasp at the verdict (7 days?!) ',
    court5: 'Seven days?! Even the local cop is shocked... Well, you joked too much, Slava. At least I get an official excuse to procrastinate.',
    court5_desc: 'Slava is handcuffed and led out of the courtroom into the operatives’ patrol car.',
    btnToCar: 'get into the patrol car →',
    judgeSpot: 'The judge stares over the papers. For a split second, the room flickers red and horns appear...',
    scalesSpot: 'The scales of justice are slightly tilted. A gooseneck microphone stands nearby.',
    atlasSpot: 'An open page with a medical diagram. Completely respectable scientific literature.',

    carStart: 'The car pulls away from the courthouse—in the rearview mirror, it slowly recedes behind them.',
    carStart2: 'It’s a 15-minute drive to the station for fingerprinting and booking.',
    btnChatOpers: 'chat with the operatives',
    carChat1: 'The operatives are chuckling suspiciously and exchanging glances in the mirror.',
    btnApproachStation: 'approach the police station →',

    carBah1: 'Just as the car pulls up to the station—a deafening BANG!!',
    carBah2: 'In the rearview mirror, the courthouse is right behind them again! They’re pulling away from it again! What kind of sorcery is this?!',
    btnAskOpers: 'ask the operatives what’s going on',
    carReveal1: 'Well, Slava, figured it out yet? That was no ordinary trial—you messed with Russia’s magical elites!',
    carReveal2: 'It was a mystical, metaphysical court. And you’re sentenced to seven days in a time loop!',
    btnLoopPanic: '"What do you mean, a time loop?!"',

    carStuffy1: 'And BANG again! The car pulls away from the courthouse once more.',
    carStuffy2: 'I’m trembling all over, cold sweat on my forehead... Can’t breathe, it’s unbearably stuffy in here!',
    btnAskWindow: 'ask to roll down the window',
    carWind1: 'Well, roll down the window then, if it’s too stuffy for you...',
    carWind2: 'The wind blasts into my eyes! The door flew open—I’m getting sucked out of the cabin!!',
    carFlag: 'Look at you, Slava, flapping like a flag! If you let go, you’ll never return to reality!',
    btnCrank: 'crank the window! [ click or spin wheel ]',

    carSaved: 'The window is rolled up—the wind stops immediately! Slava jumps back inside with his last strength... And suddenly BANG! Pulling away from the courthouse again!',
    btnCatchBreath: 'catch your breath →',
    carVodka1: 'Not feeling well, Slavushka? You seem like a decent guy.',
    carVodka2: 'Let us pour you some vodka to calm your nerves—infused with graveyard pebbles! Hear them clinking in the bottle?',
    btnDrink: 'down 50 grams (drink)',
    btnRefuse: 'refuse: "I quit drinking!"',

    carDying1: 'Gulped it down—and my body turns ice cold, can’t feel my legs... Oh, I’m dying, officers!',
    carDying2: 'Of course you are, Slavushka, graveyard pebble magic. Say three times: "Alexei Navalny deserved his sentence!"',
    btnChant1: 'chant the spell three times (terrified of death!)',

    carWarmth: 'Warmth returns to his body... Then BANG—pulling away from the courthouse again!',
    carEscape1: 'You’re a good guy, Slava. Seven days in a loop is unfair—let me help you escape!',
    carEscape2: 'The operative starts biting off his own fingers! Bit all five off, slipped out of the cuffs, and yelled to the driver: "Look, Leonid Volkov is crossing the road!"',
    btnJumpWindow: 'leap out the window while the driver is distracted →',

    car70s1: 'Slava nearly hits the asphalt—and BANG! Pulling away from the courthouse again!',
    car70s2: 'So, Slavushka, how do you like 1970s Moscow?',
    car70s3: 'Outside the window, red banners, Pioneers, and portraits of Leonid Brezhnev!',
    btnLookRoad: 'peer at the road ahead →',

    carAncestor1: 'THUD!! The car runs someone over on the road! Slava’s legs begin melting, dissolving into thin air!!',
    carAncestor2: 'We just hit your ancestor, Slavik, so you don’t exist anymore. Chant the spell: "Lyubov Sobol is ugly!" three times!',
    btnBrake: 'chant the spell and save yourself!',

    carEscaped: 'BANG! Pulling away from the courthouse again! Slava nearly got erased from reality... Over a thousand loops lie ahead.',
    btnNextLoop: 'endure a thousand loops to the finale →',
    carStoneAge: 'On the thousand and first loop, the car pulls away from the courthouse—and familiar streets finally appear outside...',
    btnFinish: 'step out of the car and go home →'
  }
};

const t = key => (I18N[state.lang] && I18N[state.lang][key]) || I18N.ru[key];

const state = {
  lang: 'ru',
  volume: 70,
  fx: true,
  scene: 'nevsky',
  fails: 0,
  saveMode: 'load',
  prevScreen: 'screen-menu'
};

const sceneCanvas = $('sceneCanvas');
const sceneCtx = sceneCanvas.getContext('2d');
const portraitCanvas = $('portraitCanvas');
const portraitCtx = portraitCanvas.getContext('2d');

const COLOR_DARK = [20, 15, 15];
const COLOR_LIGHT = [215, 222, 220];

let animFrameId = null;
let gameRunning = false;
let customSlavaPortrait = null;
let cachedCourtBackground = null;
let hornsCurrentAlpha = 0;
let currentPortraitMode = 'none';
let hearingActive = true;
let sceneStartTime = null;

let carMode = 'driving';
let courtDepartureDist = 0;
let windowOpenAmount = 0;
let roadProgress = 0;
let windIntensity = 0;
let crankAngle = 0;
let lastMouseAngle = null;
let isDraggingCrank = false;
let isDraggingVolume = false;
let drunkIntensity = 0;
let meltProgress = 0;

/**
 * Аудио-менеджер для своих файлов в папке audio/
 */
const AudioManager = {
  bgm: null,
  voice: null,
  getVolume() { return Math.max(0, Math.min(1, state.volume / 100)); },
  playSFX(file) {
    const vol = this.getVolume();
    if (!file || vol <= 0) return;
    const sfx = new Audio('audio/' + file);
    sfx.volume = vol;
    sfx.play().catch(() => {});
  },
  playVoice(file) {
    if (this.voice) { this.voice.pause(); this.voice = null; }
    const vol = this.getVolume();
    if (!file || vol <= 0) return;
    this.voice = new Audio('audio/' + file);
    this.voice.volume = vol;
    this.voice.play().catch(() => {});
  },
  playMusic(file) {
    if (this.bgm) { this.bgm.pause(); this.bgm = null; }
    if (!file) return;
    this.bgm = new Audio('audio/' + file);
    this.bgm.loop = true;
    this.bgm.volume = this.getVolume() * 0.5;
    this.bgm.play().catch(() => {});
  },
  updateVolume() {
    const vol = this.getVolume();
    if (this.bgm) this.bgm.volume = vol * 0.5;
    if (this.voice) this.voice.volume = vol;
  }
};
/**
 * Алгоритм дизеринга Аткинсона
 */
function applyAtkinsonDithering(ctx, width, height) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const gray = new Int16Array(width * height);

  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    gray[j] = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
  }

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const idx = row + x;
      const oldPixel = gray[idx];
      const newPixel = oldPixel < 128 ? 0 : 255;
      const err = (oldPixel - newPixel) >> 3;

      gray[idx] = newPixel;
      if (x + 1 < width) gray[idx + 1] += err;
      if (x + 2 < width) gray[idx + 2] += err;
      if (y + 1 < height) {
        if (x > 0) gray[idx + width - 1] += err;
        gray[idx + width] += err;
        if (x + 1 < width) gray[idx + width + 1] += err;
      }
      if (y + 2 < height) gray[idx + width * 2] += err;

      const pIdx = idx * 4;
      const color = newPixel === 0 ? COLOR_DARK : COLOR_LIGHT;
      data[pIdx] = color[0];
      data[pIdx + 1] = color[1];
      data[pIdx + 2] = color[2];
      data[pIdx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

/**
 * Эффект волнового опьянения и "таяния"
 */
function applyTripAndMeltEffect(ctx, width, height, timestamp) {
  if (drunkIntensity <= 0.01 && meltProgress <= 0.01) return;

  const src = ctx.getImageData(0, 0, width, height);
  const dst = ctx.createImageData(width, height);
  const sData = src.data;
  const dData = dst.data;

  for (let y = 0; y < height; y++) {
    const waveOffset = Math.round(
      Math.sin(y * 0.09 + timestamp * 0.005) * (drunkIntensity * 5.5)
    );

    for (let x = 0; x < width; x++) {
      const colWave = Math.sin(x * 0.14) * 0.5 + 0.5;
      const meltDrop = Math.floor(meltProgress * (25 + colWave * 65));

      const sx = (x + waveOffset + width) % width;
      const sy = Math.max(0, y - meltDrop);

      const sIdx = (sy * width + sx) * 4;
      const dIdx = (y * width + x) * 4;

      dData[dIdx] = sData[sIdx];
      dData[dIdx + 1] = sData[sIdx + 1];
      dData[dIdx + 2] = sData[sIdx + 2];
      dData[dIdx + 3] = 255;
    }
  }

  ctx.putImageData(dst, 0, 0);
}

/**
 * Портреты (кэшируются один раз)
 */
let cachedSlavaPortrait = null;
let cachedOperPortrait = null;

function buildSlavaPortrait() {
  const ctx = portraitCtx;
  const w = 80, h = 80;

  ctx.fillStyle = '#0c0c0c';
  ctx.fillRect(0, 0, w, h);

  for (let y = 2; y < h; y += 8) {
    for (let x = 2; x < w; x += 8) {
      const foamGrad = ctx.createLinearGradient(x, y, x + 7, y + 7);
      foamGrad.addColorStop(0, '#3a3a3a');
      foamGrad.addColorStop(0.5, '#1c1c1c');
      foamGrad.addColorStop(1, '#080808');
      ctx.fillStyle = foamGrad;
      ctx.fillRect(x, y, 7, 7);
    }
  }

  const bgVig = ctx.createRadialGradient(40, 38, 18, 40, 40, 48);
  bgVig.addColorStop(0, 'rgba(0,0,0,0.15)');
  bgVig.addColorStop(1, 'rgba(0,0,0,0.88)');
  ctx.fillStyle = bgVig;
  ctx.fillRect(0, 0, w, h);

  const jacketGrad = ctx.createLinearGradient(0, 50, 0, 80);
  jacketGrad.addColorStop(0, '#585858');
  jacketGrad.addColorStop(1, '#262626');
  ctx.fillStyle = jacketGrad;
  ctx.beginPath();
  ctx.moveTo(4, 80);
  ctx.quadraticCurveTo(8, 54, 26, 52);
  ctx.lineTo(54, 52);
  ctx.quadraticCurveTo(72, 54, 76, 80);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0d0d0d';
  ctx.beginPath();
  ctx.moveTo(27, 52);
  ctx.lineTo(53, 52);
  ctx.lineTo(50, 80);
  ctx.lineTo(30, 80);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#383838';
  ctx.beginPath();
  ctx.moveTo(26, 52);
  ctx.lineTo(32, 68);
  ctx.lineTo(25, 74);
  ctx.lineTo(22, 58);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(54, 52);
  ctx.lineTo(48, 68);
  ctx.lineTo(55, 74);
  ctx.lineTo(58, 58);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 1;
  ctx.strokeRect(36, 65, 8, 9);
  ctx.beginPath();
  ctx.moveTo(38, 68);
  ctx.lineTo(39, 68);
  ctx.moveTo(41, 68);
  ctx.lineTo(42, 68);
  ctx.moveTo(38, 71);
  ctx.lineTo(42, 71);
  ctx.stroke();

  ctx.fillStyle = '#8c8c8c';
  ctx.fillRect(33, 45, 14, 10);
  ctx.fillStyle = '#111111';
  ctx.fillRect(32, 51, 16, 2);

  const faceGrad = ctx.createRadialGradient(41, 33, 4, 40, 35, 21);
  faceGrad.addColorStop(0, '#f2f2f2');
  faceGrad.addColorStop(0.65, '#b0b0b0');
  faceGrad.addColorStop(0.92, '#4a4a4a');
  faceGrad.addColorStop(1, '#141414');
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.moveTo(26, 24);
  ctx.lineTo(54, 24);
  ctx.lineTo(52, 39);
  ctx.quadraticCurveTo(40, 50, 28, 39);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#686868';
  ctx.fillRect(30, 33, 6, 2);
  ctx.fillRect(44, 33, 6, 2);

  ctx.fillStyle = '#161616';
  ctx.fillRect(29, 28, 8, 1.5);
  ctx.fillRect(43, 28, 8, 1.5);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(31, 30.5, 5, 2);
  ctx.fillRect(44, 30.5, 5, 2);
  ctx.fillStyle = '#090909';
  ctx.fillRect(33, 30.5, 2.5, 2);
  ctx.fillRect(46, 30.5, 2.5, 2);

  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(39.5, 30, 2, 7);
  ctx.fillStyle = '#444444';
  ctx.fillRect(38, 37.5, 4, 1.5);

  ctx.fillStyle = '#555555';
  ctx.fillRect(36, 41.5, 8, 2);
  ctx.fillStyle = '#181818';
  ctx.fillRect(36, 42.3, 8, 0.8);

  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.moveTo(25, 22);
  ctx.quadraticCurveTo(40, 19, 55, 22);
  ctx.lineTo(54, 26);
  ctx.quadraticCurveTo(40, 23, 26, 26);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#e0e0e0';
  ctx.fillRect(34, 22.5, 3, 2);
  ctx.fillRect(41, 22, 2, 1.5);

  const hairGrad = ctx.createLinearGradient(24, 10, 56, 35);
  hairGrad.addColorStop(0, '#363636');
  hairGrad.addColorStop(0.5, '#161616');
  hairGrad.addColorStop(1, '#080808');
  ctx.fillStyle = hairGrad;

  ctx.beginPath();
  ctx.moveTo(24, 34);
  ctx.quadraticCurveTo(22, 12, 40, 11);
  ctx.quadraticCurveTo(58, 12, 56, 34);
  ctx.lineTo(53, 24);
  ctx.quadraticCurveTo(40, 18, 27, 24);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(31, 16);
  ctx.quadraticCurveTo(26, 26, 27, 39);
  ctx.lineTo(31, 36);
  ctx.quadraticCurveTo(32, 27, 36, 19);
  ctx.closePath();
  ctx.fill();

  applyAtkinsonDithering(ctx, w, h);
  ctx.strokeStyle = '#d7dedc';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

  cachedSlavaPortrait = ctx.getImageData(0, 0, w, h);
}

function buildOperPortrait() {
  const ctx = portraitCtx;
  const w = 80, h = 80;

  ctx.fillStyle = '#080808';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(4, 66);
  ctx.quadraticCurveTo(14, 54, 21, 50);
  ctx.quadraticCurveTo(21, 10, 41, 10);
  ctx.quadraticCurveTo(58, 10, 60, 48);
  ctx.quadraticCurveTo(68, 54, 76, 66);
  ctx.lineTo(76, 80);
  ctx.lineTo(4, 80);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#080808';
  ctx.beginPath();
  ctx.moveTo(8, 80);
  ctx.quadraticCurveTo(16, 58, 26, 53);
  ctx.quadraticCurveTo(27, 16, 43, 15);
  ctx.quadraticCurveTo(56, 15, 58, 51);
  ctx.quadraticCurveTo(66, 57, 73, 80);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, 56);
  ctx.lineTo(24, 62);
  ctx.moveTo(10, 61);
  ctx.lineTo(21, 67);
  ctx.stroke();

  const fingers = [
    { x: 46, y: 52, w: 4, h: 15, angle: -0.22 },
    { x: 52, y: 47, w: 4, h: 18, angle: -0.06 },
    { x: 58, y: 49, w: 4, h: 17, angle: 0.12 },
    { x: 64, y: 54, w: 4, h: 14, angle: 0.35 }
  ];

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(56, 68, 11, 9, -0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#080808';
  ctx.beginPath();
  ctx.ellipse(56, 69, 8.5, 6.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  fingers.forEach(f => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-f.w / 2 - 1, -1, f.w + 2, f.h + 2, 2);
    ctx.fill();

    ctx.fillStyle = '#080808';
    ctx.beginPath();
    ctx.roundRect(-f.w / 2 + 0.5, 1, f.w - 1, f.h - 1, 1);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-f.w / 2, Math.floor(f.h * 0.45), f.w, 1);
    ctx.restore();
  });

  applyAtkinsonDithering(ctx, w, h);
  cachedOperPortrait = ctx.getImageData(0, 0, w, h);
}

function drawJudgePortrait(timestamp = 0) {
  const ctx = portraitCtx;
  const w = 80, h = 80;
  ctx.fillStyle = '#140f0f';
  ctx.fillRect(0, 0, w, h);

  const faceGrad = ctx.createRadialGradient(40, 42, 6, 40, 44, 32);
  faceGrad.addColorStop(0, '#fff');
  faceGrad.addColorStop(0.55, '#888');
  faceGrad.addColorStop(1, '#111');
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.ellipse(40, 45, 22, 27, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.ellipse(29, 36, 7, 5, -0.1, 0, Math.PI * 2);
  ctx.ellipse(51, 36, 7, 5, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(36, 46, 3, 3);
  ctx.fillRect(41, 46, 3, 3);
  ctx.beginPath();
  ctx.ellipse(40, 56, 13, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  applyAtkinsonDithering(ctx, w, h);

  if (hornsCurrentAlpha > 0.01) {
    const flicker = 0.65 + 0.35 * Math.sin(timestamp * 0.018);
    const alpha = Math.min(1, hornsCurrentAlpha * flicker);
    ctx.fillStyle = `rgba(235,30,30,${alpha})`;
    ctx.beginPath();
    ctx.moveTo(22, 22);
    ctx.quadraticCurveTo(10, 12, 18, 3);
    ctx.quadraticCurveTo(18, 12, 27, 19);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(58, 22);
    ctx.quadraticCurveTo(70, 12, 62, 3);
    ctx.quadraticCurveTo(62, 12, 53, 19);
    ctx.fill();
    ctx.fillStyle = `rgba(255,50,50,${alpha})`;
    ctx.fillRect(28, 35, 3, 3);
    ctx.fillRect(50, 35, 3, 3);
  }
}

function renderPhotoPortrait(dataUrl, crop = { x: 0.25, y: 0.06, size: 0.45 }, contrast = 1.55) {
  const img = new Image();
  img.onload = () => {
    const w = portraitCanvas.width;
    const h = portraitCanvas.height;
    portraitCtx.fillStyle = '#140f0f';
    portraitCtx.fillRect(0, 0, w, h);

    const minSide = Math.min(img.width, img.height);
    const sx = img.width * crop.x;
    const sy = img.height * crop.y;
    const sSize = minSide * crop.size;

    portraitCtx.filter = `grayscale(100%) contrast(${contrast * 100}%) brightness(92%)`;
    portraitCtx.drawImage(img, sx, sy, sSize, sSize, 0, 0, w, h);
    portraitCtx.filter = 'none';

    const radGrad = portraitCtx.createRadialGradient(w / 2, h * 0.45, w * 0.25, w / 2, h / 2, w * 0.55);
    radGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    radGrad.addColorStop(1, 'rgba(0, 0, 0, 0.94)');
    portraitCtx.fillStyle = radGrad;
    portraitCtx.fillRect(0, 0, w, h);

    applyAtkinsonDithering(portraitCtx, w, h);
    customSlavaPortrait = portraitCtx.getImageData(0, 0, w, h);
  };
  img.src = dataUrl;
}

// --- 1. НЕВСКИЙ ПРОСПЕКТ ---
function drawNevskyBase(ctx, w, h) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 45);
  skyGrad.addColorStop(0, '#444');
  skyGrad.addColorStop(1, '#bbb');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, 45);

  const mainBuildingEnd = Math.floor(w * 0.82);
  ctx.fillStyle = '#b8b8b8';
  ctx.fillRect(0, 18, mainBuildingEnd, 130);

  ctx.fillStyle = '#858585';
  ctx.fillRect(mainBuildingEnd, 24, w - mainBuildingEnd, 124);

  ctx.fillStyle = '#2a2a2a';
  ctx.fillRect(0, 16, mainBuildingEnd, 3);
  ctx.fillRect(mainBuildingEnd, 22, w - mainBuildingEnd, 3);
  ctx.fillRect(0, 54, mainBuildingEnd, 2);
  ctx.fillRect(0, 88, mainBuildingEnd, 3);

  for (let row = 0; row < 2; row++) {
    const y = 24 + row * 33;
    for (let x = 10; x < mainBuildingEnd - 18; x += 22) {
      ctx.fillStyle = '#e0e0e0';
      ctx.fillRect(x - 1, y - 1, 13, 22);
      ctx.fillStyle = '#151515';
      ctx.fillRect(x + 1, y + 1, 9, 18);
      ctx.fillStyle = '#888';
      ctx.fillRect(x + 5, y + 1, 1, 18);
      ctx.fillRect(x + 1, y + 7, 9, 1);
    }
  }

  for (let row = 0; row < 2; row++) {
    const y = 30 + row * 32;
    for (let x = mainBuildingEnd + 8; x < w - 12; x += 20) {
      ctx.fillStyle = '#ccc';
      ctx.fillRect(x, y, 10, 19);
      ctx.fillStyle = '#1c1c1c';
      ctx.fillRect(x + 1, y + 1, 8, 17);
    }
  }

  ctx.fillStyle = '#141414';
  ctx.fillRect(30, 44, 28, 8);
  ctx.fillRect(34, 52, 20, 3);

  ctx.fillStyle = '#0e0e0e';
  ctx.beginPath();
  ctx.arc(28, 114, 15, Math.PI, 0);
  ctx.lineTo(43, 148);
  ctx.lineTo(13, 148);
  ctx.fill();

  for (let x = 58; x < mainBuildingEnd - 22; x += 25) {
    ctx.fillStyle = '#dcdcdc';
    ctx.beginPath();
    ctx.arc(x + 9, 108, 11, Math.PI, 0);
    ctx.lineTo(x + 20, 144);
    ctx.lineTo(x - 2, 144);
    ctx.fill();

    ctx.fillStyle = '#161616';
    ctx.beginPath();
    ctx.arc(x + 9, 108, 8, Math.PI, 0);
    ctx.lineTo(x + 17, 142);
    ctx.lineTo(x + 1, 142);
    ctx.fill();
  }

  for (let x = mainBuildingEnd + 8; x < w - 16; x += 22) {
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(x, 104, 14, 38);
  }

  const roadGrad = ctx.createLinearGradient(0, 148, 0, h);
  roadGrad.addColorStop(0, '#6a6a6a');
  roadGrad.addColorStop(1, '#a8a8a8');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, 148, w, h - 148);

  const poleX = Math.floor(w * 0.62);
  ctx.fillStyle = '#0e0e0e';
  ctx.fillRect(poleX, 0, 4, 162);
  ctx.fillRect(poleX - 3, 132, 10, 30);
  ctx.fillRect(poleX - 5, 156, 14, 8);

  ctx.fillStyle = '#0e0e0e';
  for (let x = 8; x < w; x += 30) {
    ctx.fillRect(x, 153, 3, 13);
    ctx.beginPath();
    ctx.moveTo(x + 2, 156);
    ctx.quadraticCurveTo(x + 16, 162, x + 30, 156);
    ctx.strokeStyle = '#0e0e0e';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  const peoplePositions = [0.18, 0.24, 0.45, 0.72, 0.88];
  peoplePositions.forEach((pos, i) => {
    const px = Math.floor(w * pos);
    const py = 132 + (i % 3);
    ctx.fillStyle = i % 2 === 0 ? '#141414' : '#262626';
    ctx.fillRect(px, py, 4, 4);
    ctx.fillRect(px - 1, py + 5, 6, 9);
    ctx.fillRect(px - 1, py + 14, 2, 6);
    ctx.fillRect(px + 3, py + 14, 2, 6);
  });

  applyAtkinsonDithering(ctx, w, h);
}

// --- 2. ЗАЛ СУДЕБНЫХ ЗАСЕДАНИЙ ---
function drawCourtWindow(ctx, x, y, w, h) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.35);
  ctx.lineTo(x + w, y + h * 0.35);
  ctx.stroke();
}

function drawJudgeChair(ctx, x, y, w, h) {
  ctx.fillStyle = '#181818';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#777';
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = '#222';
  ctx.fillRect(x + Math.floor(w / 2) - 2, y - 2, 4, 2);
}

function drawBanner(ctx, x, y) {
  ctx.fillStyle = '#262626';
  ctx.fillRect(x, y, 26, 46);
  ctx.beginPath();
  ctx.moveTo(x, y + 46);
  ctx.lineTo(x + 13, y + 54);
  ctx.lineTo(x + 26, y + 46);
  ctx.fill();
  ctx.fillStyle = '#efefef';
  ctx.beginPath();
  ctx.arc(x + 13, y + 22, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.moveTo(x + 13, y + 18);
  ctx.lineTo(x + 17, y + 25);
  ctx.lineTo(x + 9, y + 25);
  ctx.fill();
}

function drawDeskRow(ctx, x1, x2, isLeft) {
  const width = Math.abs(x2 - x1);
  const startX = Math.min(x1, x2);
  for (let row = 0; row < 3; row++) {
    const y = 114 + row * 24;
    const shift = isLeft ? -row * 8 : row * 8;
    ctx.fillStyle = '#4a4a4a';
    ctx.fillRect(startX + shift, y, width, 26);
    ctx.fillStyle = '#dcdcdc';
    ctx.fillRect(startX + shift, y, width, 4);
    ctx.strokeStyle = '#181818';
    ctx.strokeRect(startX + shift, y, width, 26);
  }
}

function buildCourtBackground(ctx, w, h) {
  const cx = Math.floor(w / 2);
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 110);
  wallGrad.addColorStop(0, '#c4c4c4');
  wallGrad.addColorStop(1, '#ececec');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, 115);

  drawCourtWindow(ctx, 22, 8, 34, 58);
  drawCourtWindow(ctx, w - 56, 8, 34, 58);

  ctx.strokeStyle = '#7a7a7a';
  ctx.lineWidth = 1;
  ctx.strokeRect(cx - 115, 6, 230, 68);
  ctx.strokeStyle = '#999';
  ctx.strokeRect(cx - 111, 10, 222, 60);
  ctx.fillStyle = '#666';
  ctx.fillRect(0, 2, w, 2);

  drawBanner(ctx, cx - 95, 12);
  drawBanner(ctx, cx + 69, 12);
  drawJudgeChair(ctx, cx - 58, 36, 26, 32);
  drawJudgeChair(ctx, cx + 32, 36, 26, 32);
  drawJudgeChair(ctx, cx - 18, 26, 36, 42);

  ctx.fillStyle = '#0e0e0e';
  ctx.beginPath();
  ctx.moveTo(cx - 17, 75);
  ctx.lineTo(cx - 13, 55);
  ctx.lineTo(cx + 13, 55);
  ctx.lineTo(cx + 17, 75);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(cx - 3, 55);
  ctx.lineTo(cx + 3, 55);
  ctx.lineTo(cx + 2, 65);
  ctx.lineTo(cx, 63);
  ctx.lineTo(cx - 2, 65);
  ctx.fill();

  ctx.fillStyle = '#e5e5e5';
  ctx.beginPath();
  ctx.ellipse(cx, 45, 6.5, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#666';
  ctx.fillRect(cx - 7, 39, 2, 7);
  ctx.fillRect(cx + 5, 39, 2, 7);
  ctx.fillStyle = '#111';
  ctx.fillRect(cx - 4, 43, 3, 2.5);
  ctx.fillRect(cx + 1, 43, 3, 2.5);
  ctx.fillRect(cx - 1, 47, 2, 1.5);
  ctx.fillRect(cx - 3, 50, 6, 1.2);

  ctx.fillStyle = '#8e8e8e';
  ctx.fillRect(0, 74, w, 36);
  ctx.fillStyle = '#222';
  ctx.fillRect(0, 73, w, 2);
  ctx.fillStyle = '#6e6e6e';
  ctx.fillRect(cx - 36, 75, 72, 34);
  ctx.strokeStyle = '#1c1c1c';
  ctx.strokeRect(cx - 33, 78, 66, 28);
  ctx.strokeStyle = '#dcdcdc';
  ctx.strokeRect(cx - 29, 82, 58, 20);

  ctx.fillStyle = '#111';
  ctx.fillRect(cx - 1, 86, 2, 18);
  ctx.fillRect(cx - 5, 103, 10, 2);
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 14, 90);
  ctx.lineTo(cx + 14, 87);
  ctx.stroke();
  ctx.fillRect(cx - 16, 95, 5, 1.5);
  ctx.fillRect(cx + 11, 92, 5, 1.5);

  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx - 24, 106);
  ctx.quadraticCurveTo(cx - 18, 99, cx - 10, 98);
  ctx.stroke();
  ctx.fillStyle = '#111';
  ctx.fillRect(cx - 11, 97, 4, 2.5);

  ctx.fillStyle = '#a6a6a6';
  ctx.fillRect(0, 106, w, 46);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 105, w, 2);
  for (let x = 2; x < w; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? '#ccc' : '#666';
    ctx.fillRect(x, 108, 2, 42);
  }

  const floorGrad = ctx.createLinearGradient(0, 150, 0, h);
  floorGrad.addColorStop(0, '#bdbdbd');
  floorGrad.addColorStop(1, '#f4f4f4');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 150, w, h - 150);

  ctx.strokeStyle = '#666';
  ctx.lineWidth = 1;
  for (let y = 158; y < h; y += 12) {
    ctx.beginPath();
    ctx.moveTo(cx - 85, y);
    ctx.lineTo(cx + 85, y);
    ctx.stroke();
  }
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 18, 150);
    ctx.lineTo(cx + i * 28, h);
    ctx.stroke();
  }

  drawDeskRow(ctx, 10, cx - 65, true);
  drawDeskRow(ctx, cx + 65, w - 10, false);

  applyAtkinsonDithering(ctx, w, h);
  cachedCourtBackground = ctx.getImageData(0, 0, w, h);
}

// --- 3. ПАТРУЛЬНАЯ МАШИНА ---
function drawCourthouseExterior(ctx, x, baseY, scale) {
  const bw = Math.floor(86 * scale);
  const bh = Math.floor(38 * scale);
  const topY = baseY - bh;

  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(x, topY, bw, bh);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, topY, bw, bh);

  ctx.fillStyle = '#b0b0b0';
  ctx.beginPath();
  ctx.moveTo(x - 3 * scale, topY);
  ctx.lineTo(x + bw / 2, topY - 12 * scale);
  ctx.lineTo(x + bw + 3 * scale, topY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  for (let c = 1; c <= 5; c++) {
    const cx = x + (bw / 6) * c - 1.5 * scale;
    ctx.fillRect(cx, topY + 2 * scale, 3 * scale, bh - 4 * scale);
  }
}

function drawPylon(ctx, x, baseY, height) {
  const topY = baseY - height;
  const halfBase = height * 0.14;
  const halfTop = height * 0.04;

  ctx.strokeStyle = '#181818';
  ctx.lineWidth = Math.max(1, height * 0.018);

  ctx.beginPath();
  ctx.moveTo(x - halfBase, baseY);
  ctx.lineTo(x - halfTop, topY + height * 0.12);
  ctx.lineTo(x, topY);
  ctx.lineTo(x + halfTop, topY + height * 0.12);
  ctx.lineTo(x + halfBase, baseY);
  ctx.stroke();

  ctx.lineWidth = 1;
  const levels = 4;
  for (let i = 1; i <= levels; i++) {
    const t1 = (i - 1) / levels;
    const t2 = i / levels;
    const y1 = baseY - t1 * (height * 0.85);
    const y2 = baseY - t2 * (height * 0.85);
    const w1 = halfBase * (1 - t1) + halfTop * t1;
    const w2 = halfBase * (1 - t2) + halfTop * t2;

    ctx.beginPath();
    ctx.moveTo(x - w1, y1);
    ctx.lineTo(x + w2, y2);
    ctx.moveTo(x + w1, y1);
    ctx.lineTo(x - w2, y2);
    ctx.moveTo(x - w2, y2);
    ctx.lineTo(x + w2, y2);
    ctx.stroke();
  }

  const arm1Y = topY + height * 0.16;
  const arm2Y = topY + height * 0.32;
  ctx.beginPath();
  ctx.moveTo(x - height * 0.18, arm1Y);
  ctx.lineTo(x + height * 0.18, arm1Y);
  ctx.moveTo(x - height * 0.22, arm2Y);
  ctx.lineTo(x + height * 0.22, arm2Y);
  ctx.stroke();
}

function drawSovietBuilding70s(ctx, x, baseY, scale) {
  const bw = Math.floor(46 * scale);
  const bh = Math.floor(54 * scale);
  const topY = baseY - bh;

  ctx.fillStyle = '#c4c4c4';
  ctx.fillRect(x, topY, bw, bh);
  ctx.strokeStyle = '#181818';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, topY, bw, bh);

  for (let wy = topY + 6 * scale; wy < baseY - 12 * scale; wy += 12 * scale) {
    for (let wx = x + 4 * scale; wx < x + bw - 6 * scale; wx += 10 * scale) {
      ctx.fillStyle = '#1c1c1c';
      ctx.fillRect(wx, wy, 5 * scale, 7 * scale);
    }
  }

  ctx.fillStyle = '#141414';
  ctx.fillRect(x + 3 * scale, topY + 12 * scale, 5 * scale, 18 * scale);
  ctx.fillRect(x + bw - 8 * scale, topY + 12 * scale, 5 * scale, 18 * scale);

  const px = x + Math.floor(bw * 0.28);
  const py = topY + Math.floor(bh * 0.24);
  const pw = Math.floor(bw * 0.44);
  const ph = Math.floor(bh * 0.46);

  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(px, py, pw, ph);
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(px, py, pw, ph);

  const headCx = px + pw / 2;
  const headCy = py + ph * 0.45;
  ctx.fillStyle = '#888888';
  ctx.beginPath();
  ctx.ellipse(headCx, headCy, pw * 0.28, ph * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(headCx - pw * 0.28, headCy - ph * 0.32, pw * 0.56, ph * 0.14);
  ctx.fillStyle = '#080808';
  ctx.fillRect(headCx - pw * 0.22, headCy - ph * 0.06, pw * 0.44, Math.max(1.5, ph * 0.08));
}

function drawCarPOVScene(ctx, w, h, timestamp) {
  const is70s = (carMode === 'ussr70s' || carMode === 'ancestor');
  const suspensionY = Math.sin(timestamp * 0.008) * 1.1;
  const shakeX = windIntensity > 0.1 ? (Math.random() - 0.5) * windIntensity * 4.5 : 0;
  const shakeY = suspensionY + (windIntensity > 0.1 ? (Math.random() - 0.5) * windIntensity * 3.5 : 0);

  ctx.save();
  ctx.translate(shakeX, shakeY);

  const horizonY = Math.floor(h * 0.56);
  const vanishX = Math.floor(w * 0.34);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, is70s ? '#7a7a7a' : '#5a5a5a');
  skyGrad.addColorStop(0.55, '#a8a8a8');
  skyGrad.addColorStop(1, '#e2e2e2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, horizonY);

  if (is70s) {
    ctx.fillStyle = '#181818';
    ctx.fillRect(vanishX - 45, horizonY - 34, 110, 11);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8px sans-serif';
    ctx.fillText('СЛАВА КПСС • 1974', vanishX - 38, horizonY - 26);

    const bCycle = 3;
    for (let i = 0; i < bCycle; i++) {
      const z = ((roadProgress * 0.003 + i / bCycle) % 1);
      const scale = 0.25 + Math.pow(z, 1.6) * 1.4;
      const bx = vanishX + 26 + (w * 0.45) * Math.pow(z, 1.6);
      const by = horizonY + 6 * Math.pow(z, 1.6);
      drawSovietBuilding70s(ctx, bx, by, scale);
    }
  } else {
    ctx.fillStyle = '#262626';
    for (let x = 0; x < w; x += 8) {
      const treeH = 5 + ((x * 13) % 14);
      ctx.beginPath();
      ctx.arc(x, horizonY - 2, treeH * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillRect(0, horizonY - 4, w, 5);

    const pylonCycle = 3;
    for (let i = 0; i < pylonCycle; i++) {
      const z = ((roadProgress * 0.0032 + i / pylonCycle) % 1);
      const pScale = Math.pow(z, 1.8);
      const px = vanishX + (w * 0.52) * pScale + 18;
      const py = horizonY + 8 * pScale;
      const pHeight = 14 + 62 * pScale;

      drawPylon(ctx, px, py, pHeight);

      ctx.strokeStyle = 'rgba(25, 25, 25, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(vanishX + 12, horizonY - 8);
      ctx.quadraticCurveTo((vanishX + px) / 2, (horizonY + py - pHeight * 0.7) / 2 + 4, px - pHeight * 0.18, py - pHeight * 0.84);
      ctx.moveTo(vanishX + 16, horizonY - 6);
      ctx.quadraticCurveTo((vanishX + px) / 2, (horizonY + py - pHeight * 0.55) / 2 + 5, px + pHeight * 0.22, py - pHeight * 0.68);
      ctx.stroke();
    }
  }

  const roadGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  roadGrad.addColorStop(0, '#787878');
  roadGrad.addColorStop(1, '#3e3e3e');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  ctx.fillStyle = '#525252';
  ctx.beginPath();
  ctx.moveTo(vanishX - 10, horizonY);
  ctx.lineTo(vanishX + 25, horizonY);
  ctx.lineTo(w * 1.15, h * 0.82);
  ctx.lineTo(-w * 0.1, h * 0.82);
  ctx.fill();

  ctx.strokeStyle = '#efefef';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(vanishX + 22, horizonY);
  ctx.lineTo(w * 0.96, h * 0.78);
  ctx.stroke();

  const dashCount = 7;
  for (let i = 0; i < dashCount; i++) {
    const t1 = ((roadProgress * 0.011 + i / dashCount) % 1);
    const t2 = Math.min(1, t1 + 0.07);
    const p1 = Math.pow(t1, 1.7);
    const p2 = Math.pow(t2, 1.7);

    const x1 = vanishX + (w * 0.38 - vanishX) * p1;
    const y1 = horizonY + (h * 0.78 - horizonY) * p1;
    const x2 = vanishX + (w * 0.38 - vanishX) * p2;
    const y2 = horizonY + (h * 0.78 - horizonY) * p2;

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1 + p1 * 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  if (carMode === 'ancestor') {
    const ax = Math.floor(w * 0.44);
    const ay = Math.floor(h * 0.68);
    ctx.fillStyle = '#111111';
    ctx.fillRect(ax - 7, ay - 22, 14, 22);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ax, ay - 28, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222222';
    ctx.fillRect(ax - 6, ay - 35, 12, 4);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ax - 7, ay - 18);
    ctx.lineTo(ax - 15, ay - 28);
    ctx.moveTo(ax + 7, ay - 18);
    ctx.lineTo(ax + 15, ay - 28);
    ctx.stroke();
  }

  ctx.fillStyle = '#dcdcdc';
  ctx.beginPath();
  ctx.moveTo(w * 0.35, h * 0.76);
  ctx.lineTo(w * 0.92, h * 0.78);
  ctx.lineTo(w * 0.95, h * 0.85);
  ctx.lineTo(w * 0.32, h * 0.85);
  ctx.fill();

  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.56, h * 0.78);
  ctx.lineTo(w * 0.72, h * 0.73);
  ctx.moveTo(w * 0.78, h * 0.79);
  ctx.lineTo(w * 0.91, h * 0.75);
  ctx.stroke();

  // Левое боковое окно: здание суда проплывает мимо на игрока и скрывается за дверью
  const sideWinRight = Math.floor(w * 0.16);
  if (!is70s && courtDepartureDist < 1) {
    courtDepartureDist = Math.min(1, courtDepartureDist + 0.0045);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, Math.floor(h * 0.28), sideWinRight, Math.floor(h * 0.50));
    ctx.clip();

    const cScale = 0.75 + courtDepartureDist * 0.85;
    const cx = Math.floor(w * 0.03 - courtDepartureDist * (w * 0.26));
    const cy = Math.floor(horizonY + 8 + courtDepartureDist * 14);
    drawCourthouseExterior(ctx, cx, cy, cScale);

    ctx.restore();
  }

  // Стекло левого окна
  const sideWinTop = Math.floor(h * 0.38);
  const sideWinBottom = Math.floor(h * 0.76);
  const glassTop = sideWinTop + Math.floor((sideWinBottom - sideWinTop) * windowOpenAmount);
  if (glassTop < sideWinBottom) {
    ctx.fillStyle = 'rgba(220, 230, 230, 0.22)';
    ctx.fillRect(0, glassTop, sideWinRight, sideWinBottom - glassTop);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, glassTop, sideWinRight, 1.5);
  }

  // Крыша и левая стойка кузова (здание суда скрывается за ними)
  ctx.fillStyle = '#0c0c0c';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h * 0.13);
  ctx.lineTo(w * 0.16, h * 0.34);
  ctx.lineTo(0, h * 0.38);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(w * 0.14, h * 0.33);
  ctx.lineTo(w * 0.18, h * 0.33);
  ctx.lineTo(w * 0.11, h * 0.76);
  ctx.lineTo(w * 0.06, h * 0.76);
  ctx.closePath();
  ctx.fill();

  ctx.fillRect(Math.floor(w * 0.055), Math.floor(h * 0.36), 3, Math.floor(h * 0.4));

  // Нижняя часть двери и торпеда
  ctx.beginPath();
  ctx.moveTo(0, h * 0.73);
  ctx.lineTo(w * 0.38, h * 0.72);
  ctx.lineTo(w * 0.85, h * 0.81);
  ctx.lineTo(w, h * 0.83);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  const wheelX = Math.floor(w * 0.25);
  const wheelY = Math.floor(h * 0.76);
  ctx.strokeStyle = '#181818';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, 22, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  ctx.fillStyle = '#9e9e9e';
  ctx.beginPath();
  ctx.ellipse(wheelX - 6, wheelY - 19, 7, 5, -0.2, 0, Math.PI * 2);
  ctx.fill();

  if (carMode === 'vodkaOffer') {
    const bx = Math.floor(w * 0.48);
    const by = Math.floor(h * 0.62);

    ctx.fillStyle = '#e5e5e5';
    ctx.fillRect(bx - 8, by, 16, 26);
    ctx.fillRect(bx - 3, by - 10, 6, 10);
    ctx.fillStyle = '#111111';
    ctx.fillRect(bx - 3, by - 12, 6, 3);

    ctx.fillStyle = '#222222';
    ctx.fillRect(bx - 6, by + 5, 12, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx - 1, by + 7, 2, 6);
    ctx.fillRect(bx - 3, by + 9, 6, 2);

    const rattle = Math.sin(timestamp * 0.04) * 1.2;
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(bx - 4 + rattle, by + 23, 2, 0, Math.PI * 2);
    ctx.arc(bx + rattle, by + 24, 2.2, 0, Math.PI * 2);
    ctx.arc(bx + 4 - rattle, by + 23, 1.8, 0, Math.PI * 2);
    ctx.fill();

    const gx = bx + 20;
    const gy = by + 11;
    ctx.fillStyle = '#dcdcdc';
    ctx.beginPath();
    ctx.moveTo(gx - 5, gy);
    ctx.lineTo(gx + 5, gy);
    ctx.lineTo(gx + 4, gy + 15);
    ctx.lineTo(gx - 4, gy + 15);
    ctx.fill();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Зеркало заднего вида
  const mirX = Math.floor(w * 0.51);
  const mirY = Math.floor(h * 0.38);

  ctx.fillStyle = '#0c0c0c';
  ctx.beginPath();
  ctx.moveTo(mirX - 3, h * 0.23);
  ctx.lineTo(mirX + 4, h * 0.23);
  ctx.lineTo(mirX + 2, mirY - 8);
  ctx.lineTo(mirX - 2, mirY - 8);
  ctx.fill();

  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.roundRect(mirX - 22, mirY - 10, 44, 20, 5);
  ctx.fill();
  ctx.strokeStyle = '#444444';
  ctx.lineWidth = 1;
  ctx.stroke();

  const sway = Math.sin(timestamp * 0.005) * (2 + windIntensity * 8 + drunkIntensity * 6);
  const charmX = mirX + 8 + sway;
  const charmY = mirY + 24;

  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(mirX + 6, mirY + 8);
  ctx.lineTo(charmX, charmY);
  ctx.stroke();

  ctx.fillStyle = '#141414';
  ctx.fillRect(charmX - 3, charmY, 6, 4);
  ctx.fillStyle = '#e5e5e5';
  ctx.fillRect(charmX - 3, charmY + 4, 6, 6);
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(charmX - 3, charmY, 6, 10);

  if (windIntensity > 0.05) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    const linesCount = Math.floor(windIntensity * 20);
    for (let i = 0; i < linesCount; i++) {
      const wy = h * 0.35 + ((i * 15 + Math.floor(timestamp * 0.1)) % (h * 0.42));
      const wx = ((timestamp * (0.45 + windIntensity * 0.7) + i * 61) % (w + 60)) - 30;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 24, wy + Math.sin(timestamp * 0.02 + i) * 7, wx + 52, wy + 10);
      ctx.stroke();
    }
  }

  ctx.restore();
}


function drawFlagOutsideScene(ctx, w, h, timestamp) {
  const shakeX = (Math.random() - 0.5) * 3.5;
  const shakeY = (Math.random() - 0.5) * 2.5;

  ctx.save();
  ctx.translate(shakeX, shakeY);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, 75);
  skyGrad.addColorStop(0, '#666666');
  skyGrad.addColorStop(1, '#e8e8e8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, 85);

  ctx.fillStyle = '#222222';
  for (let x = 0; x < w; x += 10) {
    ctx.beginPath();
    ctx.arc(x, 82, 5 + ((x * 7) % 7), 0, Math.PI * 2);
    ctx.fill();
  }

  const poleSpacing = 120;
  const poleOffset = (roadProgress * 3.5) % poleSpacing;
  for (let px = w + poleSpacing - poleOffset; px > -poleSpacing; px -= poleSpacing) {
    drawPylon(ctx, px, 84, 52);
  }

  ctx.fillStyle = '#4e4e4e';
  ctx.fillRect(0, 84, w, h - 84);

  const dashSpacing = 55;
  const dashOffset = (roadProgress * 5.5) % dashSpacing;
  ctx.fillStyle = '#ffffff';
  for (let dx = w + dashSpacing - dashOffset; dx > -dashSpacing; dx -= dashSpacing) {
    ctx.fillRect(dx, 112, 28, 3);
    ctx.fillRect(dx - 18, 144, 36, 4);
  }

  const carLeft = Math.floor(w * 0.46);
  const carW = 152;
  const baseY = 104;

  const sirenOn = Math.floor(timestamp / 120) % 2 === 0;
  ctx.fillStyle = sirenOn ? '#ffffff' : '#333333';
  ctx.fillRect(carLeft + 56, baseY - 54, 14, 5);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1;
  ctx.strokeRect(carLeft + 56, baseY - 54, 14, 5);

  ctx.fillStyle = '#e5e5e5';
  ctx.beginPath();
  ctx.moveTo(carLeft + 20, baseY - 26);
  ctx.lineTo(carLeft + 36, baseY - 48);
  ctx.lineTo(carLeft + 90, baseY - 48);
  ctx.lineTo(carLeft + 112, baseY - 26);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#222222';
  ctx.beginPath();
  ctx.moveTo(carLeft + 26, baseY - 28);
  ctx.lineTo(carLeft + 38, baseY - 44);
  ctx.lineTo(carLeft + 60, baseY - 44);
  ctx.lineTo(carLeft + 60, baseY - 28);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(carLeft + 64, baseY - 28);
  ctx.lineTo(carLeft + 64, baseY - 44);
  ctx.lineTo(carLeft + 88, baseY - 44);
  ctx.lineTo(carLeft + 105, baseY - 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#e5e5e5';
  ctx.beginPath();
  ctx.roundRect(carLeft, baseY - 26, carW, 26, [4, 8, 2, 2]);
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#222222';
  ctx.fillRect(carLeft + 2, baseY - 16, carW - 4, 6);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(carLeft + carW - 5, baseY - 22, 5, 6);
  ctx.fillStyle = '#111111';
  ctx.fillRect(carLeft, baseY - 22, 4, 6);

  const wheels = [carLeft + 30, carLeft + carW - 30];
  wheels.forEach(wx => {
    ctx.fillStyle = '#0d0d0d';
    ctx.beginPath();
    ctx.arc(wx, baseY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cccccc';
    ctx.beginPath();
    ctx.arc(wx, baseY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.fillRect(wx - 1, baseY - 1, 2, 2);
  });

  const doorHingeX = carLeft + 60;
  const doorTipX = doorHingeX - 30;
  ctx.fillStyle = '#cccccc';
  ctx.beginPath();
  ctx.moveTo(doorHingeX, baseY - 44);
  ctx.lineTo(doorTipX, baseY - 38);
  ctx.lineTo(doorTipX, baseY - 2);
  ctx.lineTo(doorHingeX, baseY - 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const dWinTop = baseY - 36;
  const dWinH = 16;
  ctx.fillStyle = '#333333';
  ctx.fillRect(doorTipX + 3, dWinTop, 23, dWinH);
  const closedGlassH = Math.floor(dWinH * (1 - windowOpenAmount));
  if (closedGlassH > 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(doorTipX + 3, dWinTop + dWinH - closedGlassH, 23, closedGlassH);
  }

  const gripX = doorTipX + 3;
  const gripY = baseY - 22;

  const wave1 = Math.sin(timestamp * 0.025) * 5;
  const wave2 = Math.cos(timestamp * 0.032) * 8;
  const wave3 = Math.sin(timestamp * 0.04) * 11;

  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(gripX, gripY);
  ctx.lineTo(gripX - 18, gripY - 2 + wave1 * 0.3);
  ctx.stroke();

  const headX = gripX - 22;
  const headY = gripY - 5 + wave1 * 0.4;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(headX, headY, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.moveTo(headX + 3, headY - 4);
  ctx.lineTo(headX - 12, headY - 8 + wave2 * 0.4);
  ctx.lineTo(headX - 8, headY - 1);
  ctx.fill();

  ctx.fillStyle = '#161616';
  ctx.beginPath();
  ctx.moveTo(headX - 3, headY - 3);
  ctx.quadraticCurveTo(headX - 28, headY - 9 + wave2, headX - 54, headY - 5 + wave3);
  ctx.lineTo(headX - 54, headY + 5 + wave3);
  ctx.quadraticCurveTo(headX - 28, headY + 4 + wave2, headX - 3, headY + 5);
  ctx.fill();

  ctx.strokeStyle = '#161616';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(headX - 52, headY - 2 + wave3);
  ctx.quadraticCurveTo(headX - 74, headY - 10 - wave2, headX - 94, headY - 3 + wave3 * 1.1);
  ctx.moveTo(headX - 52, headY + 2 + wave3);
  ctx.quadraticCurveTo(headX - 76, headY + 9 + wave2, headX - 96, headY + 7 - wave3);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 20; i++) {
    const wy = 16 + ((i * 17) % (h - 32));
    const wx = w - ((timestamp * 0.9 + i * 53) % (w + 60));
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx - 35, wy);
    ctx.stroke();
  }

  ctx.restore();
}
/**
 * ==========================================
 * ГЛАВНЫЙ ЦИКЛ АНИМАЦИИ
 * ==========================================
 */
function getScheduleTargetAlpha(elapsedSec) {
  if (!hearingActive || elapsedSec < 5) return 0;
  const loopTime = (elapsedSec - 5) % 9;
  if (loopTime < 3) return 1;
  if (loopTime < 5) return 0;
  if (loopTime < 7) return 1;
  return 0;
}

function mainLoop(timestamp) {
  if (!gameRunning) {
    animFrameId = null;
    return;
  }

  const w = sceneCanvas.width;
  const h = sceneCanvas.height;

  if (state.scene === 'court') {
    if (!sceneStartTime) sceneStartTime = timestamp;
    const elapsedSec = (timestamp - sceneStartTime) / 1000;
    const targetAlpha = getScheduleTargetAlpha(elapsedSec);
    const fadeSpeed = targetAlpha > hornsCurrentAlpha ? 0.06 : 0.045;
    hornsCurrentAlpha += (targetAlpha - hornsCurrentAlpha) * fadeSpeed;

    if (cachedCourtBackground) {
      sceneCtx.putImageData(cachedCourtBackground, 0, 0);
      if (hornsCurrentAlpha > 0.01) {
        const cx = Math.floor(w / 2);
        const flicker = 0.65 + 0.35 * Math.sin(timestamp * 0.018) * Math.cos(timestamp * 0.043);
        const alpha = Math.min(1, hornsCurrentAlpha * flicker);

        sceneCtx.save();
        const glow = sceneCtx.createRadialGradient(cx, 38, 2, cx, 38, 24);
        glow.addColorStop(0, 'rgba(255,20,20,' + (0.5 * alpha) + ')');
        glow.addColorStop(1, 'rgba(255,0,0,0)');
        sceneCtx.fillStyle = glow;
        sceneCtx.fillRect(cx - 25, 14, 50, 42);

        sceneCtx.fillStyle = 'rgba(225,20,20,' + alpha + ')';
        sceneCtx.fillRect(cx - 6, 36, 2, 3);
        sceneCtx.fillRect(cx - 8, 33, 2, 4);
        sceneCtx.fillRect(cx - 9, 29, 2, 4);
        sceneCtx.fillRect(cx - 8, 26, 2, 3);
        sceneCtx.fillRect(cx - 6, 24, 2, 2);
        sceneCtx.fillRect(cx + 4, 36, 2, 3);
        sceneCtx.fillRect(cx + 6, 33, 2, 4);
        sceneCtx.fillRect(cx + 7, 29, 2, 4);
        sceneCtx.fillRect(cx + 6, 26, 2, 3);
        sceneCtx.fillRect(cx + 4, 24, 2, 2);

        sceneCtx.fillStyle = 'rgba(255,110,110,' + alpha + ')';
        sceneCtx.fillRect(cx - 8, 29, 1, 3);
        sceneCtx.fillRect(cx + 7, 29, 1, 3);
        sceneCtx.fillRect(cx - 3, 44, 1, 1);
        sceneCtx.fillRect(cx + 2, 44, 1, 1);
        sceneCtx.restore();
      }
    }
    if (currentPortraitMode === 'judge') drawJudgePortrait(timestamp);
  } else if (state.scene === 'car') {
    roadProgress += carMode === 'flag' ? 1.8 : 0.85;

    if (carMode === 'breeze') {
      windowOpenAmount = Math.min(0.45, windowOpenAmount + 0.015);
      windIntensity = windowOpenAmount * 0.6;
    } else if (carMode === 'gale') {
      windowOpenAmount = Math.min(1, windowOpenAmount + 0.02);
      windIntensity = windowOpenAmount;
    }

    if (carMode === 'ancestor' && meltProgress < 1) {
      meltProgress = Math.min(1, meltProgress + 0.006);
    }

    if (carMode === 'flag') {
      drawFlagOutsideScene(sceneCtx, w, h, timestamp);
    } else {
      drawCarPOVScene(sceneCtx, w, h, timestamp);
    }

    applyAtkinsonDithering(sceneCtx, w, h);
    applyTripAndMeltEffect(sceneCtx, w, h, timestamp);
  }

  animFrameId = requestAnimationFrame(mainLoop);
}

/**
 * ==========================================
 * СЮЖЕТ, ДИАЛОГИ И ЭФФЕКТ «БАХ!»
 * ==========================================
 */
function setDialogue(speaker, text, portrait = 'none', demonic = false) {
  const byId = id => document.getElementById(id);
  const speakerEl = byId('speaker');
  speakerEl.textContent = speaker;
  speakerEl.classList.toggle('demonic', demonic);
  byId('dialogue-text').textContent = text;
  currentPortraitMode = portrait;

  const frame = byId('portraitFrame');
  if (portrait === 'none') {
    frame.classList.add('hidden');
  } else {
    frame.classList.remove('hidden');
    if (portrait === 'slava') {
      if (customSlavaPortrait) {
        portraitCtx.putImageData(customSlavaPortrait, 0, 0);
      } else if (cachedSlavaPortrait) {
        portraitCtx.putImageData(cachedSlavaPortrait, 0, 0);
      }
    } else if (portrait === 'oper' && cachedOperPortrait) {
      portraitCtx.putImageData(cachedOperPortrait, 0, 0);
    }
  }
}

function setChoices(buttons) {
  const box = document.getElementById('choices');
  box.innerHTML = '';
  buttons.forEach(b => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn';
    btn.textContent = b.text;
    btn.onclick = b.onClick;
    box.appendChild(btn);
  });
}

function setHotspots(spots) {
  const layer = document.getElementById('hotspots-layer');
  layer.innerHTML = '';
  spots.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.title = s.title;
    btn.style.cssText = 'top:' + s.top + '%;left:' + s.left + '%;width:' + s.width + '%;height:' + s.height + '%;';
    btn.onclick = s.onClick;
    layer.appendChild(btn);
  });
}

function sayChain(steps, finalButtons) {
  let idx = 0;
  function showStep() {
    const s = steps[idx];
    setDialogue(t(s.who), t(s.text), s.pic);
    if (idx < steps.length - 1) {
      setChoices([{ text: t('btnCont'), onClick: () => { idx++; showStep(); } }]);
    } else {
      setChoices(finalButtons);
    }
  }
  showStep();
}

function triggerBah() {
  courtDepartureDist = 0;
  AudioManager.playSFX('bah.mp3');

  const flash = document.getElementById('loopFlash');
  flash.style.opacity = '1';
  setTimeout(() => { flash.style.opacity = '0'; }, 350);

  const stage = document.querySelector('.stage-wrap');
  stage.classList.remove('bah-shake');
  void stage.offsetWidth;
  stage.classList.add('bah-shake');
}

// --- СЦЕНА 1: НЕВСКИЙ -> ГОСТИНЫЙ ДВОР -> ЗАДЕРЖАНИЕ -> ОВД ---
let sloganIndex = 0;

function initNevskyScene() {
  document.getElementById('crankHud').classList.add('hidden');
  document.getElementById('portraitFrame').style.cursor = 'pointer';

  drawNevskyBase(sceneCtx, sceneCanvas.width, sceneCanvas.height);
  setDialogue(t('spSlava'), t('nevskyStart'), 'slava');

  setHotspots([
    { title: t('spArch'), top: 38, left: 3, width: 11, height: 27, onClick: () => setDialogue(t('spArch'), t('archReply'), 'none') },
    { title: t('spWin'), top: 40, left: 16, width: 65, height: 24, onClick: () => setDialogue(t('spWin'), t('winReply'), 'none') },
    { title: t('spNarrator'), top: 64, left: 0, width: 100, height: 14, onClick: () => setDialogue(t('spNarrator'), t('crowdReply'), 'none') }
  ]);

  setChoices([
    {
      text: t('btnShout'),
      onClick: () => {
        const list = t('slogans');
        setDialogue(t('spSlava'), list[sloganIndex % list.length], 'slava');
        sloganIndex++;
      }
    },
    {
      text: t('btnToGostiny'),
      onClick: () => {
        document.getElementById('hotspots-layer').innerHTML = '';
        sayChain([
          { who: 'spNarrator', text: 'gostinyText', pic: 'none' }
        ], [{
          text: t('btnGoHome'),
          onClick: () => {
            sayChain([
              { who: 'spNarrator', text: 'arrestStep1', pic: 'none' },
              { who: 'spOper', text: 'arrestStep2', pic: 'oper' },
              { who: 'spSlava', text: 'arrestStep2_5', pic: 'slava' },
              { who: 'spNarrator', text: 'arrestStep3', pic: 'none' },
              { who: 'spNarrator', text: 'arrestStep4', pic: 'none' }
            ], [{
              text: t('btnToStation'),
              onClick: () => {
                sayChain([
                  { who: 'spNarrator', text: 'stationStep1', pic: 'none' },
                  { who: 'spSlava', text: 'stationStep2', pic: 'slava' },
                  { who: 'spNarrator', text: 'stationStep3', pic: 'none' },
                  { who: 'spNarrator', text: 'stationStep4', pic: 'none' }
                ], [{
                  text: t('btnToCourt'),
                  onClick: () => changeScene('court')
                }]);
              }
            }]);
          }
        }]);
      }
    }
  ]);
}

// --- СЦЕНА 2: ЗАЛ СУДА ---
function initCourtScene() {
  document.getElementById('crankHud').classList.add('hidden');
  document.getElementById('portraitFrame').style.cursor = 'default';
  document.getElementById('hotspots-layer').innerHTML = '';

  hearingActive = true;
  hornsCurrentAlpha = 0;
  sceneStartTime = null;

  buildCourtBackground(sceneCtx, sceneCanvas.width, sceneCanvas.height);

  setHotspots([
    { title: t('spJudge'), top: 18, left: 42, width: 16, height: 28, onClick: () => setDialogue(t('spJudge'), t('judgeSpot'), 'judge') },
    { title: t('spScales'), top: 44, left: 45, width: 10, height: 12, onClick: () => setDialogue(t('spScales'), t('scalesSpot'), 'none') },
    { title: t('spAtlas'), top: 58, left: 22, width: 18, height: 15, onClick: () => setDialogue(t('spAtlas'), t('atlasSpot'), 'none') }
  ]);

  setDialogue(t('spNarrator'), t('courtStart'), 'none');
  setChoices([{ text: t('btnCont'), onClick: () => nextCourtStep(1) }]);
}

function nextCourtStep(step) {
  if (step === 1) {
    setDialogue(t('spJudge'), t('court1'), 'judge');
    setChoices([
      { text: t('btnShowAtlas'), onClick: () => nextCourtStep(2) },
      { text: t('btnWatchVideo'), onClick: () => nextCourtStep(3) }
    ]);
  } else if (step === 2) {
    setDialogue(t('spSlava'), t('court2'), 'slava');
    setChoices([{ text: t('btnToVideo'), onClick: () => nextCourtStep(3) }]);
  } else if (step === 3) {
    setDialogue(t('spJudge'), t('court3'), 'judge');
    setChoices([{ text: t('btnWaitVerdict'), onClick: () => nextCourtStep(4) }]);
  } else if (step === 4) {
    setDialogue(t('spJudge'), t('court4'), 'judge', true);
    setChoices([{ text: t('btnShock'), onClick: () => nextCourtStep(5) }]);
  } else if (step === 5) {
    hearingActive = false;
    sayChain([
      { who: 'spSlava', text: 'court5', pic: 'slava' },
      { who: 'spNarrator', text: 'court5_desc', pic: 'none' }
    ], [{
      text: t('btnToCar'),
      onClick: () => {
        hearingActive = false;
        changeScene('car');
      }
    }]);
  }
}

// --- СЦЕНА 3: ПАТРУЛЬНАЯ МАШИНА ---
function initCarScene() {
  document.getElementById('hotspots-layer').innerHTML = '';
  document.getElementById('crankHud').classList.add('hidden');
  document.getElementById('portraitFrame').style.cursor = 'default';

  carMode = 'driving';
  courtDepartureDist = 0;
  windowOpenAmount = 0;
  windIntensity = 0;
  drunkIntensity = 0;
  meltProgress = 0;
  isDraggingCrank = false;

  sayChain([
    { who: 'spNarrator', text: 'carStart', pic: 'none' },
    { who: 'spNarrator', text: 'carStart2', pic: 'none' }
  ], [{
    text: t('btnChatOpers'),
    onClick: () => {
      sayChain([{ who: 'spNarrator', text: 'carChat1', pic: 'none' }], [{
        text: t('btnApproachStation'),
        onClick: () => {
          triggerBah();
          sayChain([
            { who: 'spNarrator', text: 'carBah1', pic: 'none' },
            { who: 'spNarrator', text: 'carBah2', pic: 'none' }
          ], [{
            text: t('btnAskOpers'),
            onClick: () => {
              sayChain([
                { who: 'spOper', text: 'carReveal1', pic: 'oper' },
                { who: 'spOper', text: 'carReveal2', pic: 'oper' }
              ], [{
                text: t('btnLoopPanic'),
                onClick: () => {
                  triggerBah();
                  sayChain([
                    { who: 'spNarrator', text: 'carStuffy1', pic: 'none' },
                    { who: 'spSlava', text: 'carStuffy2', pic: 'slava' }
                  ], [{ text: t('btnAskWindow'), onClick: triggerWindSequence }]);
                }
              }]);
            }
          }]);
        }
      }]);
    }
  }]);
}

function triggerWindSequence() {
  carMode = 'breeze';
  sayChain([{ who: 'spOper', text: 'carWind1', pic: 'oper' }], [{
    text: t('btnCont'),
    onClick: () => {
      carMode = 'gale';
      sayChain([{ who: 'spSlava', text: 'carWind2', pic: 'slava' }], [{
        text: state.lang === 'en' ? 'grab the door handle!' : 'схватиться за ручку двери!',
        onClick: startFlagMinigame
      }]);
    }
  }]);
}

function startFlagMinigame() {
  carMode = 'flag';
  windowOpenAmount = 1.0;
  updateWindowProgressUI();

  document.getElementById('crankHud').classList.remove('hidden');
  setDialogue(t('spOper'), t('carFlag'), 'oper');
  setChoices([{ text: t('btnCrank'), onClick: () => crankStep(0.08) }]);
}

function crankStep(amount) {
  if (carMode !== 'flag') return;
  windowOpenAmount = Math.max(0, windowOpenAmount - amount);
  crankAngle += amount * 18;
  document.getElementById('crankArm').style.transform = 'rotate(' + crankAngle + 'rad)';
  updateWindowProgressUI();

  if (windowOpenAmount <= 0) finishFlagMinigame();
}

function updateWindowProgressUI() {
  const closedPercent = Math.round((1 - windowOpenAmount) * 100);
  document.getElementById('windowProgressBar').style.width = closedPercent + '%';
}

function finishFlagMinigame() {
  carMode = 'saved';
  windIntensity = 0;
  document.getElementById('crankHud').classList.add('hidden');
  triggerBah();

  sayChain([{ who: 'spNarrator', text: 'carSaved', pic: 'none' }], [{
    text: t('btnCatchBreath'),
    onClick: startVodkaOffer
  }]);
}

function startVodkaOffer() {
  carMode = 'vodkaOffer';
  sayChain([
    { who: 'spOper', text: 'carVodka1', pic: 'oper' },
    { who: 'spOper', text: 'carVodka2', pic: 'oper' }
  ], [
    { text: t('btnDrink'), onClick: drinkVodka },
    { text: t('btnRefuse'), onClick: drinkVodka }
  ]);
}

function drinkVodka() {
  drunkIntensity = 0.85;
  sayChain([
    { who: 'spSlava', text: 'carDying1', pic: 'slava' },
    { who: 'spOper', text: 'carDying2', pic: 'oper' }
  ], [{
    text: t('btnChant1'),
    onClick: () => {
      triggerBah();
      drunkIntensity = 0;
      carMode = 'driving';
      sayChain([
        { who: 'spNarrator', text: 'carWarmth', pic: 'none' },
        { who: 'spOper', text: 'carEscape1', pic: 'oper' },
        { who: 'spNarrator', text: 'carEscape2', pic: 'none' }
      ], [{
        text: t('btnJumpWindow'),
        onClick: () => {
          triggerBah();
          carMode = 'ussr70s';
          sayChain([
            { who: 'spNarrator', text: 'car70s1', pic: 'none' },
            { who: 'spOper', text: 'car70s2', pic: 'oper' },
            { who: 'spNarrator', text: 'car70s3', pic: 'none' }
          ], [{ text: t('btnLookRoad'), onClick: triggerAncestorParadox }]);
        }
      }]);
    }
  }]);
}

function triggerAncestorParadox() {
  carMode = 'ancestor';
  sayChain([
    { who: 'spNarrator', text: 'carAncestor1', pic: 'none' },
    { who: 'spOper', text: 'carAncestor2', pic: 'oper' }
  ], [{ text: t('btnBrake'), onClick: escape70sLoop }]);
}

function escape70sLoop() {
  triggerBah();
  carMode = 'driving';
  drunkIntensity = 0;
  meltProgress = 0;

  sayChain([{ who: 'spNarrator', text: 'carEscaped', pic: 'none' }], [{
    text: t('btnNextLoop'),
    onClick: goStoneAge
  }]);
}

function goStoneAge() {
  triggerBah();
  setDialogue(t('spNarrator'), t('carStoneAge'), 'none');
  setChoices([{ text: t('btnFinish'), onClick: finishGame }]);
}

/**
 * ==========================================
 * ПЕРЕВОД ИНТЕРФЕЙСА (RU / EN)
 * ==========================================
 */
function applyLanguage() {
  const byId = id => document.getElementById(id);
  document.documentElement.lang = state.lang;
  document.querySelector('.menu-logo').textContent = t('logo');
  byId('btn-new-game').textContent = t('newGame');
  byId('btn-load-menu').textContent = t('load');
  byId('btn-settings').textContent = t('settings');
  byId('btn-exit').textContent = t('exit');

  document.querySelector('#screen-settings .subscreen-title').textContent = t('settings');
  const labels = document.querySelectorAll('#screen-settings .setting-label');
  if (labels[0]) labels[0].textContent = t('volume');
  if (labels[1]) labels[1].textContent = t('lang');
  if (labels[2]) labels[2].textContent = t('fx');
  byId('btn-toggle-fx').textContent = state.fx ? t('fxOn') : t('fxOff');
  byId('btn-reset-settings').textContent = t('reset');

  byId('tab-save').textContent = t('save');
  byId('tab-load').textContent = t('load');
  byId('btn-game-save').textContent = t('save');
  byId('btn-game-load').textContent = t('load');
  byId('btn-game-settings').textContent = t('settings');
  byId('btn-game-menu').textContent = t('toMenu');

  document.querySelector('.crank-title').textContent = t('crankTitle');
  document.querySelector('.crank-hint').textContent = t('crankHint');
  document.querySelector('#screen-fail .end-title').textContent = t('failTitle');
  byId('btn-retry-loop').textContent = t('retryCourt');
  document.querySelector('#screen-victory .end-title').textContent = t('winTitle');
  document.querySelector('#screen-victory .end-desc').textContent = t('winDesc');
  byId('btn-finish-to-menu').textContent = t('toMainMenu');
  byId('modal-yes').textContent = t('yes');
  byId('modal-no').textContent = t('no');

  if (byId('screen-game').classList.contains('active')) {
    changeScene(state.scene);
  }
  if (byId('screen-saves').classList.contains('active')) {
    renderSlots();
  }
}

/**
 * ==========================================
 * УПРАВЛЕНИЕ ЭКРАНАМИ, СОХРАНЕНИЯМИ И ВВОДОМ
 * ==========================================
 */
function resizeSceneCanvas() {
  const targetHeight = 210;
  const aspect = window.innerWidth / window.innerHeight;
  sceneCanvas.height = targetHeight;
  sceneCanvas.width = Math.max(300, Math.round(targetHeight * aspect));

  if (state.scene === 'nevsky') {
    drawNevskyBase(sceneCtx, sceneCanvas.width, sceneCanvas.height);
  } else if (state.scene === 'court') {
    buildCourtBackground(sceneCtx, sceneCanvas.width, sceneCanvas.height);
  }
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  if (id === 'screen-game') {
    if (!gameRunning) {
      gameRunning = true;
      animFrameId = requestAnimationFrame(mainLoop);
    }
  } else {
    gameRunning = false;
  }
}

function changeScene(name) {
  const titles = t('titles');
  if (!titles[name]) return;
  state.scene = name;
  document.getElementById('hud-scene-title').textContent = titles[name];
  resizeSceneCanvas();

  if (name === 'nevsky') initNevskyScene();
  else if (name === 'court') initCourtScene();
  else if (name === 'car') initCarScene();

  showScreen('screen-game');
}

function finishGame() {
  document.getElementById('final-stats').textContent = t('winStats');
  showScreen('screen-victory');
}

function openModal(text, onYes) {
  const byId = id => document.getElementById(id);
  byId('modal-text').textContent = text;
  byId('modal-overlay').classList.remove('hidden');
  byId('modal-yes').onclick = () => {
    byId('modal-overlay').classList.add('hidden');
    onYes();
  };
  byId('modal-no').onclick = () => byId('modal-overlay').classList.add('hidden');
}

function renderSlots() {
  const grid = document.getElementById('slots-grid');
  grid.innerHTML = '';

  const sceneThumbs = {
    nevsky: 'prolog.png',
    court: 'sud.png',
    car_1: '1.png',
    car_2: '2.png',
    car_3: '3.png'
  };

  const titles = t('titles');
  const loops = t('loops');

  for (let i = 1; i <= 4; i++) {
    let d = null;
    try {
      d = JSON.parse(localStorage.getItem('vpetle_slot_' + i) || 'null');
    } catch {}

    const card = document.createElement('div');
    card.className = 'slot-card';

    const thumb = document.createElement('div');
    thumb.className = 'slot-thumb';
    if (d) {
      const img = document.createElement('img');
      img.src = d.thumb || sceneThumbs[d.scene] || 'prolog.png';
      img.alt = '';
      img.onerror = () => { img.style.display = 'none'; };
      thumb.appendChild(img);
    }

    const body = document.createElement('div');
    body.className = 'slot-body';

    const textWrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'slot-title';
    title.textContent = d ? (titles[d.scene] || d.scene) : t('slot') + i;

    const info = document.createElement('div');
    info.className = 'slot-info';
    info.textContent = d ? (loops[d.scene] || t('saveAvail')) : t('empty');

    textWrap.append(title, info);

    const del = document.createElement('button');
    del.className = 'slot-delete';
    del.textContent = t('deleteBtn');
    del.disabled = !d;
    del.onclick = e => {
      e.stopPropagation();
      openModal(t('modDel') + i + '?', () => {
        localStorage.removeItem('vpetle_slot_' + i);
        renderSlots();
      });
    };

    body.append(textWrap, del);
    card.append(thumb, body);

    card.onclick = () => {
      if (state.saveMode === 'save') {
        if (state.prevScreen === 'screen-menu') return;
        openModal((d ? t('modOverwrite') : t('modSave')) + i + '?', () => {
          let currentThumb = sceneThumbs[state.scene] || 'prolog.png';
          if (state.scene === 'car') {
            if (carMode === 'vodkaOffer') currentThumb = sceneThumbs.car_2;
            else if (carMode === 'ussr70s' || carMode === 'ancestor') currentThumb = sceneThumbs.car_3;
            else currentThumb = sceneThumbs.car_1;
          }

          localStorage.setItem('vpetle_slot_' + i, JSON.stringify({
            scene: state.scene,
            fails: state.fails,
            thumb: currentThumb
          }));
          renderSlots();
        });
      } else if (d) {
        openModal(t('modLoad') + i + '?', () => {
          state.fails = d.fails || 0;
          changeScene(d.scene || 'nevsky');
        });
      }
    };

    grid.appendChild(card);
  }
}

// Загрузка пользовательского фото Славы
function handleImageFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => renderPhotoPortrait(e.target.result);
  reader.readAsDataURL(file);
}

const pFrame = document.getElementById('portraitFrame');
pFrame.onclick = () => {
  if (state.scene === 'nevsky') document.getElementById('fileInput').click();
};
document.getElementById('fileInput').onchange = e => handleImageFile(e.target.files[0]);

pFrame.ondragover = e => {
  if (state.scene !== 'nevsky') return;
  e.preventDefault();
  pFrame.style.borderColor = '#ffffff';
};
pFrame.ondragleave = () => {
  pFrame.style.borderColor = 'rgba(229, 236, 233, 0.45)';
};
pFrame.ondrop = e => {
  if (state.scene !== 'nevsky') return;
  e.preventDefault();
  pFrame.style.borderColor = 'rgba(229, 236, 233, 0.45)';
  handleImageFile(e.dataTransfer.files[0]);
};

// Управление ручкой окна
const crankHud = document.getElementById('crankHud');
const crankWheel = document.getElementById('crankWheel');

function updateCrankDrag(clientX, clientY) {
  if (!isDraggingCrank || carMode !== 'flag') return;
  const rect = crankWheel.getBoundingClientRect();
  const angle = Math.atan2(clientY - (rect.top + rect.height / 2), clientX - (rect.left + rect.width / 2));
  let delta = angle - lastMouseAngle;
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;

  if (Math.abs(delta) > 0.05) {
    crankStep(Math.abs(delta) * 0.045);
    lastMouseAngle = angle;
  }
}

crankHud.onmousedown = e => {
  isDraggingCrank = true;
  const rect = crankWheel.getBoundingClientRect();
  lastMouseAngle = Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2));
};
window.addEventListener('mousemove', e => updateCrankDrag(e.clientX, e.clientY));
window.addEventListener('mouseup', () => { isDraggingCrank = false; });

crankHud.addEventListener('touchstart', e => {
  isDraggingCrank = true;
  const t = e.touches[0];
  const rect = crankWheel.getBoundingClientRect();
  lastMouseAngle = Math.atan2(t.clientY - (rect.top + rect.height / 2), t.clientX - (rect.left + rect.width / 2));
}, { passive: true });
window.addEventListener('touchmove', e => {
  if (!isDraggingCrank) return;
  const t = e.touches[0];
  updateCrankDrag(t.clientX, t.clientY);
}, { passive: true });
window.addEventListener('touchend', () => { isDraggingCrank = false; });

window.addEventListener('keydown', e => {
  if (state.scene === 'car' && carMode === 'flag' && (e.code === 'Space' || e.code === 'KeyE')) {
    e.preventDefault();
    crankStep(0.07);
  }
});

// Листание диалога по клику на диалоговое окно
document.querySelector('.dialogue-box').addEventListener('click', e => {
  if (e.target.closest('button') || e.target.closest('#portraitFrame')) return;
  const btns = document.getElementById('choices').querySelectorAll('button');
  if (btns.length === 1) {
    btns[0].click();
  }
});

// Кнопки интерфейса
(function bindUI() {
  const byId = id => document.getElementById(id);

  byId('btn-new-game').onclick = () => openModal(t('modNew'), () => {
    state.fails = 0;
    changeScene('nevsky');
  });

  byId('btn-settings').onclick = () => { state.prevScreen = 'screen-menu'; showScreen('screen-settings'); };
  byId('btn-exit').onclick = () => openModal(t('modExit'), () => window.close());
  byId('btn-back-settings').onclick = () => showScreen(state.prevScreen);
  byId('btn-back-saves').onclick = () => showScreen(state.prevScreen);

  byId('btn-game-settings').onclick = () => { state.prevScreen = 'screen-game'; showScreen('screen-settings'); };
  byId('btn-game-menu').onclick = () => openModal(t('modMenu'), () => showScreen('screen-menu'));

  byId('btn-load-menu').onclick = () => {
    state.prevScreen = 'screen-menu';
    state.saveMode = 'load';

    byId('tab-load').classList.add('active');
    byId('tab-save').classList.remove('active');
    byId('tab-save').disabled = true;
    byId('tab-save').style.opacity = '0.35';
    byId('tab-save').style.cursor = 'not-allowed';

    showScreen('screen-saves');
    renderSlots();
  };

  byId('btn-game-save').onclick = () => {
    state.prevScreen = 'screen-game';
    state.saveMode = 'save';

    byId('tab-save').disabled = false;
    byId('tab-save').style.opacity = '1';
    byId('tab-save').style.cursor = 'pointer';
    byId('tab-save').classList.add('active');
    byId('tab-load').classList.remove('active');

    showScreen('screen-saves');
    renderSlots();
  };

  byId('btn-game-load').onclick = () => {
    state.prevScreen = 'screen-game';
    state.saveMode = 'load';

    byId('tab-save').disabled = false;
    byId('tab-save').style.opacity = '1';
    byId('tab-save').style.cursor = 'pointer';
    byId('tab-load').classList.add('active');
    byId('tab-save').classList.remove('active');

    showScreen('screen-saves');
    renderSlots();
  };

  byId('tab-save').onclick = () => {
    if (state.prevScreen === 'screen-menu') return;
    state.saveMode = 'save';
    byId('tab-save').classList.add('active');
    byId('tab-load').classList.remove('active');
    renderSlots();
  };

  byId('tab-load').onclick = () => {
    state.saveMode = 'load';
    byId('tab-load').classList.add('active');
    byId('tab-save').classList.remove('active');
    renderSlots();
  };

  byId('btn-retry-loop').onclick = () => changeScene('court');
  byId('btn-finish-to-menu').onclick = () => showScreen('screen-menu');

  // Плавный ползунок громкости
  function setVolumeFromPointer(clientX) {
    const rect = byId('volume-control').getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    state.volume = Math.round(ratio * 100);
    byId('volume-fill').style.width = state.volume + '%';
    AudioManager.updateVolume();
  }

  byId('volume-control').addEventListener('pointerdown', e => {
    isDraggingVolume = true;
    byId('volume-control').setPointerCapture(e.pointerId);
    setVolumeFromPointer(e.clientX);
  });

  byId('volume-control').addEventListener('pointermove', e => {
    if (!isDraggingVolume) return;
    setVolumeFromPointer(e.clientX);
  });

  byId('volume-control').addEventListener('pointerup', () => {
    isDraggingVolume = false;
  });

  byId('btn-toggle-fx').onclick = () => {
    state.fx = !state.fx;
    document.body.classList.toggle('effects-on', state.fx);
    byId('btn-toggle-fx').textContent = state.fx ? t('fxOn') : t('fxOff');
  };

  byId('btn-reset-settings').onclick = () => {
    state.volume = 70;
    state.lang = 'ru';
    state.fx = true;
    byId('volume-fill').style.width = '70%';
    byId('select-lang').value = 'ru';
    document.body.classList.add('effects-on');
    AudioManager.updateVolume();
    applyLanguage();
  };

  byId('select-lang').onchange = e => {
    state.lang = e.target.value;
    applyLanguage();
  };
})();

document.addEventListener('click', e => {
  if (e.target.closest('button')) {
    AudioManager.playSFX('click.mp3');
  }
});

// Инициализация при запуске
window.addEventListener('resize', resizeSceneCanvas);
document.body.classList.toggle('effects-on', state.fx);
buildSlavaPortrait();
buildOperPortrait();
applyLanguage();
