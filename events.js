// 東京ドッグイベントカレンダー 2026 - イベントデータ
// date: 開催初日 (未確定の場合は見込み日 + day_tbd: true)
// links: 引用元 (type: official / instagram / x / web)
const EVENTS = [
  // ========== 今後開催予定 ==========
  {
    name: "ドッグシェルターanifare お台場 週末譲渡会",
    date: "2026-07-11",
    date_text: "毎週末開催(土・日)",
    location: "アクアシティお台場 3F(港区台場)",
    description: "商業施設内の常設ドッグシェルターで毎週末開催される保護犬譲渡会。お買い物ついでに保護犬と出会える都内では珍しいスタイル。参加わんこはInstagramで随時紹介。",
    links: [
      { url: "https://anifare.jp/shelter-odaiba/", type: "official" },
      { url: "https://www.instagram.com/anifare_odaiba/", type: "instagram" }
    ],
    confirmed: true,
    recurring: true
  },
  {
    name: "ランコントレ・ミグノン 犬猫譲渡会",
    date: "2026-07-12",
    date_text: "毎月第2日曜・第4土曜開催",
    location: "ミグノンシェルター周辺(渋谷区・代々木八幡エリア)",
    description: "東京都動物愛護相談センターから犬猫を引き取るNPO法人ランコントレ・ミグノンの定例譲渡会。保護犬・保護猫と直接ふれあえるアットホームな会。",
    links: [
      { url: "https://rencontrer-mignon.org/", type: "official" }
    ],
    confirmed: true,
    recurring: true
  },
  {
    name: "いぬ助け 定例保護犬譲渡会",
    date: "2026-07-12",
    date_text: "毎月第2日曜開催(会場は毎回告知)",
    location: "葛飾区内の区立・都立公園ほか(葛飾区)",
    description: "保護犬団体「いぬ助け」が毎月第2日曜に開催する屋外の小さな譲渡会。当日の会場は公式サイトで告知されます。",
    links: [
      { url: "https://www.inudasuke.com/%E8%AD%B2%E6%B8%A1%E4%BC%9A%E9%96%8B%E5%82%AC%E4%BA%88%E5%AE%9A", type: "official" }
    ],
    confirmed: true,
    recurring: true
  },
  {
    name: "有明ドッグフェスティバル 2026(ARIAKE Wanko Night)",
    date: "2026-07-18",
    date_end: "2026-07-19",
    date_text: "2026年7月18日(土)・19日(日) 15:00〜21:00",
    location: "livedoor URBAN SPORTS PARK 有明アーバンスポーツパーク(江東区有明)",
    description: "肉球にやさしい夕方スタートの夏祭り型ナイトドッグフェス。ナイトドッグランやわんこ縁日、ナイトマーケット、フォトスポットが楽しめる入場無料イベント。",
    links: [
      { url: "https://wannaw.jp/ariake/", type: "official" },
      { url: "https://www.instagram.com/hot_dog_town/", type: "instagram" }
    ],
    confirmed: true
  },
  {
    name: "Lian Marche 〜SUMMER FESTA〜",
    date: "2026-07-18",
    date_end: "2026-07-19",
    date_text: "2026年7月18日(土)・19日(日) 10:00〜16:00",
    location: "大井町駅前広場・阪急前(品川区)",
    description: "わんちゃんも人も楽しめる駅前の夏マルシェ。犬のおやつ・ウェア・ハンドメイド作家ブースやキッチンカーが並び、18日限定で特設ドッグランも登場。Instagramで告知される小規模イベント。",
    links: [
      { url: "https://lp2.wanpass.me/3871a577fa1d80139b3bf088368f9bff", type: "web" },
      { url: "https://www.instagram.com/lien_25marche/", type: "instagram" }
    ],
    confirmed: true
  },
  {
    name: "anifare 出張保護犬譲渡会 in ジョイフル本田瑞穂店",
    date: "2026-07-19",
    date_text: "2026年7月19日(日) 11:00〜17:00",
    location: "ジョイフル本田 瑞穂店 3Fイベントスペース(西多摩郡瑞穂町)",
    description: "獣医師監修の保護犬団体anifareによる出張譲渡会。約25〜30頭の保護犬が参加予定で、予約不要でふれあいながら里親を検討できます。",
    links: [
      { url: "https://anifare.jp/notice/683519/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "TOBU Doggy Doggy Train 第2弾(愛犬と行く日光の夏旅)",
    date: "2026-07-25",
    date_end: "2026-07-26",
    date_text: "2026年7月25日(土)〜26日(日) 1泊2日",
    location: "東武浅草駅 発着(台東区)→ 日光方面",
    description: "愛犬をケージに入れず座席で一緒に過ごせる東武鉄道の貸切列車ツアー第2弾。スカイツリートレインで浅草から日光・東武ワールドスクウェアを巡ります。",
    links: [
      { url: "https://odekake-wanko-bu.com/tobudoggydoggyrain_2/", type: "web" }
    ],
    confirmed: true
  },
  {
    name: "すまいるフェス2026 in 平和島",
    date: "2026-07-26",
    date_text: "2026年7月26日(日) 10:30〜16:30",
    location: "東京流通センター 第二展示場Eホール(大田区平和島)",
    description: "12団体・100頭以上が参加する保護犬・保護猫の大規模譲渡会。獣医師のトークショーやグッズ販売、キッチンカーも揃う冷房完備・入場無料の屋内イベント。",
    links: [
      { url: "https://smile-fes.jp/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "いぬ助け 保護犬譲渡会(錦糸町)",
    date: "2026-07-26",
    date_text: "2026年7月26日(日)",
    location: "専門学校日本動物21(墨田区・錦糸町駅近く)",
    description: "保護犬団体「いぬ助け」の定期譲渡会。錦糸町駅近くの動物系専門学校を会場に、保護犬たちと直接ふれあいながら家族探しが行われます。",
    links: [
      { url: "https://www.inudasuke.com/%E8%AD%B2%E6%B8%A1%E4%BC%9A%E9%96%8B%E5%82%AC%E4%BA%88%E5%AE%9A", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "わんダフルネイチャーヴィレッジ ドッグラン初心者講習",
    date: "2026-08-23",
    date_text: "2026年8月23日(日) 11:00〜15:45",
    location: "わんダフルネイチャーヴィレッジ(あきる野市・東京サマーランド隣接)",
    description: "愛犬同伴アウトドア施設で開催されるドッグランデビュー向けの講習イベント。ドッグランやハイキングコースなど施設全体を愛犬と楽しめます。",
    links: [
      { url: "https://www.wnv.tokyo/event", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "東京わんわん夏まつり2026",
    date: "2026-09-12",
    date_end: "2026-09-13",
    date_text: "2026年9月12日(土)・13日(日)",
    location: "幕張メッセ 展示ホール9(千葉市 ※東京近郊)",
    description: "わんちゃんのおやつ・服・グッズなど2日間合計約200店舗が集まる屋内大型ドッグイベント。愛犬同伴OK。",
    links: [
      { url: "https://www.wanwan-event.com/event-list", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "どうぶつ愛護フェスティバル(動物愛護週間中央行事)",
    date: "2026-09-23",
    date_text: "2026年9月下旬見込み(動物愛護週間 9/20〜26・2026年詳細未発表)",
    location: "上野恩賜公園ほか(台東区)※例年会場",
    description: "環境省・東京都などが動物愛護週間に合わせて毎年開催する中央行事。例年、上野公園でパレードやふれあいコーナー、しつけ教室などが行われます。",
    links: [
      { url: "https://www.doubutsuaigo.net/fes.html", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "駒沢わんこ祭り 2026",
    date: "2026-10-17",
    date_end: "2026-10-18",
    date_text: "2026年10月中旬見込み(2025年は10/18・19開催・2026年日程未発表)",
    location: "駒沢オリンピック公園 中央広場(世田谷区)",
    description: "代々木わんわんカーニバルの姉妹イベントとして続く秋恒例の大型ドッグイベント。訓練実演やアジリティ体験、ドッグマルシェが人気で入場無料。",
    links: [
      { url: "https://wanwancarnival.com/komazawa/", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "パンダバシ わんわんハロウィン",
    date: "2026-10-24",
    date_text: "2026年10月下旬見込み(2025年開催実績・2026年日程未発表)",
    location: "JR上野駅 入谷改札外 パンダ橋(台東区)",
    description: "上野駅直結のパンダ橋に芝生エリアが登場するわんこのハロウィンイベント。仮装フォトコンテストやドッグダンスショー、約30ブースのマルシェが楽しめます。",
    links: [
      { url: "https://ueno.or.jp/event/%E3%83%91%E3%83%B3%E3%83%80%E3%83%90%E3%82%B7-%E3%82%8F%E3%82%93%E3%82%8F%E3%82%93%E3%83%8F%E3%83%AD%E3%82%A6%E3%82%A3%E3%83%B3/", type: "web" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "第8回 KIBAワンニャンHAPPYフェス",
    date: "2026-10-25",
    date_text: "2026年10月25日(日) 10:00〜16:00",
    location: "木場公園 ドッグラン前ふれあい広場(江東区)",
    description: "木場公園で春秋の年2回開催される犬猫イベント。小型犬用・中大型犬用の特設ドッグラン、グルメやハンドメイド雑貨のマルシェ、獣医師サポートブースも。入場無料。",
    links: [
      { url: "https://kiba1122happyfes.com/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "DOG Wanderland ARIAKE Vol.4",
    date: "2026-10-31",
    date_end: "2026-11-01",
    date_text: "2026年10月31日(土)・11月1日(日)",
    location: "livedoor URBAN SPORTS PARK 有明アーバンスポーツパーク(江東区有明)",
    description: "有明の野外ドッグフェス秋開催回。ドッグランやアジリティ体験、マルシェなどを愛犬と一緒に楽しめます。",
    links: [
      { url: "https://hotdogtown.jp/event/dog-wanderland-ariake", type: "official" },
      { url: "https://www.instagram.com/hot_dog_town/", type: "instagram" }
    ],
    confirmed: true
  },
  {
    name: "2026動物感謝デー in JAPAN “World Veterinary Day”",
    date: "2026-11-14",
    date_text: "2026年11月14日(土)(会場未発表・2025年は上野公園)",
    location: "会場未定(2025年は上野恩賜公園・台東区)",
    description: "日本獣医師会主催のペット同伴OK参加型イベント。獣医師の活動紹介や動物とのふれあい、各種ブース出展が行われる毎年恒例の行事。",
    links: [
      { url: "https://jvma-vet.jp/topics/topic_view.php?rid=6508", type: "official" }
    ],
    confirmed: false
  },
  {
    name: "ツナヨシドッグフェスティバル 2026 AUTUMN",
    date: "2026-11-14",
    date_end: "2026-11-15",
    date_text: "2026年11月中旬見込み(2025年秋は11/15・16開催・2026年秋日程未発表)",
    location: "中野四季の森公園 イベントエリア・芝生エリア(中野区)",
    description: "徳川綱吉公にちなんだ愛犬同伴ドッグイベントの秋開催回。中野駅徒歩5分の公園にドッググッズマーケットや体験コンテンツが集まります。",
    links: [
      { url: "https://tsunayoshi-dogfes.com/", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "チワワEXPO 2026 AUTUMN meets イーノの森Dog Garden",
    date: "2026-11-22",
    date_text: "2026年11月22日(日)",
    location: "イーノの森 Dog Garden(江東区・夢の島)",
    description: "都内最大級ドッグラン「イーノの森」で開催されるチワワ好きのための犬種別オフ会。チワワグッズマーケット、最速を競うD-1グランプリ、ご長寿表彰、撮影会など盛りだくさん。",
    links: [
      { url: "https://chihuahua-expo.com/event/2026-11-22/", type: "official" },
      { url: "https://www.instagram.com/chihuahuaexpo/", type: "instagram" }
    ],
    confirmed: true
  },
  {
    name: "ジャパンわんこフェスタ 2026 秋 in お台場",
    date: "2026-11-22",
    date_text: "2026年11月下旬見込み(2025年秋は11/22〜24開催・2026年秋日程未発表)",
    location: "お台場セントラル広場・プロムナード(江東区青海)",
    description: "FLAFFY主催・国内最大級の野外ドッグフェスの秋開催回。2025年秋は過去最大の約180店舗が出店。犬種別オフ会やわんわん抽選会も名物。",
    links: [
      { url: "https://japan-wanko-festa.com/", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "SippoFesta(しっぽフェスタ)2026 冬",
    date: "2026-12-15",
    date_text: "2026年12月中旬〜見込み(2025年冬は12/15〜1/15開催・2026年冬日程未発表)",
    location: "国営昭和記念公園 ドッグラン(立川市)",
    description: "犬の殺処分ゼロを願って続く多摩地域最大級の犬イベントシリーズの冬開催回。昭和記念公園のドッグランを舞台に愛犬と楽しめる企画が行われます。",
    links: [
      { url: "https://sippofesta.com/", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },
  {
    name: "東京わんわんクリスマス 2026",
    date: "2026-12-19",
    date_end: "2026-12-20",
    date_text: "2026年12月中〜下旬見込み(2025年は12/20・21開催・2026年日程未発表)",
    location: "中野四季の森公園 イベントエリア(中野区)",
    description: "愛犬と楽しむクリスマスマーケット。犬用おやつ・フード・服・グッズの店舗が2日間で約80店集結。保護犬・保護猫活動の支援も行われる入場無料イベント。",
    links: [
      { url: "https://www.nakano-shikinomoripark.jp/event/738/", type: "official" }
    ],
    confirmed: false,
    day_tbd: true
  },

  // ========== 2026年上半期に開催済み(来年の参考に) ==========
  {
    name: "ジャパンわんこエキスポ2026 in 駒沢公園",
    date: "2026-03-20",
    date_end: "2026-03-22",
    date_text: "2026年3月20日(金・祝)〜22日(日)",
    location: "駒沢オリンピック公園 中央広場(世田谷区)",
    description: "FLAFFY主催、約180店舗のマルシェや特設ドッグラン、犬種別オフ会が揃う国内最大級の野外ドッグフェス。3日間で5〜7万人規模。",
    links: [
      { url: "https://japan-wanko-festa.com/wanko-expo", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "JKC サクラ・アニュアル・ショー2026(FCI公認ドッグショー)",
    date: "2026-03-21",
    date_end: "2026-03-22",
    date_text: "2026年3月21日(土)・22日(日)",
    location: "東京ビッグサイト 東5・6ホール(江東区)",
    description: "ジャパンケネルクラブ主催、延べ130犬種・約2,000頭が出場する日本最大級のドッグショー。トリミング競技会やショッピングモールも併設。",
    links: [
      { url: "https://www.jkc.or.jp/events/dogshow/sakura-annual-show/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "第15回 インターペット東京 2026",
    date: "2026-04-02",
    date_end: "2026-04-05",
    date_text: "2026年4月2日(木)〜5日(日) ※一般公開は3日(金)〜",
    location: "東京ビッグサイト(江東区)",
    description: "「人とペットの豊かな暮らしフェア」をテーマにした日本最大級のペットイベント。600社以上が出展し、ペット同伴で入場できます。",
    links: [
      { url: "https://interpets.jp.messefrankfurt.com/tokyo/en.html", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "代々木公園わんわんカーニバル2026",
    date: "2026-04-10",
    date_end: "2026-04-12",
    date_text: "2026年4月10日(金)〜12日(日)",
    location: "代々木公園(渋谷区)",
    description: "年1回開催・都心最大級の入場無料ドッグイベント。クイズ大会やマテ王選手権、ドッグカフェ、愛犬撮影コーナー、物販エリアなどが充実。",
    links: [
      { url: "https://wanwancarnival.com/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "DOG Wanderland ARIAKE 2026 Spring(Vol.3)",
    date: "2026-04-18",
    date_end: "2026-04-19",
    date_text: "2026年4月18日(土)・19日(日)",
    location: "livedoor URBAN SPORTS PARK 有明アーバンスポーツパーク(江東区)",
    description: "有明の新スポーツ施設で開催された入場無料の野外ドッグフェス。ドッグランやアジリティ体験、40店舗以上のマルシェ。",
    links: [
      { url: "https://hotdogtown.jp/event/dog-wanderland-ariake", type: "official" },
      { url: "https://www.instagram.com/hot_dog_town/", type: "instagram" }
    ],
    confirmed: true
  },
  {
    name: "SippoFesta(しっぽフェスタ)2026 in 国営昭和記念公園",
    date: "2026-05-23",
    date_end: "2026-05-24",
    date_text: "2026年5月23日(土)・24日(日)",
    location: "国営昭和記念公園 ゆめひろば(立川市)",
    description: "多摩地域最大級のドッグイベント。しつけ教室やタイムレース、企業ブースが多数出展。入場無料。",
    links: [
      { url: "https://sippofesta.com/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "第7回 KIBAワンニャンHAPPYフェス",
    date: "2026-05-31",
    date_text: "2026年5月31日(日)",
    location: "木場公園 ドッグラン前ふれあい広場(江東区)",
    description: "木場公園のドッグラン前で開催された犬猫イベント。フード・雑貨マルシェや獣医師サポートブースが並びました。",
    links: [
      { url: "https://kiba1122happyfes.com/", type: "official" }
    ],
    confirmed: true
  },
  {
    name: "ジャパンわんこフェスタ2026 in お台場",
    date: "2026-06-12",
    date_end: "2026-06-14",
    date_text: "2026年6月12日(金)〜14日(日)",
    location: "お台場セントラル広場・プロムナード(江東区青海)",
    description: "約10万人が来場する国内最大級の野外ドッグフェス(第4回)。約180店舗のマルシェ、犬種別オフ会、わんわん抽選会、ステージなど。",
    links: [
      { url: "https://japan-wanko-festa.com/", type: "official" }
    ],
    confirmed: true
  }
];
