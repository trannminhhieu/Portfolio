import type { Translation } from "./en";

/** Japanese text for the site, same shape as en.ts. */
const ja: Translation = {
  languageSwitch: {
    en: "英語に切り替える",
    vi: "ベトナム語に切り替える",
    ja: "日本語に切り替える",
  },
  hero: {
    tagline: "こんにちは、少しだけ自己紹介させてください。",
    scroll: "スクロール",
  },
  about: {
    kicker: "私の事",
    nameLabel: "こんにちは、私の名前は",
    birthplaceLabel: "生まれたのは、素敵な場所。その名も",
    birthplace: "地球",
    schoolLabel: "学士号を取得したのは",
    school: "Vietnamese-German 大学",
  },
  frisbee: {
    // the last word flies up into the label, so the heading must end with it
    headingLead: "大好きなのは",
    headingWord: "FRISBEE",
    subline: "私のこれまでの歩みをお話しさせてください",
    label: "Frisbee",
    photoPlaceholder: "写真",
    enlargePhoto: (what: string) => `写真を拡大：${what}`,
    chapters: [
      {
        year: "2020",
        title: "最初のフロー",
        text: "人生初のアルティメットの試合。あまり活躍できなかったけど、すごく楽しかった。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2022",
        title: "フリックの練習",
        text: "ピックアップゲーム、ぐらつくバックハンド、そしてついにフォアハンドが決まった瞬間。ポーズは変だけど。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2023",
        title: "初めての国際大会",
        text: "初めての大会：大舞台へ。緊張の中、ベトナム代表として1点を決めた。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2023",
        title: "MeKong Cup",
        text: "加わった夢のチーム、そこにいた仲間たち、そして Spirit of the Game（ケームの精神） が自分にとって意味を持ち始めたこと。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2023",
        title: "Rsuit",
        text: "オフェンスラインのキャプテン。熱くなりやすくて、のんびりする暇なんてない。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2024",
        title: "親善試合",
        text: "素晴らしい人たちとプレー。自分をコントロールすることを学んだ。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2025",
        title: "Rsuit、2年後",
        text: "最後まで粘った。その試合には負けたけど、自分たちの力は見せられた。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2025",
        title: "Banana Pick up",
        text: "勝ったら、バナナでお祝い！",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "2026",
        title: "RSUITで3位",
        text: "うーん…前半は良かったけど、後半はひどかった。三度目の正直、ついに勝てた。",
        imageAlt: "写真の簡単な説明",
      },
      {
        year: "現在",
        title: "今も投げ続けて",
        text: "今の生活の中のフリスビー、そしてこれから。",
        imageAlt: "写真の簡単な説明",
      },
    ],
  },
  quotes: {
    quote: "自分のやっていることが大好き。あなたにも気に入ってもらえたら嬉しい。",
    author: "ある賢い人",
  },
  a11y: {
    cassette: "「Summer 95 Radio Mix!」と書かれたカセットテープのイラスト",
    person: "茶色の髪に青い眼鏡をかけた、笑顔の人物のイラスト",
  },
};

export default ja;
