"use strict";
{
  //今何問目かを記憶する「しおり」を用意する
  let currentNum = 0;
  let score = 0;
  let SabiAudio = null; //サビの音声を再生するための変数

  //音声ファイル
  const clickSounds = [
    new Audio("a-i.m4a"),
    new Audio("b-i.m4a"),
    new Audio("c-i.m4a"),
    new Audio("d-i.m4a"),
    new Audio("e-i.m4a"),
    new Audio("f-i.m4a"),
  ];

  const quizzes = [
    {
      question: "この曲の名前は？",
      options: [
        "青と夏",
        "ダンスホール",
        "インフェルノ",
        "怪獣の花唄",
        "ライラック",
        "シュガーソングとビターステップ",
      ],
      answer: 4, // ライラック
      explanation:
        "Mrs. GREEN APPLEが2024年にリリースした楽曲。TVアニメ「忘却バッテリー」のオープニングテーマとして書き下ろされました。",
      audio: "railac.m4a", // ★用意したファイル名に書き換えてください
      sabi: "sabi-railac.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "群青",
        "アイドル",
        "ただ君に晴れ",
        "夜に駆ける",
        "うっせぇわ",
        "シャルル",
      ],
      answer: 3, // 夜に駆ける
      explanation:
        "YOASOBIのデビュー曲にして、日本の音楽史を塗り替えた大ヒット曲。星野舞夜の小説「タナトスの誘惑」を原作として制作されました。",
      audio: "yoasobi.m4a",
      sabi: "sabi-yoasobi.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "ブラザービート",
        "羞恥心",
        "青春アミーゴ",
        "マツケンサンバ",
        "背中越しのチャンス",
        "シンデレラガール",
      ],
      answer: 2,
      explanation:
        "青春アミーゴは、2005年に亀梨和也と山下智久による期間限定ユニット・修二と彰のデビューシングルで、年間シングル1位を獲得する大ヒット曲です。",
      audio: "amigo.m4a",
      sabi: "sabi-amigo.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "RPG",
        "スターライトパレード",
        "スノーマジックファンタジー",
        "Habit",
        "炎と森のカーニバル",
        "最高到達点",
      ],
      answer: 4, // 炎と森のカーニバル
      explanation:
        "SEKAI NO OWARIが2014年にリリースした楽曲。ブラスバンドの華やかなサウンドが特徴的で、NTTぷらら「ひかりTV」のCMソングにもなりました。",
      audio: "sekaowa.m4a",
      sabi: "sabi-sekaowa.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "かわいいだけじゃだめですか？",
        "わたしの一番かわいいところ",
        "ひたむきシンデレラ！",
        "最上級にかわいいの！",
        "すきっ！〜超ver〜",
        "サインはB",
      ],
      answer: 2, // ひたむきシンデレラ！
      explanation:
        "CUTIE STREETが2024年にリリースした楽曲。TikTokなどのSNSを中心に「バズっちゃバズっちゃやぁだ！」のフレーズで大流行しました。",
      audio: "sinderera.m4a",
      sabi: "sabi-sinderera.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "ウィーアー！",
        "Share The World",
        "Sign",
        "曇天",
        "One day",
        "ピースサイン",
      ],
      answer: 4, // One day
      explanation:
        "The ROOTLESSのメジャーデビューシングル。大人気アニメ「ONE PIECE」の頂上戦争編のオープニングテーマとしてファンの胸を熱くさせました。",
      audio: "ondey.m4a",
      sabi: "sabi-ondey.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "ポニーテールとシュシュ",
        "真夏の Sounds good！",
        "Everyday、カチューシャ",
        "フライングゲット",
        "さよならクロール",
        "ヘビーローテーション",
      ],
      answer: 1, // 真夏の Sounds good！
      explanation:
        "AKB48が2012年にリリースした26作目のシングル。前田敦子さんが参加した最後の夏ソングとして、ミリオンセラーを達成しました。",
      audio: "akb.m4a",
      sabi: "sabi-akb.m4a",
    },
    {
      question: "この曲の名前は？",
      options: [
        "怪獣の花唄",
        "裸の勇者",
        "再会",
        "タイムパラドックス",
        "CHAINSAW BLOOD",
        "不可幸力",
      ],
      answer: 2, // 再会
      explanation:
        "Vaundyが2025年にリリースした楽曲。TVアニメ「光が死んだ夏」のオープニング主題歌として書き下ろされた、エモーショナルなロックチューンです。",
      audio: "saikai.m4a", // ★用意したVaundyのファイル名に書き換えてください
      sabi: "sabi-saikai.m4a",
    },

    {
      question: "この曲の名前は？",
      options: [
        "どんなときも。",
        "冬がはじまるよ",
        "遠く遠く",
        "ラブ・ストーリーは突然に",
        "もう恋なんてしない",
        "SAY YES",
      ],
      answer: 4, // もう恋なんてしない
      explanation:
        "槇原敬之が1992年にリリースした失恋ソングの金字塔。ドラマ「子供が寝たあとで」の主題歌となり、多くの人の心を癒やしました。",
      audio: "makkey.m4a",
      sabi: "sabi-makkey.m4a",
    },
  ];
  function render(quiz) {
    const quizQuestion = document.querySelector(".quiz-question");
    quizQuestion.textContent = quiz.question; //問題文のセット
    //イントロ再生の処理
    const playBtn = document.getElementById("play-audio-btn");
    //毎回その問題の曲を読み込む
    const introAudio = new Audio(quiz.audio);

    playBtn.onclick = () => {
      introAudio.currentTime = 0; //音声を最初から流す
      introAudio.play();
      //3秒後にイントロを止める
      setTimeout(() => {
        introAudio.pause();
      }, 2500);
    };
    //選択肢全体(li)と、テキストを入れる箱(div)を両方取得する
    const options = document.querySelectorAll(".quiz-option");
    const optionTexts = document.querySelectorAll(".option-text");

    // 選択肢全体に対してループを回す
    options.forEach((option, index) => {
      optionTexts[index].textContent = quiz.options[index];

      //選択肢がクリックされた時の処理
      option.onclick = () => {
        if (introAudio) {
          introAudio.pause();
        }
        //クリックしたときの音を再生する
        clickSounds[index].currentTime = 0; //音声を最初から流す
        clickSounds[index].play();

        setTimeout(() => {
          const resultScreen = document.getElementById("result-screen");
          const resultText = document.getElementById("result-text");
          const resultMessage = document.getElementById("result-message");
          const resultIcon = document.getElementById("result-icon");
          const resultExplanation =
            document.getElementById("result-explanation");

          if (quiz.sabi) {
            SabiAudio = new Audio(quiz.sabi);
            SabiAudio.currentTime = 0;
            SabiAudio.play();
          }

          //クリックした番号(index)と、正解の番号(quiz.answer)が同じか判定
          if (index === quiz.answer) {
            resultText.textContent = "正解！";
            resultIcon.textContent = "🎉";
            resultText.style.color = "red";
            resultMessage.textContent = "君、天才だね！";
            resultMessage.style.color = "#0c0b0b";
            score++;
          } else {
            resultText.textContent = "不正解！";
            resultIcon.textContent = "❌";
            resultText.style.color = "blue";
            const correctOption = quiz.options[quiz.answer]; //正解の選択肢のテキスト
            resultMessage.textContent = `正解は「${correctOption}」。`;
            resultMessage.style.color = "#0c0b0b";
          }
          resultExplanation.textContent = `[解説] ${quiz.explanation}`;
          resultScreen.classList.remove("hidden");
        }, 700); // 0.5秒後に結果画面を表示
      };
    });
  }

  //クイズのデータを配列で管理する

  //「次の問題へ」ボタンをクリックしたときの処理
  const nextBtn = document.getElementById("next-btn");
  const resultScreen = document.getElementById("result-screen");

  //スコア画面用の要素を取得
  const scoreScreen = document.getElementById("score-screen");
  const scoreText = document.getElementById("score-text");
  const restartBtn = document.getElementById("restart-btn");

  nextBtn.onclick = () => {
    if (SabiAudio) {
      SabiAudio.pause();
    }
    // まずは結果画面を再び隠す
    resultScreen.classList.add("hidden");
    //しおりの番号を一つ進める
    currentNum++;

    //まだ次の問題が残っているかチェックする
    if (currentNum < quizzes.length) {
      //次の問題を表示する
      render(quizzes[currentNum]);
    } else {
      //問題が尽きたら、最初に戻す
      //正解数を文字に埋め込んでセットする
      scoreText.textContent = `${quizzes.length}問中${score}問正解！`;
      //スコア画面を表示する
      scoreScreen.classList.remove("hidden");
    }
  };
  restartBtn.onclick = () => {
    window.location.reload();
  };

  //最初の問題を表示する
  render(quizzes[0]);
}
