export type CharacterType = 'kiyomasa' | 'amakusa' | 'musashi' | 'garasha' | 'soseki' | 'shibasaburo';

export type Question = {
  id: number;
  text: string;
  answers: {
    text: string;
    scores: Partial<Record<CharacterType, number>>;
  }[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: '友達との旅行。プランを立てるなら？',
    answers: [
      { text: '事前にGoogleマップとSNSを駆使して、完璧なタイムスケジュールを組む。', scores: { kiyomasa: 3 } },
      { text: '「とりあえず集合！」で、その場のノリと勢いで行き先を決める。', scores: { amakusa: 2 } },
      { text: '一人だけ別行動の時間も確保して、自分の「好き」を深掘りしたい。', scores: { musashi: 3 } },
      { text: '最新の旅行系アプリやガジェットを使いこなし、スマートに旅したい。', scores: { amakusa: 1, garasha: 2, shibasaburo: 2 } },
    ],
  },
  {
    id: 2,
    text: '金曜の夜、何して過ごす？',
    answers: [
      { text: '予約したちょっと良い店で、美味しいものをじっくり味わう。', scores: { kiyomasa: 3, garasha: 2, soseki: 2 } },
      { text: '大勢の仲間と集まって、朝までワイワイ騒ぎたい！', scores: { amakusa: 2, garasha: 1 } },
      { text: '家で映画を観たり、ゲームをしたり…自分の世界に没頭する。', scores: { musashi: 3, soseki: 2 } },
      { text: '気になっていたバーで、飲んだことのない一杯に挑戦してみる。', scores: { soseki: 2, shibasaburo: 3 } },
    ],
  },
  {
    id: 3,
    text: '最高の休日の過ごし方は？',
    answers: [
      { text: '普段は行かないような、格式あるレストランで食事をする。', scores: { kiyomasa: 3, garasha: 2 } },
      { text: '仲間たちと、BBQやホームパーティーで盛り上がる。', scores: { amakusa: 2, soseki: 2 } },
      { text: '誰にも邪魔されず、一人で静かに趣味の時間を楽しむ。', scores: { musashi: 3, soseki: 1 } },
      { text: '話題のスポットや、新しいお店に出かけて刺激を受ける。', scores: { amakusa: 2, shibasaburo: 3 } },
    ],
  },
  {
    id: 4,
    text: 'あなたのスマホのホーム画面は？',
    answers: [
      { text: 'アプリがフォルダ分けで完璧に整理整頓されている。', scores: { kiyomasa: 3 } },
      { text: '好きなアーティストや、友達との思い出の写真。', scores: { amakusa: 2, garasha: 2 } },
      { text: '好きなアートや、美しい風景の写真。', scores: { musashi: 3, soseki: 2 } },
      { text: 'シンプルで機能的な、デフォルトに近い画面。', scores: { soseki: 2, shibasaburo: 3 } },
    ],
  },
  {
    id: 5,
    text: '休日、リフレッシュするために出かけるならどこ？',
    answers: [
      { text: '歴史を感じる街並みや、伝統的なお祭り。', scores: { kiyomasa: 2, soseki: 2, shibasaburo: 3 } },
      { text: 'みんなで盛り上がれる、音楽フェスやスポーツイベント。', scores: { amakusa: 2 } },
      { text: '人が少ない、静かな自然の中。', scores: { musashi: 3 } },
      { text: '最新のアートやデザインに触れられる、美術館や展示会。', scores: { garasha: 3, soseki: 2, shibasaburo: 3 } },
    ],
  },
  {
    id: 6,
    text: '旅先で一番ワクワクするのは、どんな時？',
    answers: [
      { text: 'ガイドブックに載っていない、自分だけの絶景スポットを見つけた時。', scores: { amakusa: 2, shibasaburo: 2 } },
      { text: '地元の人しか知らない、美味しいお店に巡り会えた時。', scores: { amakusa: 2 } },
      { text: '歴史的な建造物を前に、その物語に思いを馳せる時。', scores: { kiyomasa: 3 } },
      { text: '美しい工芸品や、洗練されたデザインの雑貨に出会った時。', scores: { soseki: 1, garasha: 3 } },
    ],
  },
  {
    id: 7,
    text: '好きな音楽の聴き方は？',
    answers: [
      { text: '好きなアーティストのアルバムを、1曲目から最後まで通しで聴く。', scores: { kiyomasa: 2, soseki: 3 } },
      { text: 'フェスやライブで、知らない音楽との偶然の出会いを楽しむ。', scores: { amakusa: 2, garasha: 2 } },
      { text: 'ヘッドホンで、誰にも邪魔されずに音の細部まで集中して聴く。', scores: { musashi: 3, soseki: 2 } },
      { text: '新しい音楽ジャンルを、データ分析やレビューを参考に開拓していく。', scores: { shibasaburo: 2 } },
    ],
  },
  {
    id: 8,
    text: 'どっちのファッションが好き？',
    answers: [
      { text: '流行り廃りのない、質の良いベーシックなアイテム。', scores: { kiyomasa: 3, garasha: 3 } },
      { text: 'そのシーズンのトレンドをいち早く取り入れた、華やかなスタイル。', scores: { amakusa: 2, garasha: 2 } },
      { text: '人と被らない、古着やニッチなブランドのアイテム。', scores: { musashi: 3, soseki: 2 } },
      { text: '機能的で、無駄のないシンプルなデザインのアイテム。', scores: { shibasaburo: 3 } },
    ],
  },
  {
    id: 9,
    text: '漫画を読むなら、どんな展開が好き？',
    answers: [
      { text: '緻密な伏線が、最終話で一気に回収される頭脳戦。', scores: { kiyomasa: 3, soseki: 2 } },
      { text: '主人公の熱い想いが、仲間を動かし奇跡を起こす王道ストーリー。', scores: { amakusa: 2, garasha: 2 } },
      { text: '主人公が、己の哲学と向き合い続けるストイックな物語。', scores: { musashi: 3, soseki: 2 } },
      { text: '未来の世界や、まだ知らない科学をテーマにしたSF。', scores: { shibasaburo: 2 } },
    ],
  },
  {
    id: 10,
    text: '映画を観るなら、どの主人公に感情移入する？',
    answers: [
      { text: '仲間と国を守るため、堅実な戦略で勝利に導くリーダー。', scores: { kiyomasa: 3 } },
      { text: '自分の信念を貫き、多くの人を巻き込んで世界を変える革命家。', scores: { amakusa: 2 } },
      { text: '誰にも頼らず、己の技一つで道を切り拓く孤高の達人。', scores: { musashi: 3 } },
      { text: '未知の謎を解き明かすため、知的な探求を続ける科学者や探偵。', scores: { soseki: 3, shibasaburo: 3 } },
    ],
  },
];

export type Sake = {
  name: string;
  brewery: string;
  reason: string;
  imageUrl: string;
};

export type Character = {
  id: CharacterType;
  name: string;
  title: string;
  description: string;
  catchphrase: string;
  conclusion: string;
  direction: string;
  imageUrl: string;
  kumaMix: {
    name: string;
    recipe: string;
  };
  recommendedSake: Sake[];
};

export const characters: Record<CharacterType, Character> = {
  kiyomasa: {
    id: 'kiyomasa',
    name: '加藤清正',
    title: '論理の城主',
    description: '熊本の礎を築いた名将のように、あなたは物事を冷静に分析し、本質を見抜く力を持つ「信頼のリーダー」です。感情に流されず、緻密な計画と準備で物事を着実に成し遂げる。あなたの周りには、その堅実さと責任感に惹かれて、自然と人が集まってくるでしょう。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: '多くの情報や流行が渦巻く世の中で、あなたが本当に価値を置くのは、ごまかしのない「本物」の輝き。奇をてらったものではなく、実直な仕事の積み重ねから生まれる、揺るぎない品質です。だからこそ、あなたにふさわしいのは、長い年月をかけて磨き上げられた伝統の技が光る、骨太で誠実な一杯。その裏にある作り手の哲学や歴史に思いを馳せる時、あなたの心は静かに満たされるはずです。',
    direction: '伝統製法で造られた辛口の純米酒、雑味のないクリアな米焼酎、キレのあるラガービール。',
    imageUrl: '/images/characters/kiyomasa.png',
    kumaMix: {
      name: '石垣',
      recipe: '米焼酎ベースのドライジンジャーエール割り。ミントを添えて、清涼感と力強さを両立。',
    },
    recommendedSake: [
      { name: '瑞鷹「純米酒 熊本城」', brewery: '瑞鷹株式会社（熊本市南区）', reason: 'まさに加藤清正が築いた「熊本城」の名を冠した、熊本を代表する純米酒。清正公の質実剛健なイメージと、どっしりとした米の旨味が調和する。県産米「華錦」を100%使用しており、熊本の風土を実直に表現した味わいは、本質を求める清正タイプに最も響く一本。', imageUrl: '/images/sake/kumamotojyo.jpg' },
      { name: '高橋酒造「本格米焼酎 白岳しろ」', brewery: '高橋酒造株式会社（人吉市）', reason: '球磨焼酎の王道にして、究極のスタンダード。米本来の深い香りと、すっきりとした飲み口は、清正の築いた堅牢な石垣のように、揺ぎない品質と安心感を与える。ごまかしのないクリアな味わいは、戦略家の思考を邪魔しない最高のパートナーとなる。', imageUrl: '/images/sake/hakutake-shiro.jpg' },
      { name: '熊本県酒造研究所「香露 特別純米酒」', brewery: '株式会社熊本県酒造研究所（熊本市中央区）', reason: '全国の吟醸酒の歴史を創った「協会9号酵母」発祥の蔵が醸す、まさに日本酒の「基本」にして「本質」。清正が後の世の基準となる城を築いたように、この酵母なくして現代の吟醸酒は語れない。その歴史的背景と、穏やかで落ち着いた味わいは、伝統を重んじる清正タイプに深い納得感を与える。', imageUrl: '/images/sake/koro.jpg' },
    ]
  },
  amakusa: {
    id: 'amakusa',
    name: '天草四郎',
    title: '閃光の革命家',
    description: '多くの人々を惹きつけた伝説の少年のように、あなたは情熱的で、周りを巻き込む天性のカリスマ性を持つ「時代の寵児」です。既成概念にとらわれず、常に新しいインスピレーションを求めるあなたは、その場の空気をパッと明るくするムードメーカーでもあります。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: '退屈な日常を、ドラマチックな瞬間に変えたい。あなたは常にそう願っています。平凡なものでは、あなたの心は決して満たされません。だからこそ、あなたにふさわしいのは、グラスに注がれた瞬間、その場の空気が変わるような、華やかで物語性のある一杯。フルーツの香りが弾け、心が躍るような味わいが、あなたの持つ革命的な閃きを、さらに輝かせるきっかけになるでしょう。',
    direction: '香り高い大吟醸酒、デコポンや晩白柚を使った華やかなリキュール、柑橘系のクラフトビール。',
    imageUrl: '/images/characters/amakusa.png',
    kumaMix: {
      name: '奇跡',
      recipe: '県産リキュールとスパークリングワインのカクテル。フローズンベリーを浮かべて、見た目も華やかに。',
    },
    recommendedSake: [
      { name: '花の香酒造「花の香 純米大吟醸 桜花」', brewery: '花の香酒造株式会社（玉名郡和水町）', reason: 'ワイン酵母を使用するなど、伝統的な日本酒の枠を超えた革新的な酒造りで、世界的な評価を得る蔵のフラッグシップ。グラスに注いだ瞬間に花が開くような、圧倒的に華やかな香りは、天草四郎が持つ天性のカリスマ性と見事にシンクロする。', imageUrl: '/images/sake/hanakasakura.jpg' },
      { name: '鳥飼酒造「吟香 鳥飼」', brewery: '鳥飼酒造株式会社（人吉市）', reason: '「焼酎」の概念を覆した、まるで吟醸酒のような華やかな香りの米焼酎。その登場は、焼酎の世界における革命であった。多くの人々を魅了し、新しい時代を切り拓いたその存在は、まさに天草四郎の物語そのもの。', imageUrl: '/images/sake/ginhatorikai.jpg' },
      { name: '山都酒造「スパークリング・デコ」', brewery: '株式会社山都酒造（上益城郡山都町）', reason: '熊本が誇るデコポンを贅沢に使用した、鮮やかなオレンジ色のスパークリングリキュール。その見た目の華やかさと、弾けるような果実味は、天草四郎が掲げた希望の旗のように、場の空気を一瞬で明るくする力を持つ。', imageUrl: '/images/sake/sparkling-deco.jpg' },
    ]
  },
  musashi: {
    id: 'musashi',
    name: '宮本武蔵',
    title: '孤高の求道者',
    description: '霊巌洞で五輪書を著した剣豪のように、あなたは孤高を愛し、一つの道を深く探求する「真理の探求者」です。流行や他人の評価に惑わされず、自分自身の哲学とスタイルを何よりも大切にする。じっくりと物事に向き合う静かな時間は、あなたにとってかけがえのない宝物です。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: '分かりやすい答えでは、満足できない。あなたは常に、物事の奥に隠された真理を探し求めています。だからこそ、あなたにふさわしいのは、一筋縄ではいかない、複雑で奥深い物語を持つ一杯。時間をかけてゆっくりと向き合うことで、幾重にも重なった香りが解き放たれ、味わいが変化していく。そんな一杯こそが、あなたの深い思索の最高のパートナーとなるはずです。',
    direction: '樽熟成でスモーキーな香りをまとった焼酎、山廃仕込みの複雑な旨味を持つ日本酒、濃厚なスタウトビール。',
    imageUrl: '/images/characters/musashi.png',
    kumaMix: {
      name: '五輪書',
      recipe: '樽熟成焼酎のロック。オレンジピールを少し絞り、香りのレイヤーを楽しむ。',
    },
    recommendedSake: [
      { name: '堤酒造「長期熟成貯蔵 刻の封」', brewery: '株式会社堤酒造（球磨郡あさぎり町）', reason: '武蔵が霊巌洞で五年の歳月をかけて五輪書を著したように、この焼酎もまた、樫樽の中で長い「刻」を経て、唯一無二の深い味わいを身につける。樽由来のスモーキーで複雑な香りと、長い余韻は、孤高の思索の時間にふさわしい。', imageUrl: '/images/sake/tokinofu.jpg' },
      { name: '千代の園酒造「純米吟醸 朱盃」', brewery: '千代の園酒造株式会社（山鹿市）', reason: '昔ながらの製法にこだわり、米の旨味を最大限に引き出した一本。派手さはないが、飲むほどに旨味が増す奥深い味わいは、武蔵が追求した「万理一空」の境地のように、飲み手に深い問いを投げかける。', imageUrl: '/images/sake/純米吟醸 朱盃.jpg' },
      { name: '渕田酒造場「温泉焼酎 夢」', brewery: '合資会社渕田酒造場（人吉市）', reason: '人吉温泉の温泉水で仕込むという、極めてユニークな製法の米焼酎。その独特のまろやかさと、唯一無二の背景は、「我、神仏を尊び、神仏を頼まず」と己の道を進んだ武蔵のように、他とは一線を画す存在。', imageUrl: '/images/sake/onsen-yume.jpg' },
    ]
  },
  garasha: {
    id: 'garasha',
    name: '細川ガラシャ',
    title: '慈愛の貴婦人',
    description: '激動の時代を、自らの意志と気高さで生き抜いた貴婦人のように、あなたは物腰柔らかくも、内面に強い芯を持つ「凛とした審美家」です。美しいものを愛する繊細な感性を持ち、その場の空気を和ませる優雅な佇まいは、多くの人を魅了します。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: 'あなたは、日常の中に「美」を見出す天才です。慌ただしい毎日の中にも、心が洗われるような、静かで美しい瞬間を求めています。だからこそ、あなたにふさわしいのは、荒々しさとは無縁の、どこまでも繊細でエレガントな一杯。まるでシルクのように滑らかな口当たりと、花のように優しい香りが、あなたの凛とした魂を、優しく包み込んでくれるでしょう。',
    direction: 'エレガントな香りの純米大吟醸、県産の白ワイン、フローラルな香りのジン。',
    imageUrl: '/images/characters/garasha.png',
    kumaMix: {
      name: '祈り',
      recipe: '県産ジンとエルダーフラワートニックのカクテル。食用花を一枚浮かべて、気品を演出。',
    },
    recommendedSake: [
      { name: '亀萬酒造「純米吟醸 萬坊」', brewery: '亀萬酒造合資会社（葦北郡芦北町）', reason: '熊本最古の蔵元が醸す、優しく、澄んだ味わいの純米吟醸。その繊細な口当たりと、穏やかで気品のある香りは、ガラシャの持つ優雅さと、凛とした強さを表現するのにふさわしい。', imageUrl: '/images/sake/manbo.jpg' },
      { name: '熊本ワイン「菊鹿シャルドネ」', brewery: '熊本ワイン株式会社（熊本市北区）', reason: '熊本の風土が育んだ、日本を代表する白ワインの一つ。そのエレガントな果実味と、洗練された酸味は、ガラシャの持つ国際的な教養と、繊細な美意識を想起させる。', imageUrl: '/images/sake/kikka-chardonnay.png' },
      { name: '熊本ワイン「菊鹿ロゼ」', brewery: '熊本ワイン株式会社（熊本市北区）', reason: '熊本を代表する人気のロゼワイン。その優雅で華やかな味わいは、ガラシャの持つ慈愛の心と美意識を表現する。他にはない、唯一無二の存在感が彼女の生き様と重なる。', imageUrl: '/images/sake/kikka-roze.png' },
    ]
  },
  soseki: {
    id: 'soseki',
    name: '夏目漱石',
    title: '知性の文豪',
    description: '熊本で思索を深め、名作を生み出した文豪のように、あなたは物事を深く考えるのが好きな「物語の探訪者」です。表面的な楽しさだけでなく、その裏側にある物語や、作り手の哲学に思いを馳せることを好みます。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: 'あなたにとって、味わいとは、舌だけで感じるものではありません。その一杯が生まれるまでの物語、作り手の苦悩や喜び、その全てが味わいの一部です。だからこそ、あなたにふさわしいのは、少しビターな余韻や、複雑な旨味の奥に、確かな物語が感じられる一杯。一口飲むたびに新しい発見があるような、知的な一杯が、あなたの思索の時間を、より豊かなものにしてくれます。',
    direction: '米の旨味がしっかりと感じられる純米酒、コーヒー豆を漬け込んだ焼酎、味わい深いアンバーエール。',
    imageUrl: '/images/characters/soseki.png',
    kumaMix: {
      name: '草枕',
      recipe: 'コーヒー焼酎の牛乳割り。少しだけ黒蜜を垂らし、読書のお供に。',
    },
    recommendedSake: [
      { name: '通潤酒造「純米吟醸 蝉」', brewery: '通潤酒造株式会社（上益城郡山都町）', reason: '物語性のある人気商品。その複雑で奥深い味わいは、漱石が熊本で過ごした思索の時間と重なる。まさに「物語を飲む」体験ができる一本。', imageUrl: '/images/sake/semi.jpg' },
      { name: '常楽酒造「秋の露 樽」', brewery: '常楽酒造株式会社（球磨郡多良木町）', reason: '定番の樽熟成焼酎。そばの香ばしさと、樽由来のビターな甘みが複雑に絡み合う味わいは、漱石作品が持つ、単純ではない、ほろ苦い人生の機微を表現する。', imageUrl: '/images/sake/akinoro -aru.jpg' },
      { name: '美少年「純米吟醸 剣門」', brewery: '株式会社美少年（菊池市）', reason: '漱石が『草枕』で「春は山笑う」と表現した、天水町にある「剣門」の名を冠した酒。その土地の物語を背負った酒は、一口飲むたびに、漱石が見た風景を思い起こさせ、知的な探訪者を物語の世界へと誘う。', imageUrl: '/images/sake/kenmon.jpg' },
    ]
  },
  shibasaburo: {
    id: 'shibasaburo',
    name: '北里柴三郎',
    title: '未来を拓く科学者',
    description: '近代医学の父として世界を舞台に活躍した科学者のように、あなたは知的好奇心に溢れ、常に新しい可能性を探求する「真実のイノベーター」です。古い慣習にとらわれず、合理的で精密なアプローチで、未来を切り拓いていく力を持っています。',
    catchphrase: 'だから、あなたに響く一杯は。',
    conclusion: 'あなたは、「昔からこうだから」という言葉では納得しないはず。伝統を尊重しつつも、その先にある「なぜ？」を解き明かしたい。そんな知的な探求心を持っています。だからこそ、あなたにふさわしいのは、最新の理論と技術で醸された、革新的でクリアな一杯。なぜこの香りが生まれるのか、なぜこのキレが生まれるのか。その理由を科学的に解き明かしたくなるような、洗練された味わいが、あなたの知性を最高に刺激するでしょう。',
    direction: '最新の酵母や技術で醸造された革新的な日本酒、ボタニカルの組み合わせが楽しめる県産のクラフトジン、極限まで磨き上げられたクリアな米焼酎。',
    imageUrl: '/images/characters/shibasaburo.png',
    kumaMix: {
      name: 'フラスコ',
      recipe: '県産クラフトジンに、トニックウォーターを正確な比率で加え、一滴のライムを絞った一杯。精密な実験のように、完璧なバランスを味わう。',
    },
    recommendedSake: [
      { name: '花の香酒造「産土 山田錦」', brewery: '花の香酒造株式会社（玉名郡和水町）', reason: '看板商品の一つ。特約店での販売が基本ですが、非常に人気の高い実在する銘柄。その科学的なアプローチと、洗練されたクリアな味わいは、まさに近代医学の父・北里柴三郎の姿そのもの。', imageUrl: '/images/sake/Yamadanishiki.png' },
      { name: '大石酒造場「大石 シェリーカスク」', brewery: '大石酒造場（球磨郡水上村）', reason: '代表的な樽熟成焼酎。多くの酒店、百貨店等で取り扱い。伝統的な球磨焼酎を、スペインから取り寄せたシェリー樽で熟成させるという、グローバルな視点から生まれた革新的な一本。その唯一無二の味わいと、世界に目を向けたその姿勢は、ドイツに渡り世界的な功績を上げた北里の先進性と重なる。', imageUrl: '/images/sake/oishi-shelly.jpg' },
      { name: '山鹿蒸溜所「シングルモルトウイスキー山鹿」', brewery: '株式会社山鹿蒸溜所（山鹿市）', reason: '「YAMAGA NEW BORN」シリーズとして定期的にリリースされている。熊本発の本格ウイスキーとして注目されている。その精密なレシピ設計と、新しい味わいへの挑戦は、古い常識を覆し、新しい道を切り拓いた北里の探求心を象徴する。', imageUrl: '/images/sake/shinguru-moisuto.png' },
    ]
  },
};

export function calculateResult(scores: Record<CharacterType, number>): CharacterType {
  let maxScore = 0;
  let result: CharacterType = 'kiyomasa';

  for (const [character, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      result = character as CharacterType;
    }
  }

  return result;
} 