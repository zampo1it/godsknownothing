import type { Scene } from "../types";

/** Глава 1 — Сегодня (переулок → машина) */
export const chapter1Scenes: Record<string, Scene> = {
  alley: {
    id: "alley",
    image: "/scenes/alley.png",
    location: "Глухой переулок — почти пять утра",
    lines: [
      {
        tone: "narration",
        text: "Неприметный переулок, почти пять утра. Клочья полиэтилена на ветру. Глухие стены. Осколки бутылочного стекла. Гудение трансформатора.",
      },
      {
        tone: "narration",
        text: "Въевшийся запах мочи и табака. Скелет старого велосипеда у стены. Голова кружится от выпитого.",
      },
      {
        tone: "narration",
        text: "Ты выходишь из машины, захлопнув тяжёлую дверь, и заходишь в тупик.",
      },
      {
        tone: "narration",
        text: "Под ногами хрустит мелкий гравий. Чуть дальше, прямо у бордюра, облезлый привокзальный кот меланхолично доедает то, что осталось от городского голубя.",
      },
      {
        tone: "narration",
        text: "Кот провожает тебя хмурым, оценивающим взглядом, но добычу не бросает — в пять утра в этом районе бесплатными завтраками не разбрасываются.",
      },
      {
        speaker: "health",
        tone: "skill",
        text: "Сейчас стошнит.",
        condition: { skill: "health", max: 0 },
        passiveCheck: { skill: "health", need: 1 },
      },
      {
        speaker: "health",
        tone: "skill",
        text: "Приятного аппетита, киса.",
        condition: { skill: "health", min: 1 },
        passiveCheck: { skill: "health", need: 1 },
      },
      {
        tone: "narration",
        text: "Твоя цель — массивная железная воротина какого-то автосервиса в конце переулка.",
      },
      {
        tone: "narration",
        text: "На стене сиротливо поблёскивает ржавая коробка домофона. Ты уже заносишь руку над кнопкой вызова, как вдруг из утреннего тумана материализуется конкурент.",
      },
      {
        tone: "narration",
        text: "Девчонка лет шестнадцати. Она тоже целится пальцем в панель.",
      },
      {
        tone: "narration",
        text: "Костлявая, угловатая, в куртке явно не по размеру, из широких рукавов которой торчат тонкие руки со сбитыми костяшками. Из-за глубоких, почти черных теней вокруг глаз её лицо кажется болезненно бледным — как у человека, который не спал несколько суток. Из-под неровной чёлки она смотрит исподлобья: зло, дёргано и с недоверием. Ты сразу понимаешь, кого она тебе напоминает.",
      },
      {
        speaker: "observation",
        tone: "skill",
        text: "Похожа на сердитую панду, хе-хе.",
      },
      {
        speaker: "psyche",
        tone: "skill",
        text: "Твоей дочери сейчас уже больше двадцати. Ты понятия не имеешь, как она выглядит теперь, но тебе кажется, что она похожа на эту девочку.",
      },
      {
        tone: "narration",
        text: "Вы с девочкой стоите возле одного домофона. Она улавливает идущий от тебя тяжёлый шлейф вчерашнего алкоголя и смотрит на тебя с презрительным, брезгливым прищуром.",
      },
      {
        speaker: "health",
        tone: "skill",
        text: "Знаешь, что будет забавно? Если ты сейчас закашляешься. Выдашь свой фирменный хриплый кашель, и эта леди в шипах решит, что на неё напал пьяный зомби.",
      },
    ],
    choices: [
      {
        id: "stare",
        text: "Прищуриться и смотреть на неё в ответ.",
        next: "stare1",
      },
      {
        id: "greet",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
        },
      },
    ],
  },

  stare1: {
    id: "stare1",
    image: "/scenes/alley.png",
    location: "Гляделки",
    lines: [
      {
        tone: "narration",
        text: "Ты врубаешь свой фирменный армейский прищур и утыкаешься взглядом прямо в её накрашенные чёрным глаза. Твой хмельной мозг считает это отличной идеей.",
      },
      {
        tone: "narration",
        text: "Девочка не тушуется.",
      },
      {
        tone: "narration",
        text: "Она расправляет плечи под своей огромной кофтой и смотрит на тебя в ответ с ледяным презрением.",
      },
      {
        speaker: "esteem",
        tone: "skill",
        text: "Ага. Она играет с нами в гляделки. Мы не должны проиграть малолетке в собачьем ошейнике.",
      },
    ],
    choices: [
      {
        id: "keep_staring_1",
        text: "Продолжать смотреть.",
        check: {
          skill: "strength",
          difficulty: 3,
          onSuccess: "stare_hold_1",
          onFailure: "stare_fail_1",
        },
      },
      {
        id: "look_away_1",
        text: "Отвести взгляд.",
        next: "stare_look_away",
      },
    ],
  },

  stare_fail_1: {
    id: "stare_fail_1",
    image: "/scenes/alley.png",
    location: "Гляделки",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — провал." },
      {
        tone: "narration",
        text: "Твоя шея начинает предательски затекать, а голова кружиться от выпитого. Картинка перед глазами двоится.",
      },
      {
        tone: "narration",
        text: "Ты смущённо моргаешь и отводишь взгляд в сторону мусорных баков.",
      },
      {
        tone: "narration",
        text: "Девочка победно хмыкает.",
      },
      {
        speaker: "strength",
        tone: "skill",
        text: "Подвёл я тебя...",
      },
    ],
    choices: [
      {
        id: "say_hi_fail1",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
        },
      },
    ],
  },

  stare_hold_1: {
    id: "stare_hold_1",
    image: "/scenes/alley.png",
    location: "Гляделки",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — успех." },
      {
        tone: "narration",
        text: "Голова начинает кружиться, но ты упрямо держишь удар. Проходит десять секунд, пятнадцать.",
      },
      {
        tone: "narration",
        text: "Ни один мускул на твоём помятом лице не дрожит.",
      },
    ],
    choices: [
      {
        id: "keep_staring_2",
        text: "Продолжать смотреть.",
        check: {
          skill: "strength",
          difficulty: 4,
          onSuccess: "stare_hold_2",
          onFailure: "stare_fail_2",
        },
      },
      { id: "look_away_2", text: "Отвести взгляд.", next: "stare_look_away" },
    ],
  },

  stare_fail_2: {
    id: "stare_fail_2",
    image: "/scenes/alley.png",
    location: "Гляделки — фаза берсерка",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — провал." },
      {
        tone: "narration",
        text: "Координация подводит. Твоя шея начинает предательски затекать, а голова кружиться от выпитого.",
      },
      {
        tone: "narration",
        text: "Ты смущённо моргаешь и отводишь взгляд в сторону мусорных баков.",
      },
      {
        tone: "narration",
        text: "Девочка победно хмыкает.",
      },
      {
        speaker: "strength",
        tone: "skill",
        text: "Подвёл я тебя...",
      },
    ],
    choices: [
      {
        id: "say_hi_fail2",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
        },
      },
    ],
  },

  stare_hold_2: {
    id: "stare_hold_2",
    image: "/scenes/alley.png",
    location: "Гляделки — фаза берсерка",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — успех." },
      {
        tone: "narration",
        text: "Твой взгляд становится тяжёлым, как гусеница танка.",
      },
      {
        tone: "narration",
        text: "Зрачки сузились, пульс подскочил. Мы стоим как вкопанные, но если ты сейчас моргнёшь — я отключу пищеварительную систему и будешь сам расхлёбывать последствия.",
      },
    ],
    choices: [
      {
        id: "berserk",
        text: "Задавить авторитетом.",
        check: {
          skill: "strength",
          difficulty: 5,
          onSuccess: "stare_win",
          onFailure: "stare_lose",
        },
      },
      { id: "look_away_3", text: "Отвести взгляд.", next: "stare_look_away" },
    ],
  },

  stare_win: {
    id: "stare_win",
    image: "/scenes/alley.png",
    location: "Гляделки — победа",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — успех." },
      {
        tone: "narration",
        text: "Твой суровый, немигающий взгляд ветерана за занавесом утреннего тумана становится по-настоящему пугающим. Проходит ещё полминуты.",
      },
      {
        tone: "narration",
        text: "Девчонка первая не выдерживает — дёргает щекой, нервно моргает и резко отворачивается к двери, что-то бурча под нос.",
      },
      {
        speaker: "esteem",
        tone: "skill",
        text: "Шах и мат, панда. Слышишь этот треск? Это рухнуло её подростковое эго. Даже с перегаром мы всё ещё главные в этом переулке.",
      },
      {
        tone: "system",
        text: "Бонус. Переиграл в гляделки (+1 к броску).",
        requiresFlag: "outstared",
      },
    ],
    setFlags: ["outstared"],
    choices: [
      {
        id: "say_hi_win",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
          bonuses: [
            { flag: "outstared", amount: 1, label: "Переиграл в гляделки" },
          ],
        },
      },
    ],
  },

  stare_lose: {
    id: "stare_lose",
    image: "/scenes/alley.png",
    location: "Гляделки — провал",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — провал." },
      {
        tone: "narration",
        text: "Твоя шея начинает предательски затекать, а голова кружиться от выпитого. В глазах темнеет.",
      },
      {
        tone: "narration",
        text: "Ты смущённо моргаешь и отводишь взгляд в сторону мусорных баков.",
      },
      {
        tone: "narration",
        text: "Девочка победно хмыкает.",
      },
    ],
    choices: [
      {
        id: "say_hi_lose",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
        },
      },
    ],
  },

  stare_look_away: {
    id: "stare_look_away",
    image: "/scenes/alley.png",
    location: "Гляделки",
    lines: [
      {
        tone: "narration",
        text: "Ты отводишь взгляд.",
      },
      {
        speaker: "stubbornness",
        tone: "skill",
        text: "Ну нафига? Могли же выиграть!",
      },
    ],
    choices: [
      { id: "stare_look_away_next", text: "Продолжить", next: "greeting" },
    ],
  },

  greeting: {
    id: "greeting",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        tone: "system",
        text: "Бонус. Переиграл в гляделки (+1 к броску).",
        requiresFlag: "outstared",
      },
    ],
    choices: [
      {
        id: "say_hi",
        text: "Эм... привет?",
        check: {
          skill: "charisma",
          difficulty: 5,
          onSuccess: "greet_ok",
          onFailure: "greet_fail",
          bonuses: [
            { flag: "outstared", amount: 1, label: "Переиграл в гляделки" },
          ],
        },
      },
    ],
  },

  greet_ok: {
    id: "greet_ok",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      { tone: "check", text: "Проверка ХАРИЗМЫ — успех." },
      {
        tone: "narration",
        text: "Несмотря на слегка заплетающийся язык и шлейф алкоголя, ты умудряешься выдать эту фразу достаточно спокойным, усталым, но мирным голосом.",
      },
      {
        speaker: "fatigue",
        tone: "skill",
        text: "Моя заслуга.",
      },
      {
        tone: "narration",
        text: "Она оценивающе смотрит на твои седые виски и старую куртку, затем спокойно выдыхает.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ты вроде не насильник. Слишком дряхлый и бухой для насильника. Ты же не насильник, правда?",
      },
    ],
    choices: [
      {
        id: "lie_b",
        text: "[Солгать] Вообще-то, на самом деле я насильник и просто усыплял твою бдительность. Бу!",
        setFlags: ["lied"],
        next: "result_fight",
      },
      { id: "truth_b", text: "Правда.", next: "truth_ok" },
    ],
  },

  truth_ok: {
    id: "truth_ok",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "А чё пыришься на меня тогда как спермобак?",
      },
    ],
    choices: [{ id: "truth_next", text: "Дальше.", next: "result_peace" }],
  },

  greet_fail: {
    id: "greet_fail",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      { tone: "check", text: "Проверка ХАРИЗМЫ — провал." },
      {
        tone: "narration",
        text: "Твой голос из-за перегара и утренней сухости в горле звучит как угрожающий хрип из подворотни. Язык заплетается.",
      },
      {
        tone: "narration",
        text: "Девочка испуганно отшатывается на полшага к железной двери, рука инстинктивно сжимает воротник кофты.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ты чё, дед, насиловать меня будешь? Тронешь — закричу!",
      },
    ],
    choices: [
      {
        id: "lie_a",
        text: "[Солгать] Да. Я насильник. Бу!",
        setFlags: ["lied"],
        next: "result_fight",
      },
      {
        id: "argue",
        text: "Разве насильники так просто признаются?",
        check: {
          skill: "intellect",
          difficulty: 5,
          onSuccess: "argue_ok",
          onFailure: "argue_fail",
        },
      },
    ],
  },

  argue_fail: {
    id: "argue_fail",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      { tone: "check", text: "Проверка ИНТЕЛЛЕКТА — провал." },
      {
        tone: "narration",
        text: "Ты пытаешься выдать какую-то заумную лекцию о криминальной психологии и девиантном поведении.",
      },
      {
        tone: "narration",
        text: "Алкоголь разжижает мысли, с непривычки язык заплетается, слова цепляются друг за друга, и на выходе получается невнятное, злобное бормотание.",
      },
      {
        tone: "narration",
        text: "В конце ты просто рубишь воздух ладонью и выдаёшь: 'Я не насильник!', но из-за твоих пьяных глаз это звучит настолько оправдывающеся, будто ты определённо точно он.",
      },
      {
        tone: "narration",
        text: "Девочка чуть пятится и выставляет вперёд локти, закрываясь от тебя.",
      },
      {
        speaker: "intellect",
        tone: "skill",
        text: "Брат, ты повали меня на пол и избей ногами — настолько мне сейчас стыдно.",
      },
    ],
    choices: [{ id: "argue_fail_next", text: "Дальше.", next: "result_fight" }],
  },

  argue_ok: {
    id: "argue_ok",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      { tone: "check", text: "Проверка ИНТЕЛЛЕКТА — успех." },
      {
        tone: "narration",
        text: "Даже с шумящей головой ты умудряешься включить остатки железной логики.",
      },
      {
        tone: "narration",
        text: "Ты раскладываешь факты настолько сухо, веско и размеренно, что твоя аргументация заставляет её зависнуть.",
      },
      {
        tone: "narration",
        text: "Ты указываешь на открытое пространство, на телефон в своей руке и на то, что насильники не стоят посреди улицы с таким скучающим видом.",
      },
      {
        tone: "narration",
        text: "Девочка опускает плечи, хотя взгляд остаётся колючим. Она хмурится, переваривая твои слова.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ладно, дед, убедил. А чё ты тут тогда?",
      },
    ],
    choices: [{ id: "argue_ok_next", text: "Дальше.", next: "result_peace" }],
  },

  result_fight: {
    id: "result_fight",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      {
        speaker: "esteem",
        tone: "skill",
        text: "Гениальный дипломатический ход. Просто браво.",
        requiresFlag: "lied",
      },
      {
        tone: "narration",
        text: "Девушка резко делает шаг назад, её подошва скрежещет по гравию. Взгляд падает на кучу строительного мусора у стены, оставшуюся от ремонта автосервиса.",
      },
      {
        tone: "narration",
        text: "Она молниеносно нагибается, хватает грязный, облупившийся и жутко увесистый кусок ржавой металлической арматуры и с диким, пронзительным воплем замахивается, целясь тебе прямо в голову.",
      },
      {
        speaker: "health",
        tone: "skill",
        text: "Чувак, я этого не переживу! Будем лежать рядом с голубем!",
      },
    ],
    choices: [
      {
        id: "block",
        text: "[Сила] Остановить удар руками.",
        check: {
          skill: "strength",
          difficulty: 5,
          onSuccess: "block_ok",
          onFailure: "miss_str",
        },
      },
      {
        id: "dodge",
        text: "[Ловкость] Увернуться от удара.",
        check: {
          skill: "dexterity",
          difficulty: 5,
          onSuccess: "dodge_ok",
          onFailure: "miss_dex",
        },
      },
      {
        id: "let_hit",
        text: "[Дать панде себя ударить]",
        next: "no_resist",
      },
    ],
  },

  block_ok: {
    id: "block_ok",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — успех." },
      {
        speaker: "warpast",
        tone: "skill",
        text: "Старые армейские рефлексы работают даже сквозь твою бухую башку.",
      },
      {
        tone: "narration",
        text: "Ты делаешь короткий выпад вперёд и намертво перехватываешь её тонкое запястье в воздухе за секунду до удара.",
      },
      {
        tone: "narration",
        text: "Твоя мозолистая, тяжёлая хватка стопорит арматуру в паре сантиметрах от твоего носа.",
      },
      {
        tone: "narration",
        text: "Ты чувствуешь, как дрожит её рука от напряжения.",
      },
      {
        speaker: "warpast",
        tone: "skill",
        text: "Хватка отличная, старик. Физику не обманешь: она весит от силы килограмм сорок пять вместе со своими шипами и ботинками.",
      },
      {
        speaker: "warpast",
        tone: "skill",
        text: "Фиксируй локоть, и она никуда не делась.",
      },
      {
        tone: "narration",
        text: "Ты стоишь как вкопанный - не нападаешь, не насилуешь, свободную руку держишь на виду.",
      },
      {
        tone: "narration",
        text: "Словом, не делаешь ничего, что должно быть принято в обществе насильников.",
      },
      {
        speaker: "Ты",
        tone: "speech",
        text: "Всё?",
      },
      {
        tone: "narration",
        text: "Девочка тяжело и прерывисто дышит, сердито раздувая ноздри. На лице сквозь белый грим проступает румянец.",
      },
      {
        tone: "narration",
        text: "Через пару секунд до неё доходит, что дёргаться против твоей массы бесполезно.",
      },
      {
        tone: "narration",
        text: "Она разжимает пальцы, и ржавое железо с глухим звоном падает на гравий.",
      },
      {
        tone: "narration",
        text: "По правде говоря, ты думал, что она просто завизжит и убежит, а не начнёт драться.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ладно, дед, пусти. Поговорим нормально.",
      },
    ],
    choices: [{ id: "block_next", text: "Поговорить.", next: "result_peace" }],
  },

  dodge_ok: {
    id: "dodge_ok",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      { tone: "check", text: "Проверка ЛОВКОСТИ — успех." },
      {
        tone: "narration",
        text: "Ты делаешь короткий, выверенный шаг в сторону.",
      },
      {
        tone: "narration",
        text: "Кусок ржавого железа со свистом рассекает воздух в паре сантиметров от твоих седых волос.",
      },
      {
        tone: "narration",
        text: "Ты чудом удерживаешь равновесие на скользком гравии, а вот девчонку от инерции неумелого замаха едва не впечатывает лицом в стену.",
      },
      {
        tone: "narration",
        text: "Пытаясь уладить ситуацию, ты быстро вскидываешь ладони вверх.",
      },
      {
        tone: "narration",
        text: "Ты двигаешься, но не нападаешь, не насилуешь и не делаешь ничего, что должно быть принято в обществе насильников.",
      },
      {
        tone: "narration",
        text: "Девчонка упрямо пробует замахнуться снова, сделав нелепый боковой замах. Ты легко уклоняешься, просто отступив назад.",
      },
      {
        tone: "narration",
        text: "Она тяжело дышит, оценивает твою ледяную реакцию и медленно опускает оружие.",
      },
      {
        tone: "narration",
        text: "Махать арматурой для её худых рук — явно более тяжёлое наказание, чем для тебя — уклоняться.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ладно, дед. Поговорим нормально.",
      },
    ],
    choices: [{ id: "dodge_next", text: "Поговорить.", next: "result_peace" }],
  },

  miss_str: {
    id: "miss_str",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      { tone: "check", text: "Проверка СИЛЫ — провал." },
      {
        tone: "narration",
        text: "Ты пытаешься остановить её удар, но девчонка оказывается быстрее. Твои рефлексы уже не те - то ли из-за возраста, то ли из-за алкоголя.",
      },
    ],
    choices: [{ id: "miss_str_next", text: "Дальше.", next: "take_hit" }],
  },

  miss_dex: {
    id: "miss_dex",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      { tone: "check", text: "Проверка ЛОВКОСТИ — провал." },
      {
        tone: "narration",
        text: "Ты пытаешься увернуться, но девчонка оказывается быстрее. Твои рефлексы уже не те - то ли из-за возраста, то ли из-за алкоголя.",
      },
    ],
    choices: [{ id: "miss_dex_next", text: "Дальше.", next: "take_hit" }],
  },

  no_resist: {
    id: "no_resist",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      {
        speaker: "psyche",
        tone: "skill",
        text: "К чёрту. Даже не пытайся дёргаться, просто стой, опусти руки и устало вздыхай.",
      },
    ],
    setFlags: ["gave_up"],
    choices: [{ id: "no_resist_next", text: "Дальше.", next: "take_hit" }],
  },

  take_hit: {
    id: "take_hit",
    image: "/scenes/alley.png",
    location: "Режим боя",
    setFlags: ["got_hit"],
    lines: [
      {
        tone: "narration",
        text: "Глухой, сочный удар арматуры приходится тебе точно по левому плечу. Плотная ткань старой куртки жалобно трещит.",
      },
      {
        speaker: "health",
        tone: "skill",
        text: "Ай-ай-ай! Почему ты ничего не сделал?! Зачем подставился?!",
        requiresFlag: "gave_up",
      },
      {
        tone: "narration",
        text: "Ты падаешь на спину и беспомощно закрываешься от девчонки руками.",
      },
      {
        tone: "narration",
        text: "Не потому, что она сильно ударила, а потому что тебе вдруг показалось, будто это жест дружелюбия.",
      },
      {
        tone: "narration",
        text: "Ты упал как худший в мире каскадёр, а девчонка стоит над тобой и смотрит уже не с презрением, а с сожалением.",
      },
      {
        tone: "narration",
        requiresFlag: "lied",
        text: "Ты пытаешься убедить её, что просто пошутил. Твоя самооценка вряд ли переживёт такой удар.",
      },
      {
        tone: "narration",
        hiddenIfFlag: "lied",
        text: "Ты всеми силами пытаешься убедить её, что не насильник. Твоя самооценка вряд ли переживёт такой удар.",
      },
      {
        tone: "narration",
        text: "Девчонка перехватывает арматуру поудобнее, но бить во второй раз по лежачему и ворчащему человеку у неё явно не поднимается рука.",
      },
      {
        tone: "narration",
        text: "Она застывает в нелепой боевой позе.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        requiresFlag: "lied",
        text: "А нафига тогда сказал, что насильник? С кукухой всё нормально?",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        hiddenIfFlag: "lied",
        text: "А нафига тогда ведёшь себя как насильник? С кукухой всё нормально?",
      },
    ],
    choices: [
      { id: "joke_dumb", text: "Потому что тупой.", next: "joke_after" },
      {
        id: "joke_humor",
        text: "Просто хотел пошутить.",
        requires: ["lied"],
        next: "joke_after",
      },
      {
        id: "joke_stupid",
        text: "Потому что бухой.",
        next: "joke_after",
      },
    ],
  },

  joke_after: {
    id: "joke_after",
    image: "/scenes/alley.png",
    location: "Режим боя",
    lines: [
      {
        tone: "narration",
        text: "Девчонка внимательно изучает твою ворчливую, помятую и абсолютно не угрожающую физиономию, пока ты пытаешься подняться с земли",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        requiresFlag: "lied",
        text: "Шутки у тебя конч просто. Гондон.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        hiddenIfFlag: "lied",
        text: "Социальные навыки у тебя днище, конечно.",
      },
      {
        tone: "narration",
        text: "Она брезгливо бросает арматуру в грязь и демонстративно потирает покрасневшие ладони друг об друга, пытаясь смахнуть ржавчину.",
      },
      {
        speaker: "esteem",
        tone: "skill",
        text: "Справедливое замечание.",
      },
    ],
    choices: [{ id: "joke_next", text: "Дальше.", next: "result_peace" }],
  },

  result_peace: {
    id: "result_peace",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        tone: "narration",
        text: "Девочка прячет руки глубоко в карманы своей безразмерной кофты и подозрительно прищуривает накрашенные глаза.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Чё стоишь тут, торчишь в пять утра у обоссанного гаража? Нам что, одинаковый заказ прилетел?",
      },
      {
        speaker: "intellect",
        tone: "skill",
        text: "Что-то через задницу заказы работают в твоей этой курьерской службе.",
      },
      {
        tone: "narration",
        text: "Девочка упрямо надувает щёки и встаёт в позу супергероя, загораживая собой ржавую панель домофона.",
      },
      {
        tone: "narration",
        text: "Уступать прибыльный заказ она явно не настроена.",
      },
    ],
    choices: [
      {
        id: "support",
        text: "А давай мы просто напишем в техподдержку?",
        next: "support_branch",
      },
      {
        id: "go_away_lose_opt",
        text: "А давай ты просто свалишь и отдашь заказ мне?",
        requires: ["got_hit"],
        next: "go_away_lose",
      },
      {
        id: "go_away_win_opt",
        text: "А давай ты просто свалишь и отдашь заказ мне?",
        hiddenIf: ["got_hit"],
        next: "go_away_win",
      },
    ],
  },

  // Девочка отшивает идею с техподдержкой и всё равно идёт звонить.

  support_branch: {
    id: "support_branch",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "А, может, хрен тебе в рот и ты просто свалишь отсюда? Щас бы бомжара у меня заказ отбирал.",
      },
    ],
    choices: [{ id: "support_next", text: "Дальше.", next: "domofon_call" }],
  },

  // ГГ получил арматурой — девочка не воспринимает его всерьёз.

  go_away_lose: {
    id: "go_away_lose",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Дед, ты только что лежал на земле как сучка! Иди перди к другим гаражам.",
      },
    ],
    choices: [
      { id: "go_away_lose_next", text: "Дальше.", next: "domofon_call" },
    ],
  },

  // Мирный исход или успешная защита — но девочка всё равно дерзит.

  go_away_win: {
    id: "go_away_win",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "А давай ты мне очко лучше полижешь, а?",
      },
    ],
    choices: [
      { id: "go_away_win_next", text: "Дальше.", next: "domofon_call" },
    ],
  },

  // Общая сцена звонка в домофон.

  domofon_call: {
    id: "domofon_call",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        tone: "narration",
        text: "Девчонка решительно отворачивается от тебя, делает шаг к двери и с силой вжимает палец в кнопку вызова.",
      },
      {
        tone: "narration",
        text: "Домофон долго и меланхолично пищит на весь переулок, пока динамик наконец не оживает с тихим, идеально чистым шуршанием.",
      },
      {
        tone: "narration",
        text: "На том конце провода раздаётся женский голос — предельно вежливый и очень аккуратный.",
      },
      { speaker: "Голос из домофона", tone: "speech", text: "Да." },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Привет, тётя. Тут, эт самое, приложуха снова сломалась. Мы тут у двери стоим вдвоём. Я и... ну, какой-то бомж помятый и обрыганный.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Кому из нас заходить?",
      },
      { speaker: "esteem", tone: "skill", text: "Вовсе ты не обрыганный! Но на бомжа смахиваешь, это да." },
      {
        tone: "narration",
        text: "В динамике повисает короткая пауза. Собеседница полностью игнорирует девочку, будто её вообще не волнует количество людей под её дверью.",
      },
      {
        tone: "narration",
        text: "На заднем плане слышен тихий, монотонный гул вентиляторов.",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Заходить не нужно. Мне нужно, чтобы вы сами забрали для меня посылку. Точнее, нашли.",
      },
      {
        speaker: "stubbornness",
        tone: "skill",
        text: "Ну-ка скажи, что ты не бомж обрыганный!",
      },
      {
        tone: "narration",
        text: "Ты вклиниваешься в разговор. Говоришь, что вовсе ты не бомж, и уж тем более не обрыганный.",
      },
      {
        tone: "narration",
        text: "Говоришь, что курьерская служба работает не так — они не ищут заказы, а переносят их из одного места в другое.",
      },
      {
        tone: "narration",
        text: "Изначально курьеры просто доставляли еду, но затем в приложении появилась функция, с помощью которой кто угодно мог оплатить доставку своего товара из одной точки в другую.",
      },
      {
        speaker: "intellect",
        tone: "skill",
        text: "Наркоманы завизжали от радости.",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Мне нужен переходник.",
      },
      {
        speaker: "psyche",
        tone: "skill",
        text: "Она вообще не слушала то, что ты сказал, да?",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Нужен переходник с круглого штыревого разъёма Амфенол тридцать восемь три девятки на Аринк четыреста двадцать девять.",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Повторяю: Амфенол тридцать восемь три девятки на Аринк четыреста двадцать девять.",
      },
      {
        speaker: "intellect",
        tone: "skill",
        condition: { skill: "intellect", min: 2 },
        passiveCheck: { skill: "intellect", need: 2 },
        text: "Ты знаешь эти цифры. Это интерфейсы обмена данными между бортовыми компьютерами.",
      },
      {
        speaker: "intellect",
        tone: "skill",
        condition: { skill: "intellect", min: 2 },
        passiveCheck: { skill: "intellect", need: 2 },
        text: "Такое барахло используется только в самолётах или на ремонтных базах в аэропорту.",
      },
      {
        speaker: "Ты",
        tone: "speech",
        condition: { skill: "intellect", min: 2 },
        text: "Ещё раз. Наша задача — взять готовую коробку у вас и отвезти её в другое место.",
      },
      {
        speaker: "Ты",
        tone: "speech",
        condition: { skill: "intellect", min: 2 },
        text: "Если коробки нет, вы могли бы просто заказать себе доставку Аринка из специализированного магазина.",
      },
      {
        speaker: "intellect",
        tone: "skill",
        text: "Амфенол? Аринк? Это что, лекарства от кашля?",
        condition: { skill: "intellect", max: 1 },
        passiveCheck: { skill: "intellect", need: 2 },
      },
      {
        speaker: "Ты",
        tone: "speech",
        condition: { skill: "intellect", max: 1 },
        text: "Ещё раз. Наша задача — взять готовую коробку у вас и отвезти её в другое место.",
      },
      {
        speaker: "Ты",
        tone: "speech",
        condition: { skill: "intellect", max: 1 },
        text: "Если коробки нет, вы могли бы просто заказать себе доставку этого вашего непонятно-чего из специализированного склада по производству непонятно-чего.",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Мне нужно быстро. Нужно сейчас. В магазинах такое не продаётся. Я вам заплачу. Обоим. Смотрите.",
      },
      {
        tone: "narration",
        text: "В ту же секунду у тебя в кармане весело и громко тренькает телефон.",
      },
      {
        tone: "narration",
        text: "Ты достаёшь его, пытаешься сфокусировать взгляд на экране и видишь сообщение от банка о прямом переводе.",
      },
      {
        tone: "narration",
        text: "То же самое делает и девчонка.",
      },
      {
        speaker: "luck",
        tone: "skill",
        text: "Божечки-кошечки.",
      },
      {
        speaker: "luck",
        tone: "skill",
        text: "Это много денег. Просто так. За то, что мы постояли у дверей автосервиса и послушали странную женщину.",
      },
      {
        tone: "narration",
        text: "От увиденной цифры остатки похмелья моментально испаряются.",
      },
      {
        tone: "narration",
        text: "Это всего лишь аванс, но одну эту сумму ты бы зарабатывал неделю.",
      },
      {
        tone: "narration",
        text: "Ты медленно переводишь взгляд на девчонку.",
      },
      {
        tone: "narration",
        text: "Она стоит с открытым ртом, а её смартфон дрожит в бледных пальцах так сильно, будто это не телефон, а отбойный молоток.",
      },
      {
        tone: "narration",
        text: "Под слоем тёмных теней её глаза округлились до размеров чайных блюдец.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Так. Либо нас сейчас арестуют за соучастие в чём-то очень незаконном, либо это лучший день в моей жизни.",
      },
      {
        speaker: "Голос из домофона",
        tone: "speech",
        text: "Амфенол тридцать восемь три девятки на Аринк четыреста двадцать девять. Достаньте. До захода солнца. Достаньте.",
      },
      {
        tone: "narration",
        text: "Динамик отключается с сухим, коротким щелчком, оставляя после себя лишь ровное, едва слышное шипение пустой линии.",
      },
      {
        tone: "narration",
        text: "В переулке снова воцаряется тишина, но теперь она ощущается по-другому.",
      },
      {
        tone: "narration",
        text: "Тяжёлая, наэлектризованная внезапным осознанием того, что на экране твоего потрескавшегося смартфона только что отобразилась сумма, способная переписать твоё ближайшее будущее.",
      },
      {
        tone: "narration",
        text: "Пять утра, зябкий утренний туман и два случайных человека, застрявших у ободранных ворот автосервиса.",
      },
      { speaker: "Девочка", tone: "speech", text: "Пу-пу-пу, ёпта..." },
      {
        tone: "narration",
        text: "Ты медленно переводишь взгляд на девчонку.",
      },
      {
        tone: "narration",
        text: "Её пальцы судорожно вцепились в края безразмерной кофты, лицо под толстым слоем белого грима кажется бледнее обычного, а глаза-блюдца лихорадочно сканируют твою помятую фигуру.",
      },
      {
        speaker: "observation",
        tone: "skill",
        text: "Смотри на неё. Я прям слышу, как скрипит её мозг. С одной стороны — шальные, упавшие из ниоткуда деньги, с другой — непредсказуемый, пахнущий вчерашним перегаром мужик, который запросто может отобрать её долю, как только вы сдадите деталь.",
      },
    ],
    choices: [
      { id: "team_panda", text: "Что, панда, идём?", next: "team_panda" },
      {
        id: "team_unite",
        text: "Раз мы уже выяснили, что я не насильник, то предлагаю объединить усилия.",
        next: "team_unite",
      },
      {
        id: "pupupu_1",
        text: "Пу-пу-пу...",
        hiddenIf: ["pp1"],
        setFlags: ["pp1"],
        next: "pupupu_echo",
      },
      {
        id: "pupupu_2",
        text: "Пу-пу-пу...",
        requires: ["pp1"],
        hiddenIf: ["pp2"],
        setFlags: ["pp2"],
        next: "pupupu_echo",
      },
      {
        id: "pupupu_3",
        text: "Пу-пу-пу...",
        requires: ["pp2"],
        hiddenIf: ["pp3"],
        setFlags: ["pp3"],
        next: "pupupu_dumb",
      },
    ],
  },

  // Повторный показ трёх вариантов (петля «Пу-пу-пу»), без повтора вступления.

  partner_choice: {
    id: "partner_choice",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [],
    choices: [
      { id: "team_panda", text: "Что, панда, идём?", next: "team_panda" },
      {
        id: "team_unite",
        text: "Раз мы уже выяснили, что я не насильник, то предлагаю объединить усилия.",
        next: "team_unite",
      },
      {
        id: "pupupu_1",
        text: "Пу-пу-пу...",
        hiddenIf: ["pp1"],
        setFlags: ["pp1"],
        next: "pupupu_echo",
      },
      {
        id: "pupupu_2",
        text: "Пу-пу-пу...",
        requires: ["pp1"],
        hiddenIf: ["pp2"],
        setFlags: ["pp2"],
        next: "pupupu_echo",
      },
      {
        id: "pupupu_3",
        text: "Пу-пу-пу...",
        requires: ["pp2"],
        hiddenIf: ["pp3"],
        setFlags: ["pp3"],
        next: "pupupu_dumb",
      },
    ],
  },

  pupupu_echo: {
    id: "pupupu_echo",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [{ speaker: "Девочка", tone: "speech", text: "Пу-пу-пу..." }],
    choices: [
      { id: "pupupu_echo_back", text: "Дальше.", next: "partner_choice" },
    ],
  },

  pupupu_dumb: {
    id: "pupupu_dumb",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [{ speaker: "Девочка", tone: "speech", text: "Ты дурак?" }],
    choices: [{ id: "pupupu_back", text: "Дальше.", next: "partner_choice" }],
  },

  team_panda: {
    id: "team_panda",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Какая я тебе в жопу панда, дед? Мой лук — шедевр пост-модернизма!",
      },
    ],
    choices: [{ id: "panda_next", text: "Дальше.", next: "agree_go" }],
  },

  team_unite: {
    id: "team_unite",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Я офигенно не в восторге от такой перспективы, но хрен с ним.",
      },
    ],
    choices: [{ id: "unite_next", text: "Дальше.", next: "agree_go" }],
  },

  // Договорились ехать; в конце — петля «нелепых оправданий» за машину.

  agree_go: {
    id: "agree_go",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        tone: "narration",
        text: "Диалог не клеится. Слова летят неохотно, но общая цель — и этот внезапный аванс — связывают вас крепче любого контракта.",
      },
      {
        tone: "narration",
        text: "Логика подсказывает, что нужно объединять усилия, но каждый из вас держит дистанцию, готовый в любой момент дать дёру.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Ладно, дед, пошли. У меня есть один дебик с ремонтной базы, тыбит всякую херь со складов. Авось у него этот переходник есть.",
      },
      {
        tone: "narration",
        text: "Ты говоришь девчонке, что у тебя тоже есть свой человек — старый армейский товарищ, которого ты не видел уже много лет, но помнишь, что он годами стаскивал в свой гараж списанное военное и техническое барахло со всей округи.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Пофиг. Берём такси и едем куда хочешь. Я снова топать не хочу.",
      },
      {
        tone: "narration",
        text: "Она брезгливо кивает на свои тяжёлые ботинки с высокой подошвой.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Самокат сдох ещё на главном проспекте. Я манала себе новые мазоли натирать.",
      },
      {
        tone: "narration",
        text: 'Ты молча киваешь в сторону выхода из тупика, где у обочины сиротливо дожидается твоя машина. Девочка смотрит на тебя с недоумением. "Ты серьёзно?" — спрашивает она немым взглядом.',
      },
    ],
    choices: [
      {
        id: "excuse_1",
        text: "Нелепое оправдание №1",
        setFlags: ["excuse_used", "ex1"],
        hiddenIf: ["ex1"],
        next: "excuse_1",
      },
      {
        id: "excuse_2",
        text: "Нелепое оправдание №2",
        setFlags: ["excuse_used", "ex2"],
        hiddenIf: ["ex2"],
        next: "excuse_2",
      },
      {
        id: "excuse_3",
        text: "Нелепое оправдание №3",
        setFlags: ["excuse_used", "ex3"],
        hiddenIf: ["ex3"],
        next: "excuse_3",
      },
      {
        id: "excuse_4",
        text: "Нелепое оправдание №4",
        requires: ["excuse_used"],
        next: "excuse_4",
      },
    ],
  },

  // Повторный показ оправданий (петля), без повтора вступления.

  excuses_choice: {
    id: "excuses_choice",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [],
    choices: [
      {
        id: "excuse_1",
        text: "Нелепое оправдание №1",
        setFlags: ["excuse_used", "ex1"],
        hiddenIf: ["ex1"],
        next: "excuse_1",
      },
      {
        id: "excuse_2",
        text: "Нелепое оправдание №2",
        setFlags: ["excuse_used", "ex2"],
        hiddenIf: ["ex2"],
        next: "excuse_2",
      },
      {
        id: "excuse_3",
        text: "Нелепое оправдание №3",
        setFlags: ["excuse_used", "ex3"],
        hiddenIf: ["ex3"],
        next: "excuse_3",
      },
      {
        id: "excuse_4",
        text: "Нелепое оправдание №4",
        requires: ["excuse_used"],
        next: "excuse_4",
      },
    ],
  },

  excuse_1: {
    id: "excuse_1",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Ты",
        tone: "speech",
        text: "На дорогах в это время ни души, да и полиция в такую глушь не суётся.",
      },
    ],
    choices: [{ id: "excuse_1_back", text: "Дальше.", next: "excuses_choice" }],
  },

  excuse_2: {
    id: "excuse_2",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Ты",
        tone: "speech",
        text: "Сама развалюха физически не способна разогнаться до скорости, на которой можно совершить аварию.",
      },
    ],
    choices: [{ id: "excuse_2_back", text: "Дальше.", next: "excuses_choice" }],
  },

  excuse_3: {
    id: "excuse_3",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Ты",
        tone: "speech",
        text: "Не такой уж я и пьяный. Количество алкоголя в крови у меня, кажется, в допустимой норме.",
      },
    ],
    choices: [{ id: "excuse_3_back", text: "Дальше.", next: "excuses_choice" }],
  },

  excuse_4: {
    id: "excuse_4",
    image: "/scenes/alley.png",
    location: "У домофона",
    lines: [
      {
        speaker: "Ты",
        tone: "speech",
        text: "...и вообще, это скорее недвижимость на колёсах, чем транспортное средство. Всё? Теперь идём?",
      },
    ],
    choices: [{ id: "excuse_4_next", text: "Продолжить", next: "car_scene" }],
  },

  // В салоне: приступ кашля, девочка понимает, что ГГ умирает.

  car_scene: {
    id: "car_scene",
    image: "/scenes/alley.png",
    location: "В машине",
    lines: [
      {
        speaker: "esteem",
        tone: "skill",
        text: "Я свернусь калачиком и умру, ладно?",
      },
      {
        tone: "narration",
        text: "Ворча под нос дежурные подростковые проклятия, она всё же идёт следом, сохраняя дистанцию в пару шагов.",
      },
      {
        tone: "narration",
        text: "Вы садитесь в салон. Внутри пахнет старой обивкой, прошлогодним освежителем-ёлочкой и сыростью.",
      },
      {
        tone: "narration",
        text: "Железная дверь захлопывается с тяжёлым, жестяным стуком, отрезая вас от внешнего мира.",
      },
      {
        speaker: "health",
        tone: "skill",
        text: "В лёгких словно провернули пригоршню битого стекла. Воздуха нет. Паника.",
        condition: { skill: "health", max: 1 },
        passiveCheck: { skill: "health", need: 2 },
      },
      {
        speaker: "health",
        tone: "skill",
        text: "В лёгких словно провернули пригоршню битого стекла. Воздуха нет. Без паники. Дыши глубоко. Ртом. Схаркивай. Мы это уже проходили.",
        condition: { skill: "health", min: 2 },
        passiveCheck: { skill: "health", need: 2 },
      },
      {
        tone: "narration",
        text: "Тебя скручивает так резко, что ты едва не бьёшься лбом о рулевое колесо.",
      },
      {
        tone: "narration",
        text: "Дикий, сухой, раздирающий трахею кашель взрывается внутри замкнутого пространства машины пулемётной очередью.",
      },
      {
        tone: "narration",
        text: "Пальцы намертво соскальзывают с ключа зажигания и судорожно вцепляются в обод руля, ладонью ты пытаешься зажать рот, но этот хрип невозможно остановить.",
      },
      {
        tone: "narration",
        text: "Лицо мгновенно наливается багровой краснотой, перед глазами полыхают тёмные вспышки.",
      },
      {
        tone: "narration",
        text: "Ты знаешь, что это не просто кашель курильщика или похмельный спазм.",
      },
      {
        tone: "narration",
        text: "Это глубокий, системный сбой изношенного организма, который отсчитывает твои последние дни.",
      },
      {
        speaker: "Девочка",
        tone: "speech",
        text: "Вот только не говори, что ты сраный туберкулёзник.",
      },
      {
        tone: "narration",
        text: "Судорога отпускает тебя, и тишина становится удушающей. Ты тяжело, со свистом ловишь воздух, откинувшись на рваный подголовник.",
      },
      {
        tone: "narration",
        text: "Машина не заведена, фары не горят.",
      },
      {
        tone: "narration",
        text: "Девчонка продолжает сверлить тебя злым, подозрительным взглядом, демонстративно натянув ткань кофты до самого носа, будто это защитная маска.",
      },
      {
        tone: "narration",
        text: "Она всё ещё ворчит про санитарные нормы и твою безответственность, но сквозь эту подростковую злость уже проглядывает тяжёлое, интуитивное понимание того, что ты не просто пьяный старик с простудой. Ты умираешь.",
      },
    ],
    choices: [
      {
        id: "route_buddy",
        text: "Едем к моему товарищу.",
        setFlags: ["route_buddy"],
        next: "memory_storm",
      },
      {
        id: "route_acq",
        text: "Едем к твоему знакомому.",
        setFlags: ["route_acq"],
        next: "memory_storm",
      },
    ],
  },
};
